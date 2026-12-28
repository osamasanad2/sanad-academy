import type { CourseLesson } from "@/data/course-types";

export const reactNativeUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "react-native-lists-flatlist-flashlist",
    titleAr:
      "القوائم الافتراضية (`Virtualized Lists`): `FlatList` و`FlashList` و`SectionList` لأداء يتحمل آلاف العناصر",
    titleEn:
      "Virtualized lists: FlatList, FlashList and SectionList for performance bearing thousands of items",
    summaryAr:
      "القائمة هي الشاشة الأكثر شيوعًا في التطبيقات والأكثر قتلًا للأداء حين تُبنى بسذاجة: ألف عنصر في `ScrollView` يعني ألف شجرة عروض أصلية في الذاكرة وإقلاعًا بطيئًا وتمريرًا متقطعًا. الحل الافتراضية (`Virtualization`): رسم ما يظهر على الشاشة فقط مع هامش أمان، وإعادة تدوير الخلايا أو فكّ تركيب البعيد منها. الدرس يتقن `FlatList` بعمق عملي: ‏`data` و`renderItem` و`keyExtractor` بهوية مستقرة من البيانات لا من المؤشر، وتذكير صفوف القائمة (`React.memo`) حتى لا يعيد تغيير عنصر رسم ألف صف، و`getItemLayout` للقفز الفوري حين تتساوى الارتفاعات، وفواصل ورؤوس وأذيال وحالات فراغ وتحميل وسحب تحديث وتحميل لا نهائي منضبط. ثم يقارن بصدق مع `FlashList` من `Shopify` بإعادة تدويره الحقيقية للخلايا ومتطلباته، ويقدّم `SectionList` للقوائم المجموعة بأقسام لاصقة الرؤوس، بمعايير اختيار مكتوبة لا انطباعات أداء من فيديوهات.",
    summaryEn:
      "The list is the most common app screen and the most performance-killing when built naively: a thousand items in a ScrollView means a thousand native view trees in memory, slow startup and stuttery scrolling. The solution is virtualization: rendering only what is on screen plus a safety margin, recycling cells or unmounting distant ones. This lesson masters FlatList in practical depth: data, renderItem and keyExtractor with stable identity from data not index, memoizing list rows so one item's change does not re-render a thousand rows, getItemLayout for instant jumping when heights are equal, separators, headers, footers, empty and loading states, pull-to-refresh and disciplined infinite loading. It then compares honestly with Shopify's FlashList and its true cell recycling and requirements, and introduces SectionList for grouped lists with sticky headers, with written selection criteria, not performance impressions from videos.",
    duration: "130 دقيقة",
    source: "https://reactnative.dev/docs/flatlist",
    prerequisitesAr: [
      "دروس المكوّنات والتخطيط: صف بطاقة مرن بأنماط منطقية هو وحدة البناء التي ستكررها القائمة آلاف المرات.",
      "حالة `React` وتحديثاتها غير القابلة للتعديل (`Immutable Updates`) من دورة `React`؛ هوية البيانات قلب أداء القوائم.",
      "فهم أولي للتذكير (`useMemo` و`React.memo`)؛ سنطبّقه هنا بقياس لا بزخرفة كل مكوّن.",
    ],
    prerequisitesEn: [
      "The components and layout lessons: a flexible card row with logical styles is the building unit the list repeats thousands of times.",
      "React state and immutable updates from the React course; data identity is the heart of list performance.",
      "Initial understanding of memoization (useMemo and React.memo); here we apply it by measurement, not decorating every component.",
    ],
    objectivesAr: [
      "بناء قائمة `FlatList` كاملة: بيانات ومفاتيح مستقرة وصفوف مذكّرة وفواصل وحالات فراغ وتحميل وخطأ.",
      "تشخيص إعادة رسم القائمة كلها عند تغيير عنصر واحد وإصلاحها بالهوية والتذكير وردود نداء مستقرة.",
      "استخدام `getItemLayout` وخصائص النافذة (`windowSize` و`initialNumToRender`) بوعي مقايضات الذاكرة والسلاسة.",
      "تنفيذ سحب تحديث وتحميل لا نهائي منضبط بلا طلبات مكررة أو قفزات موضع.",
      "الاختيار بين `FlatList` و`FlashList` و`SectionList` بمعايير مكتوبة: حجم البيانات وتجانس الصفوف والأقسام.",
    ],
    objectivesEn: [
      "Build a complete FlatList: data, stable keys, memoized rows, separators, and empty, loading and error states.",
      "Diagnose whole-list re-rendering when one item changes and fix it with identity, memoization and stable callbacks.",
      "Use getItemLayout and window props (windowSize, initialNumToRender) aware of memory-versus-smoothness tradeoffs.",
      "Implement pull-to-refresh and disciplined infinite loading without duplicate requests or position jumps.",
      "Choose between FlatList, FlashList and SectionList with written criteria: data size, row uniformity and sections.",
    ],
    explanationAr: [
      "الافتراضية فكرة بسيطة بآثار عميقة: الشاشة تعرض نحو عشرة صفوف، فلماذا نبني ألفًا؟ القائمة الافتراضية ترسم الظاهر زائد هامش فوقه وتحته (`windowSize` بمضاعفات ارتفاع الشاشة)، وتفكّ تركيب ما ابتعد أو تعيد تدوير خلاياه لعناصر قادمة، فتبقى الذاكرة وكلفة الرسم شبه ثابتة مهما كبرت البيانات. المقابل تعقيد يجب احترامه: صفوف تُفكّ وتُركّب أثناء التمرير، فأي حالة محلية داخل صف — توسع مفتوح، نص مدخل، موضع تمرير داخلي — تضيع إن لم تُرفع إلى بياناتك بمفتاح العنصر. **الصف عرضٌ لبياناتك لا مالك لها**؛ من يخزن الحقيقة داخل خلية قائمة سيشاهدها تتبخر عند التمرير السريع، وهو خطأ يبدو عشوائيًا حتى تفهم الافتراضية.",
      "هوية العنصر هي عقد القائمة الأول: ‏`keyExtractor` يجب أن يعيد معرّفًا مستقرًا فريدًا من البيانات نفسها — معرّف درس من الخادم — لا مؤشر المصفوفة، لأن المؤشر يتغير عند إدراج أو حذف أو إعادة ترتيب، فتلتصق حالة الصفوف بمواضعها لا بعناصرها وتظهر قيم الجيران. وحين تتحدث البيانات، حدّثها بلا تعديل مباشر (`Immutable`): مصفوفة جديدة وعناصر متغيرة جديدة المراجع، وعناصر لم تتغير بنفس مراجعها، فيعرف `React` بدقة ما تغير. صف القائمة مكوّن مذكّر (`React.memo`) بخصائص بدائية أو مستقرة المرجع، ورد نداء الضغط مستقر أو يمرر المعرّف بدل إغلاق جديد لكل صف كل رسم. بهذه الثلاثية — هوية مستقرة، وبيانات غير معدّلة، وصفوف مذكّرة — يغيّر إكمال درس واحد صفًا واحدًا، وبدونها يعيد رسم ألف صف فيتقطع التمرير عند كل تفاعل.",
      "حين تتساوى ارتفاعات الصفوف أو تُعرف حسابيًا، ‏`getItemLayout` يمنح القائمة خريطة مواضع فورية: طول كل عنصر وإزاحته ومؤشره، فتقفز لأي عنصر (`scrollToIndex`) دون قياس تدريجي، ويستقر شريط التمرير، ويختفي وميض الفراغ عند التمرير السريع. إن تفاوتت الارتفاعات بمحتوى متغير فلا تكذب على القائمة بأرقام تقريبية تفسد المواضع؛ اتركها تقيس أو أعد تصميم الصفوف متساوية إن سمح المحتوى. وخصائص النافذة مقايضات: ‏`initialNumToRender` أكبر يعني أول رسم أثقل لكن فراغًا أقل، و`windowSize` أكبر يعني ذاكرة أكثر وسلاسة تمرير سريع أفضل، و`maxToRenderPerBatch` يوازن سرعة ملء الفراغ ضد حجب خيط `JavaScript`. **لا تنسخ أرقامًا من مقال**؛ قِس على أضعف جهاز تدعمه ببيانات واقعية الحجم والصور، فأمثل قائمة على هاتف رائد قد تنهار على هاتف اقتصادي بسوقك الحقيقي.",
      "أما `FlashList` من `Shopify` فهو إعادة تنفيذ فكرة القائمة بإعادة تدوير حقيقية للخلايا: الخلية نفسها يعاد استخدامها لعنصر جديد بدل فكّ وتركيب مستمرين، فيقل عمل خيط `JavaScript` أثناء التمرير السريع ويختفي الفراغ الأبيض الشهير في القوائم الثقيلة. ثمنه انضباط إضافي: تقدير حجم عنصر (`estimatedItemSize`) دقيق، وصفوف تتحمل إعادة الاستخدام دون حالة محلية متسربة بين العناصر، ومكتبة خارجية تصان وتُرقّى. و`SectionList` شقيق `FlatList` للقوائم المجموعة: أقسام برؤوس لاصقة (`stickySectionHeadersEnabled`) كدروس مجمعة بوحدات أو جهات اتصال بأحرف. القرار العملي: ابدأ بـ`FlatList` المنضبطة، فإن قست فراغًا وتقطيعًا ببياناتك وأجهزتك الحقيقية فانتقل لـ`FlashList` بقياس قبل وبعد، واستخدم `SectionList` حين البنية أقسام أصلًا لا حيلة تجميع يدوية داخل قائمة مسطحة.",
    ],
    explanationEn: [
      "Virtualization is a simple idea with deep effects: the screen shows about ten rows, so why build a thousand? A virtualized list renders the visible plus a margin above and below (windowSize in multiples of screen height), unmounting what moved away or recycling its cells for incoming items, so memory and render cost stay near-constant however large the data. The price is complexity to respect: rows unmount and remount during scrolling, so any local state inside a row—open expansion, typed text, inner scroll position—vanishes unless lifted into your data keyed by item. **The row is a view of your data, not its owner**; whoever stores truth inside a list cell watches it evaporate on fast scroll, a bug looking random until you understand virtualization.",
      "Item identity is the list's first contract: keyExtractor must return a stable unique identifier from the data itself—a lesson id from the server—not the array index, because index changes on insert, delete or reorder, so row state sticks to positions not items and neighbors' values appear. When data updates, update immutably: a new array, changed items as new references, unchanged items keeping their references, so React knows exactly what changed. The row is a memoized component (React.memo) with primitive or reference-stable props, and the press callback is stable or passes the id instead of a new closure per row per render. With this trio—stable identity, immutable data, memoized rows—completing one lesson changes one row; without it, a thousand rows re-render and scrolling stutters at every interaction.",
      "When row heights are equal or computable, getItemLayout gives the list an instant position map: each item's length, offset and index, so it jumps to any item (scrollToIndex) without gradual measurement, the scroll indicator stabilizes, and blank flashing on fast scroll disappears. If heights vary with content, do not lie to the list with approximate numbers corrupting positions; let it measure, or redesign rows equal if content allows. Window props are tradeoffs: larger initialNumToRender means heavier first render but less blank, larger windowSize means more memory and smoother fast scrolling, and maxToRenderPerBatch balances blank-filling speed against blocking the JS thread. **Do not copy numbers from an article**; measure on the weakest device you support with realistic data size and images, because a list perfect on a flagship phone may collapse on a budget phone in your real market.",
      "Shopify's FlashList reimplements the list idea with true cell recycling: the same cell is reused for a new item instead of continuous unmount/remount, reducing JS-thread work during fast scrolling and eliminating the famous white blank in heavy lists. Its price is extra discipline: accurate estimatedItemSize, rows tolerating reuse without local state leaking between items, and an external library to maintain and upgrade. SectionList is FlatList's sibling for grouped lists: sections with sticky headers, like lessons grouped by units or contacts by letters. The practical decision: start with disciplined FlatList; if you measure blank and stutter with your real data and devices, move to FlashList with before/after measurement; and use SectionList when the structure is inherently sections, not a manual grouping trick inside a flat list.",
    ],
    sections: [
      {
        title: {
          ar: "`FlatList` منضبطة كاملة: هوية وصفوف مذكّرة وحالات الشاشة",
          en: "A complete disciplined FlatList: identity, memoized rows and screen states",
        },
        paragraphs: {
          ar: [
            "المثال التالي قالب قائمة إنتاجي مصغر: بيانات مكتوبة الأنواع بمعرّفات مستقرة، وصف مذكّر بخصائص بدائية ورد نداء يمرر المعرّف، وفاصل بين الصفوف، ورأس قائمة، وحالة فراغ محترمة بدل شاشة بيضاء صامتة، و`getItemLayout` لأن ارتفاع الصف ثابت بقرار تصميم. اقرأ كل سطر بوصفه قرارًا: المفتاح من البيانات لا المؤشر، والصف لا يملك حالة، والتحديث غير معدّل في الأب، والفراغ حالة مصممة لا حادث. هذه الانضباطات الأربعة هي الفرق بين قائمة تتحمل ألف درس بسلاسة وقائمة تنهار عند مئة، وليس أيٌّ منها مكتبة إضافية أو حيلة غامضة؛ إنها احترام عقد الافتراضية الذي شرحته الفقرات السابقة.",
            "لاحظ أيضًا ما ليس في المثال عمدًا: لا أنماط محسوبة داخل `renderItem` تنشئ كائنات جديدة كل صف، ولا دوال مجهولة تمرر خصائص متغيرة المرجع تكسر التذكير، ولا صور ضخمة بلا أبعاد محجوزة تقفز بالصفوف. أداء القائمة مجموع قرارات صغيرة متسقة، وقياسه يكون بتمرير سريع على جهاز ضعيف ببيانات حقيقية لا بانطباع على محاكٍ قوي. وحين تضيف بحثًا أو ترشيحًا، اشتق البيانات المعروضة بـ`useMemo` من المصدر والاستعلام، فيبقى مرجع النتيجة مستقرًا ما لم يتغير مدخل فعلي، ولا تعيد القائمة رسم نفسها عند كل ضغطة مفتاح بلا تغيير نتيجة.",
          ],
          en: [
            "The following example is a miniature production list template: typed data with stable ids, a memoized row with primitive props and a callback passing the id, row separators, a list header, a respectable empty state instead of a silent white screen, and getItemLayout because row height is fixed by design decision. Read every line as a decision: key from data not index, row owning no state, immutable updates in the parent, and emptiness as a designed state not an accident. These four disciplines separate a list bearing a thousand lessons smoothly from one collapsing at a hundred, and none is an extra library or obscure trick; they are respecting the virtualization contract the previous paragraphs explained.",
            "Note also what is deliberately absent: no computed styles inside renderItem creating new objects per row, no anonymous functions passing reference-changing props breaking memoization, no huge images without reserved dimensions jumping rows. List performance is the sum of small consistent decisions, measured by fast scrolling on a weak device with real data, not by impression on a powerful simulator. When adding search or filtering, derive displayed data with useMemo from source and query, keeping the result reference stable unless a real input changes, so the list does not re-render itself at every keystroke with unchanged results.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { memo, useCallback } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  completed: boolean;
};

const ROW_HEIGHT = 72;

type RowProps = {
  lesson: Lesson;
  onPress: (id: string) => void;
};

const LessonRow = memo(function LessonRow({ lesson, onPress }: RowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={lesson.title}
      onPress={() => onPress(lesson.id)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={1}>
          {lesson.title}
        </Text>
        <Text style={styles.meta}>
          {lesson.minutes} min{lesson.completed ? " · completed" : ""}
        </Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
});

type Props = {
  lessons: Lesson[];
  onOpenLesson: (id: string) => void;
};

export function LessonList({ lessons, onOpenLesson }: Props) {
  const renderItem = useCallback(
    ({ item }: { item: Lesson }) => (
      <LessonRow lesson={item} onPress={onOpenLesson} />
    ),
    [onOpenLesson],
  );

  return (
    <FlatList
      data={lessons}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      getItemLayout={(_, index) => ({
        length: ROW_HEIGHT,
        offset: ROW_HEIGHT * index,
        index,
      })}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListHeaderComponent={<Text style={styles.header}>Lessons</Text>}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No lessons yet. Check back soon.</Text>
        </View>
      }
      contentContainerStyle={lessons.length === 0 ? styles.emptyContainer : undefined}
    />
  );
}

const styles = StyleSheet.create({
  row: {
    height: ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingStart: 16,
    paddingEnd: 12,
    backgroundColor: "#ffffff",
  },
  pressed: { opacity: 0.85 },
  texts: { flex: 1, gap: 3 },
  title: { fontSize: 16, fontWeight: "700", color: "#14213d" },
  meta: { fontSize: 14, color: "#475569" },
  chevron: { fontSize: 24, color: "#94a3b8" },
  separator: { height: 1, backgroundColor: "#e2e8f0", marginStart: 16 },
  header: { fontSize: 20, fontWeight: "700", color: "#14213d", padding: 16 },
  empty: { alignItems: "center", padding: 32 },
  emptyText: { fontSize: 15, color: "#64748b", textAlign: "center" },
  emptyContainer: { flexGrow: 1, justifyContent: "center" },
});`,
          explanation: {
            ar: "قائمة بهوية بيانات مستقرة وصف مذكّر ورد نداء ثابت وارتفاع معلوم للقفز الفوري، وحالة فراغ مصممة؛ تغيير درس واحد يعيد رسم صفه وحده.",
            en: "A list with stable data identity, memoized row, stable callback and known height for instant jumping, plus a designed empty state; changing one lesson re-renders only its row.",
          },
          expectedOutput:
            "Smooth scrolling through hundreds of lessons; toggling one completion updates one row without list-wide flicker.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مفتاح المؤشر يلصق الحالة بالموضع",
            en: "Warning: index keys stick state to position",
          },
          body: {
            ar: "‏`keyExtractor` بالمؤشر يعني أن حذف أول عنصر يجعل كل صف يرث حالة سابقه البصرية، فتظهر علامات إكمال أو توسعات على دروس خاطئة. المفتاح دائمًا معرّف مستقر من البيانات نفسها، بلا استثناء لقوائم تتغير.",
            en: "Index-based keyExtractor means deleting the first item makes every row inherit its predecessor's visual state, showing completion marks or expansions on wrong lessons. The key is always a stable id from the data itself, no exception for changing lists.",
          },
        },
      },
      {
        title: {
          ar: "تحديث وتحميل لا نهائي بلا طلبات مكررة ولا قفزات",
          en: "Refresh and infinite loading without duplicate requests or jumps",
        },
        paragraphs: {
          ar: [
            "سحب التحديث (`RefreshControl` أو خاصيتا `refreshing` و`onRefresh` في القائمة) والتحميل عند الاقتراب من النهاية (`onEndReached`) نمطان يتوقعها المستخدم، وأخطاؤهما متكررة: طلبات مكررة لأن `onEndReached` ينطلق مرارًا أثناء التمرير، ومؤشر تحميل يظهر ويختفي فيقفز المحتوى، وبيانات جديدة تُلحق بلا إزالة مكررات فتتكرر عناصر بمعرّفات متماثلة تحذّر منها القائمة. الانضباط: علم تحميل واحد يمنع الطلب المتزامن الثاني، ونهاية بيانات معلنة توقف المحاولات، ودمج صفحات يزيل المكرر بالمعرّف، وذيل قائمة (`ListFooterComponent`) بارتفاع ثابت لمؤشر التحميل حتى لا يقفز الموضع. وعتبة `onEndReachedThreshold` كسر من ارتفاع الشاشة يبدأ التحميل قبله، فتصل الصفحة التالية قبل أن يصطدم المستخدم بالنهاية ويحدّق في فراغ.",
            "ومعالجة الخطأ جزء من النمط لا ملحق: فشل تحميل صفحة تالية يعرض إعادة محاولة في الذيل دون فقدان ما عُرض، وفشل التحديث يبقي البيانات القديمة مع إشعار صادق بدل إفراغ الشاشة. وترتيب البيانات مسؤولية مصدرها: صفحات خادم بترتيب مستقر ومؤشر تصفح (`Cursor`) لا إزاحة رقمية تنزلق عند إدراج عناصر جديدة بين الصفحات. هذه التفاصيل تبدو خلفية لكنها ما يشعر به المستخدم بوصفه «تطبيقًا متقنًا» أو «قائمة تقفز وتكرر». اكتب منطق التصفح مرة واحدة مكوّنًا أو خطافًا قابلًا للاختبار، بدل نثر أعلام تحميل متناقضة في كل شاشة قائمة تبنيها لاحقًا في الدورة.",
          ],
          en: [
            "Pull-to-refresh (RefreshControl or the list's refreshing/onRefresh props) and load-on-approach-to-end (onEndReached) are patterns users expect, with recurring errors: duplicate requests because onEndReached fires repeatedly during scrolling, a loading indicator appearing and vanishing so content jumps, and new data appended without deduplication so items repeat with identical ids the list warns about. The discipline: one loading flag preventing a second concurrent request, a declared end-of-data stopping attempts, page merging deduplicating by id, and a fixed-height list footer for the loading indicator so position never jumps. The onEndReachedThreshold is a fraction of screen height before which loading starts, so the next page arrives before the user hits the end staring at blank.",
            "Error handling is part of the pattern, not an appendix: a failed next-page load shows retry in the footer without losing what is displayed, and a failed refresh keeps old data with an honest notice instead of emptying the screen. Data ordering is its source's responsibility: server pages with stable order and a cursor, not numeric offset sliding when new items insert between pages. These details seem backend-ish but are what users feel as 'a polished app' or 'a list that jumps and repeats'. Write paging logic once as a testable hook or component, instead of scattering contradictory loading flags across every list screen you build later in the course.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useCallback, useRef, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import type { Lesson } from "./lesson-types";

type Page = { items: Lesson[]; nextCursor: string | null };

type Props = {
  fetchPage: (cursor: string | null) => Promise<Page>;
  renderLesson: (lesson: Lesson) => React.ReactElement;
};

export function PagedLessonList({ fetchPage, renderLesson }: Props) {
  const [items, setItems] = useState<Lesson[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const cursorRef = useRef<string | null>(null);
  const busyRef = useRef(false);

  const load = useCallback(
    async (mode: "refresh" | "more") => {
      if (busyRef.current) return;
      if (mode === "more" && cursorRef.current === null && items.length > 0) return;
      busyRef.current = true;
      if (mode === "refresh") setRefreshing(true);
      else setLoadingMore(true);
      setLoadError(false);
      try {
        const page = await fetchPage(mode === "refresh" ? null : cursorRef.current);
        cursorRef.current = page.nextCursor;
        setItems((prev) => {
          const base = mode === "refresh" ? [] : prev;
          const seen = new Set(base.map((item) => item.id));
          return [...base, ...page.items.filter((item) => !seen.has(item.id))];
        });
      } catch {
        setLoadError(true);
      } finally {
        busyRef.current = false;
        setRefreshing(false);
        setLoadingMore(false);
      }
    },
    [fetchPage, items.length],
  );

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => renderLesson(item)}
      refreshing={refreshing}
      onRefresh={() => void load("refresh")}
      onEndReached={() => void load("more")}
      onEndReachedThreshold={0.4}
      ListFooterComponent={
        <View style={styles.footer}>
          {loadingMore ? <ActivityIndicator /> : null}
          {loadError ? (
            <Pressable accessibilityRole="button" onPress={() => void load("more")}>
              <Text style={styles.retry}>Could not load more. Tap to retry.</Text>
            </Pressable>
          ) : null}
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  footer: { minHeight: 56, alignItems: "center", justifyContent: "center", padding: 12 },
  retry: { fontSize: 15, color: "#b91c1c", fontWeight: "600" },
});`,
          explanation: {
            ar: "تصفح منضبط: علم انشغال يمنع التكرار، ومؤشر تصفح خادمي، ودمج بلا مكررات، وذيل ثابت الارتفاع للتحميل وإعادة المحاولة دون قفز موضع.",
            en: "Disciplined paging: a busy flag preventing duplicates, server cursor, deduplicated merging, and a fixed-height footer for loading and retry without position jumps.",
          },
          expectedOutput:
            "Pull refresh replaces data; scrolling near the end loads the next page once, with retry in place on failure.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ التحميل قبل النهاية لا عندها",
            en: "Tip: start loading before the end, not at it",
          },
          body: {
            ar: "عتبة `onEndReachedThreshold` حول `0.4` من ارتفاع الشاشة تعني أن الصفحة التالية تُطلب والمستخدم ما زال يقرأ، فتصل قبل اصطدامه بالفراغ. العتبة الصفرية تجعل كل صفحة انتظارًا مرئيًا متكررًا.",
            en: "An onEndReachedThreshold around 0.4 of screen height means the next page is requested while the user still reads, arriving before they hit blank. A zero threshold makes every page a repeated visible wait.",
          },
        },
      },
      {
        title: {
          ar: "`FlashList` و`SectionList`: متى تتجاوز `FlatList`؟",
          en: "FlashList and SectionList: when to go beyond FlatList?",
        },
        paragraphs: {
          ar: [
            "‏`FlashList` يعيد تدوير الخلايا فعليًا: خلية خرجت من الشاشة تُعاد تهيئتها لعنصر قادم بدل فكّها وتركيب جديدة، فينخفض عمل خيط `JavaScript` أثناء التمرير السريع ويقل الفراغ الأبيض في القوائم الثقيلة الصور والصفوف المعقدة. متطلباته صريحة: ‏`estimatedItemSize` قريب من الحقيقة حتى يحسب المواضع، وصفوف لا تحمل حالة محلية تتسرب لعنصر آخر عند إعادة الاستخدام — أي حالة يجب أن تأتي من البيانات بمفتاحها — وانتباه لأنواع الصفوف المختلفة (`getItemType`) حتى لا تُدوّر خلية بطاقة لصف عنوان. الانتقال إليه قرار قياس: وثّق تقطيعًا أو فراغًا على أجهزة جمهورك ببيانات واقعية، ثم قارن بعد الانتقال بالأرقام نفسها؛ مكتبة أسرع نظريًا بلا قياس قد تضيف صيانة بلا مكسب يشعر به أحد.",
            "أما `SectionList` فيخدم بنية مختلفة: بيانات مجمعة في أقسام لكلٍّ رأس يلتصق أعلى الشاشة أثناء تمرير قسمه، كوحدات دورة بدروسها أو معجم بمفردات مجمعة بأحرف. تمرر `sections` بمصفوفة أقسام عنوان وبيانات، و`renderSectionHeader` لرأس كل قسم، وتبقى انضباطات الهوية والتذكير نفسها. لا تحاكِ الأقسام بإدراج صفوف عناوين داخل `FlatList` مسطحة؛ ستفقد الالتصاق ودلالة البنية وتتعقد مفاتيحك. والجدول التالي قرار الاختيار الثلاثي بمعاييره، والمثال يري `SectionList` بوحدات ودروسها كما ستبنيها في مشروع الوحدة، لأن بنية محتوى تعليمي مجمع هي الحالة الطبيعية لهذا المكوّن في منصتنا.",
          ],
          en: [
            "FlashList truly recycles cells: a cell leaving the screen is reinitialized for an incoming item instead of unmounted and a new one mounted, reducing JS-thread work during fast scrolling and white blank in image-heavy, complex-row lists. Its requirements are explicit: estimatedItemSize close to truth so it computes positions, rows carrying no local state leaking to another item on reuse—all state from data by key—and attention to differing row types (getItemType) so a card cell is not recycled into a title row. Moving to it is a measurement decision: document stutter or blank on your audience's devices with realistic data, then compare after moving with the same numbers; a theoretically faster library without measurement may add maintenance with no gain anyone feels.",
            "SectionList serves a different structure: data grouped in sections each with a header sticking to the screen top while its section scrolls, like course units with their lessons or a dictionary grouped by letters. You pass sections as an array of title-plus-data, renderSectionHeader for each section's header, and the same identity and memoization disciplines hold. Do not simulate sections by inserting title rows into a flat FlatList; you lose stickiness and structural semantics and complicate keys. The table is the three-way choice with its criteria, and the example shows SectionList with units and lessons as you will build in the unit project, because grouped educational content is this component's natural case on our platform.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { SectionList, StyleSheet, Text, View } from "react-native";
import type { Lesson } from "./lesson-types";

type UnitSection = {
  title: string;
  data: Lesson[];
};

export function UnitSections({ sections }: { sections: UnitSection[] }) {
  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      stickySectionHeadersEnabled
      renderSectionHeader={({ section }) => (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
        </View>
      )}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text style={styles.rowTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.rowMeta}>{item.minutes} min</Text>
        </View>
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={
        <Text style={styles.empty}>No units published yet.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    backgroundColor: "#e8eefc",
    paddingStart: 16,
    paddingEnd: 16,
    paddingVertical: 10,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#1d4ed8" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minHeight: 56,
    paddingStart: 16,
    paddingEnd: 16,
    backgroundColor: "#ffffff",
  },
  rowTitle: { flex: 1, fontSize: 15, color: "#14213d" },
  rowMeta: { fontSize: 14, color: "#475569" },
  separator: { height: 1, backgroundColor: "#e2e8f0", marginStart: 16 },
  empty: { padding: 32, textAlign: "center", fontSize: 15, color: "#64748b" },
});`,
          explanation: {
            ar: "قائمة أقسام برؤوس لاصقة لوحدات ودروسها، بهوية مستقرة وانضباطات القائمة نفسها، بدل محاكاة عناوين داخل قائمة مسطحة.",
            en: "A section list with sticky headers for units and their lessons, with stable identity and the same list disciplines, instead of simulating titles inside a flat list.",
          },
          expectedOutput:
            "Unit headers stick while their lessons scroll beneath, then yield to the next unit header.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي قائمة لأي بنية وحمل؟",
            en: "Decision table: which list for which structure and load?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "السبب", "الثمن أو الشرط"],
            en: ["Case", "Choice", "Reason", "Price or condition"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة مسطحة معتادة مئات العناصر",
                "`FlatList` منضبطة",
                "مدمجة، ناضجة، بلا تبعية خارجية",
                "هوية وتذكير وبيانات غير معدّلة",
              ],
              cellsEn: [
                "Ordinary flat list, hundreds of items",
                "Disciplined FlatList",
                "Built-in, mature, no external dependency",
                "Identity, memoization, immutable data",
              ],
            },
            {
              cellsAr: [
                "آلاف صفوف ثقيلة وفراغ مقاس فعليًا",
                "`FlashList`",
                "تدوير خلايا حقيقي يقلل عمل الخيط",
                "`estimatedItemSize` دقيق وصفوف بلا حالة متسربة",
              ],
              cellsEn: [
                "Thousands of heavy rows, measured blank",
                "FlashList",
                "True cell recycling cuts thread work",
                "Accurate estimatedItemSize, leak-free rows",
              ],
            },
            {
              cellsAr: [
                "بيانات مجمعة بوحدات أو أحرف",
                "`SectionList`",
                "رؤوس لاصقة ودلالة بنية حقيقية",
                "بيانات أقسام معدة مسبقًا بعناوينها",
              ],
              cellsEn: [
                "Data grouped by units or letters",
                "SectionList",
                "Sticky headers, true structural semantics",
                "Pre-shaped section data with titles",
              ],
            },
            {
              cellsAr: [
                "محتوى قصير معروف العدد",
                "`ScrollView` (درس سابق)",
                "بساطة تخطيط كاملة بلا افتراضية",
                "يرسم كل الأبناء فورًا؛ لا ينمو بلا سقف",
              ],
              cellsEn: [
                "Short known-count content",
                "ScrollView (earlier lesson)",
                "Full layout simplicity, no virtualization",
                "Renders all children at once; no uncapped growth",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حالة الصف تعيش في البيانات لا الخلية",
            en: "Note: row state lives in data, not the cell",
          },
          body: {
            ar: "توسع مفتوح أو تحديد أو نص مدخل داخل صف سيضيع أو يتسرب عند فكّ الخلية أو تدويرها. ارفع الحالة لبياناتك بمفتاح العنصر ومرّرها خاصية للصف، فيبقى العرض أمينًا مهما تحركت الخلايا.",
            en: "An open expansion, selection or typed text inside a row vanishes or leaks when the cell unmounts or recycles. Lift state into your data keyed by item and pass it as a prop, so display stays faithful however cells move.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تغيير عنصر يعيد رسم القائمة كلها",
          en: "One item change re-renders the whole list",
        },
        body: {
          ar: "بيانات معدّلة مباشرة وصفوف غير مذكّرة وردود نداء جديدة كل رسم تعني ألف صف يعاد بناؤه عند كل تفاعل. هوية مستقرة وبيانات غير معدّلة وصف مذكّر بخصائص مستقرة تجعل التغيير موضعيًا.",
          en: "Directly mutated data, unmemoized rows and new callbacks every render mean a thousand rows rebuilt at each interaction. Stable identity, immutable data and a memoized row with stable props make change local.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "طلبات صفحات مكررة وعناصر مكررة المعرّف",
          en: "Duplicate page requests and duplicate-id items",
        },
        body: {
          ar: "`onEndReached` ينطلق مرارًا؛ بلا علم انشغال ودمج مزيل للمكررات ستتكرر الطلبات والعناصر وتحذّر القائمة من مفاتيح متماثلة. علم واحد ونهاية معلنة ودمج بالمعرّف يحسمون النمط كله.",
          en: "onEndReached fires repeatedly; without a busy flag and deduplicating merge, requests and items repeat and the list warns about identical keys. One flag, a declared end and merge-by-id settle the whole pattern.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "قائمة بلا سقف من خادم غير موثوق الحجم",
          en: "An uncapped list from a server of untrusted size",
        },
        body: {
          ar: "جلب كل العناصر دفعة واحدة من واجهة قد تعيد عشرات الآلاف يجمّد التحليل والذاكرة ويستنزف باقة المستخدم. صفّح من الخادم بمؤشر وسقف صفحة، واعرض تدريجيًا، فالأداء والأمن والكلفة هنا وجه واحد.",
          en: "Fetching all items at once from an API that may return tens of thousands freezes parsing and memory and drains the user's data plan. Paginate server-side with cursor and page cap, displaying progressively; performance, security and cost are one face here.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إصلاح قائمة تعيد رسم نفسها كلها",
          en: "Exercise 1: fixing a list that re-renders itself entirely",
        },
        prompt: {
          ar: "قائمة دروس يتقطع تمريرها كلما أكمل المستخدم درسًا واحدًا. شخّص ثلاث علل محتملة في الهوية والبيانات والصفوف، واكتب نسخة مصلحة تثبت أن صفًا واحدًا فقط يتغير.",
          en: "A lesson list stutters whenever the user completes one lesson. Diagnose three likely faults in identity, data and rows, and write a fixed version proving only one row changes.",
        },
        requirements: {
          ar: [
            "مفتاح من معرّف الدرس لا المؤشر، وتحديث بيانات غير معدّل يبدّل مرجع المتغير فقط.",
            "صف مذكّر بخصائص مستقرة ورد نداء يمرر المعرّف لا إغلاقًا جديدًا لكل صف.",
            "طريقة تحقق عملية: عدّاد رسم أو أداة تنميط تثبت موضعية التغيير.",
          ],
          en: [
            "Key from lesson id not index, immutable data update replacing only the changed reference.",
            "Memoized row with stable props and a callback passing id, not a new closure per row.",
            "A practical verification: render counter or profiler proving change locality.",
          ],
        },
        hint: {
          ar: "اسأل عن كل صف: هل تغيرت خصائصه مرجعًا أو قيمة؟ إن تغيرت كلها كل مرة، فالعلل في بناء البيانات أو الخصائص لا في القائمة نفسها.",
          en: "Ask of each row: did its props change by reference or value? If all change every time, the faults are in data or prop construction, not the list itself.",
        },
        solution: {
          language: "tsx",
          code: `import { memo, useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text } from "react-native";
import type { Lesson } from "./lesson-types";

const Row = memo(function Row({
  lesson,
  onToggle,
}: {
  lesson: Lesson;
  onToggle: (id: string) => void;
}) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={lesson.title}
      accessibilityState={{ checked: lesson.completed }}
      onPress={() => onToggle(lesson.id)}
      style={styles.row}
    >
      <Text style={styles.title}>
        {lesson.completed ? "✓ " : ""}
        {lesson.title}
      </Text>
    </Pressable>
  );
});

export function FixableList({ initial }: { initial: Lesson[] }) {
  const [lessons, setLessons] = useState(initial);

  const toggle = useCallback((id: string) => {
    setLessons((prev) =>
      prev.map((lesson) =>
        lesson.id === id
          ? { ...lesson, completed: !lesson.completed }
          : lesson,
      ),
    );
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Lesson }) => <Row lesson={item} onToggle={toggle} />,
    [toggle],
  );

  return (
    <FlatList
      data={lessons}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
    />
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 56, justifyContent: "center", paddingStart: 16, paddingEnd: 16 },
  title: { fontSize: 16, color: "#14213d" },
});`,
          explanation: {
            ar: "تحديث يبدّل مرجع الدرس المتغير وحده، وصف مذكّر برد نداء مستقر، فلا يرى بقية الصفوف أي خاصية متغيرة ولا يعيد رسمها المحرك.",
            en: "An update replacing only the changed lesson's reference, with a memoized row and stable callback, so other rows see no changed prop and are not re-rendered.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قرار قائمة بقياس لا بانطباع",
          en: "Exercise 2: a list decision by measurement, not impression",
        },
        prompt: {
          ar: "قائمة منتجات بصور ثقيلة يتردد فريقك بين إبقاء `FlatList` والانتقال لـ`FlashList`. اكتب خطة قياس حاسمة ومعيار قرار مكتوبًا قبل تنفيذ أي انتقال.",
          en: "A product list with heavy images has your team torn between keeping FlatList and moving to FlashList. Write a decisive measurement plan and a written decision criterion before executing any move.",
        },
        requirements: {
          ar: [
            "قياس على أضعف جهاز جمهور حقيقي ببيانات وصور واقعية الحجم والعدد.",
            "مؤشرات مسماة: فراغ أبيض أثناء تمرير سريع، ومعدل إطارات خيط `JS`، وزمن أول رسم.",
            "معيار قرار رقمي مسبق يبرر كلفة مكتبة خارجية وانضباط تدويرها أو يرفضها.",
          ],
          en: [
            "Measurement on the weakest real audience device with realistic data and image sizes/counts.",
            "Named indicators: white blank during fast scroll, JS-thread frame rate, first-render time.",
            "A prior numeric decision criterion justifying an external library's cost and recycling discipline, or rejecting it.",
          ],
        },
        hint: {
          ar: "قبل لوم القائمة، افحص الصور: مقاس مصغر من الخادم وأبعاد محجوزة قد يحلان الفراغ دون أي مكتبة جديدة، فالقياس العادل يثبّت بقية العوامل.",
          en: "Before blaming the list, inspect images: server-resized dimensions and reserved space may cure blank without any new library, so fair measurement fixes other variables.",
        },
        solution: {
          language: "ts",
          code: `// Measurement plan before any list-library migration.
export const listDecisionPlan = {
  device: "Weakest phone in audience analytics (not flagship)",
  data: "1000 products, production image URLs and sizes",
  fixedFirst: [
    "Server-resized thumbnails at display size",
    "Reserved aspect ratio per row image",
    "Memoized rows, stable keys, immutable updates",
  ],
  metrics: [
    "White-blank rows visible during fast fling (count)",
    "JS-thread fps during fling (Perf Monitor)",
    "Time to first meaningful row",
  ],
  criterion:
    "Migrate to FlashList only if blank rows persist after " +
    "image fixes AND a prototype branch cuts blank count " +
    "by at least half on the same device and data.",
  otherwise: "Keep disciplined FlatList; revisit when data grows.",
} as const;`,
          explanation: {
            ar: "خطة تثبّت الصور والانضباط أولًا، وتقيس فراغًا وإطارات على جهاز الجمهور الضعيف، بمعيار رقمي مسبق يجعل الانتقال قرارًا لا موضة.",
            en: "A plan fixing images and discipline first, measuring blank and frames on the audience's weak device, with a prior numeric criterion making migration a decision, not fashion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الافتراضية ترسم الظاهر وهامشه فقط؛ حالة الصف تعيش في بياناتك بمفتاحها لا داخل خلية تُفكّ وتُدوّر.",
      "هوية مستقرة من البيانات وبيانات غير معدّلة وصفوف مذكّرة: ثلاثية تجعل تغيير عنصر يعيد رسم صفه وحده.",
      "`getItemLayout` للارتفاعات المعلومة يقفز فوريًا، وخصائص النافذة مقايضات ذاكرة وسلاسة تُقاس لا تُنسخ.",
      "تصفح منضبط: علم انشغال ومؤشر خادمي ودمج بلا مكررات وذيل ثابت، وخطأ يعيد المحاولة دون فقدان المعروض.",
      "`FlashList` لفراغ مقاس بصفوف ثقيلة، و`SectionList` لبنية أقسام أصلًا، و`FlatList` المنضبطة بداية كل قائمة.",
    ],
    takeawaysEn: [
      "Virtualization renders only the visible plus margin; row state lives in your data by key, not inside a cell that unmounts and recycles.",
      "Stable data identity, immutable data and memoized rows: the trio making one item's change re-render only its row.",
      "getItemLayout for known heights jumps instantly; window props are memory/smoothness tradeoffs to measure, not copy.",
      "Disciplined paging: busy flag, server cursor, deduplicated merge, fixed footer, and errors retrying without losing what is shown.",
      "FlashList for measured blank with heavy rows, SectionList for inherently sectioned structure, disciplined FlatList as every list's start.",
    ],
    glossary: [
      {
        term: "Virtualization",
        definition: {
          ar: "افتراضية: رسم العناصر الظاهرة وهامشها فقط من قائمة كبيرة، وفكّ أو تدوير ما ابتعد، لذاكرة ورسم شبه ثابتين.",
          en: "Virtualization: rendering only visible items plus margin from a large list, unmounting or recycling distant ones, for near-constant memory and rendering.",
        },
      },
      {
        term: "keyExtractor",
        definition: {
          ar: "مستخرج المفتاح: دالة تعيد معرّفًا مستقرًا فريدًا لكل عنصر من بياناته، يربط به المحرك الصف بعنصره عبر التغيرات.",
          en: "keyExtractor: a function returning a stable unique id per item from its data, binding row to item across changes.",
        },
      },
      {
        term: "Cell Recycling",
        definition: {
          ar: "تدوير الخلايا: إعادة تهيئة خلية خرجت من الشاشة لعنصر قادم بدل فكّها وتركيب جديدة، كما يفعل `FlashList`.",
          en: "Cell recycling: reinitializing a cell that left the screen for an incoming item instead of unmounting and mounting a new one, as FlashList does.",
        },
      },
      {
        term: "getItemLayout",
        definition: {
          ar: "خريطة مواضع فورية لارتفاعات معلومة: طول كل عنصر وإزاحته، تتيح قفزًا دقيقًا دون قياس تدريجي.",
          en: "An instant position map for known heights: each item's length and offset, enabling precise jumping without gradual measurement.",
        },
      },
      {
        term: "Cursor Pagination",
        definition: {
          ar: "تصفح بمؤشر: صفحات خادم بمؤشر موضع مستقر بدل إزاحة رقمية تنزلق عند إدراج عناصر بين الصفحات.",
          en: "Cursor pagination: server pages by a stable position cursor instead of numeric offset sliding when items insert between pages.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-lists-flatlist-flashlist-demo.js
// Simulates list windowing: only visible rows plus margin are mounted.

const ROW_HEIGHT = 72;
const VIEWPORT = 720; // 10 rows visible
const WINDOW_SCREENS = 5; // windowSize: 2 above + visible + 2 below

function mountedWindow(totalItems, scrollOffset) {
  const firstVisible = Math.floor(scrollOffset / ROW_HEIGHT);
  const visibleCount = Math.ceil(VIEWPORT / ROW_HEIGHT);
  const margin = Math.floor(((WINDOW_SCREENS - 1) / 2) * visibleCount);
  const start = Math.max(0, firstVisible - margin);
  const end = Math.min(totalItems - 1, firstVisible + visibleCount - 1 + margin);
  return { start, end, mounted: end - start + 1, firstVisible };
}

for (const offset of [0, 3600, 36000, 71928]) {
  const w = mountedWindow(1000, offset);
  console.log(
    "offset " + offset + ": firstVisible=" + w.firstVisible +
    " mounted rows " + w.start + ".." + w.end + " (" + w.mounted + " of 1000)"
  );
}

console.log("ScrollView would mount all 1000 rows at once.");
console.log("Virtualization keeps mounted rows near-constant as data grows.");

// Identity check: index keys vs id keys after deleting first item.
const lessons = [{ id: "a" }, { id: "b" }, { id: "c" }];
const afterDelete = lessons.slice(1);
console.log("After deleting first, id keys stay:", afterDelete.map((l) => l.id).join(","));
console.log("Index keys would shift: b gets key 0 (a's old state), c gets key 1.");`,
    quiz: [
      {
        questionAr:
          "حذف أول درس من قائمة جعل علامة إكماله تظهر على الدرس الذي صار أولًا. ما العلّة والإصلاح؟",
        questionEn:
          "Deleting the first lesson made its completion mark appear on the lesson that became first. What is the fault and fix?",
        optionsAr: [
          "المفاتيح من مؤشر المصفوفة فالتصقت الحالة بالموضع؛ اجعل `keyExtractor` يعيد معرّف الدرس المستقر من البيانات",
          "القائمة تحتاج إعادة تشغيل بعد كل حذف",
          "علامة الإكمال يجب أن تُحذف يدويًا من كل الصفوف",
          "استخدم `ScrollView` حتى لا تتحرك الصفوف",
        ],
        optionsEn: [
          "Keys come from array index so state stuck to position; make keyExtractor return the lesson's stable id from data",
          "The list needs restarting after every deletion",
          "The completion mark must be manually cleared from all rows",
          "Use ScrollView so rows never move",
        ],
        answer: 0,
        explanationAr:
          "الهوية بالموضع تعني أن الصف يرث حالة ساكنه السابق عند الإزاحة. المعرّف المستقر يربط الصف بعنصره مهما تغير ترتيبه أو حذف جيرانه.",
        explanationEn:
          "Identity by position means a row inherits its previous occupant's state on shift. A stable id binds row to item however order changes or neighbors are deleted.",
      },
      {
        questionAr:
          "إكمال درس واحد يجمّد قائمة ألف درس لحظة. ما الثلاثية التي تصلحها؟",
        questionEn:
          "Completing one lesson freezes a thousand-lesson list for a moment. What trio fixes it?",
        optionsAr: [
          "صور أصغر وخط أصغر وظل أخف",
          "بيانات غير معدّلة تبدّل مرجع المتغير فقط، وصف مذكّر، وخصائص وردود نداء مستقرة المرجع",
          "زيادة `windowSize` حتى تُرسم القائمة كلها مسبقًا",
          "تأخير تحديث الحالة ثانية حتى يهدأ التمرير",
        ],
        optionsEn: [
          "Smaller images, smaller font and lighter shadow",
          "Immutable data replacing only the changed reference, a memoized row, and reference-stable props and callbacks",
          "Increasing windowSize until the whole list pre-renders",
          "Delaying the state update a second until scrolling calms",
        ],
        answer: 1,
        explanationAr:
          "التجميد إعادة رسم ألف صف لأن خصائصها كلها بدت متغيرة. الثلاثية تجعل صفًا واحدًا متغيرًا فعلًا في نظر المحرك، فيرسمه وحده.",
        explanationEn:
          "The freeze is a thousand rows re-rendering because all their props looked changed. The trio makes exactly one row genuinely changed in the engine's eyes, so it renders alone.",
      },
      {
        questionAr:
          "صفوف متساوية الارتفاع بقرار تصميم وتحتاج قفزًا فوريًا لدرس بعينه من بحث. أي أداة ولماذا؟",
        questionEn:
          "Rows are equal-height by design decision and you need instant jumping to a specific lesson from search. Which tool and why?",
        optionsAr: [
          "تمرير تدريجي سريع حتى يظهر الدرس",
          "رسم القائمة كلها في `ScrollView` ليعرف المواضع",
          "`getItemLayout` بطول وإزاحة كل عنصر، فتعرف القائمة موضع أي مؤشر فورًا دون قياس تدريجي",
          "تخمين موضع تقريبي وترك المستخدم يبحث بعينه",
        ],
        optionsEn: [
          "Fast gradual scrolling until the lesson appears",
          "Rendering the whole list in a ScrollView so positions are known",
          "getItemLayout with each item's length and offset, so the list knows any index's position instantly without gradual measurement",
          "Guessing an approximate position and letting the user search visually",
        ],
        answer: 2,
        explanationAr:
          "الارتفاع المعلوم خريطة مواضع حسابية كاملة؛ القفز يصبح إزاحة محسوبة لا رحلة قياس. الكذب بأرقام تقريبية لارتفاعات متفاوتة هو المحظور، لا استخدام الأداة لمتساوية حقيقية.",
        explanationEn:
          "Known height is a complete computed position map; jumping becomes a calculated offset, not a measurement journey. Lying with approximate numbers for varied heights is forbidden, not using the tool for truly equal rows.",
      },
      {
        questionAr:
          "فريق يريد الانتقال لـ`FlashList` لأن فيديو قال إنه أسرع، وقائمته الحالية سلسة على أجهزة جمهوره. ما القرار الناضج؟",
        questionEn:
          "A team wants to move to FlashList because a video said it is faster, while its current list is smooth on audience devices. What is the mature decision?",
        optionsAr: [
          "الانتقال فورًا؛ الأسرع نظريًا أفضل دائمًا",
          "رفض أي مكتبة خارجية مبدئيًا مهما قيس لاحقًا",
          "الانتقال جزئيًا لنصف الشاشات احتياطًا",
          "البقاء على `FlatList` المنضبطة ما دامت سلسة بالقياس، والانتقال فقط إن ظهر فراغ أو تقطيع مقاس ببيانات وأجهزة حقيقية يبرر كلفة التبعية وانضباط التدوير",
        ],
        optionsEn: [
          "Migrate immediately; theoretically faster is always better",
          "Reject any external library on principle whatever is measured later",
          "Migrate half the screens just in case",
          "Stay on disciplined FlatList while it measures smooth, migrating only if measured blank or stutter with real data and devices justifies the dependency cost and recycling discipline",
        ],
        answer: 3,
        explanationAr:
          "المكتبة الخارجية كلفة صيانة وانضباط تدوير؛ لا تُشترى بانطباع فيديو بل بقياس مشكلة حقيقية ومكسب مثبت على أجهزة جمهورك وبياناتك.",
        explanationEn:
          "An external library costs maintenance and recycling discipline; it is bought not by video impression but by measuring a real problem and proven gain on your audience's devices and data.",
      },
    ],
  },
  {
    slug: "react-native-forms-keyboard-input",
    titleAr:
      "النماذج ولوحة المفاتيح والإدخال (`Forms & Keyboard`): `TextInput` مضبوط وتحقق محترم وإدارة تركيز آمنة",
    titleEn:
      "Forms, keyboard and input: controlled TextInput, respectful validation and safe focus management",
    summaryAr:
      "النموذج هو لحظة الحقيقة في أي تطبيق: تسجيل دخول، أو إنشاء حساب، أو بحث، أو إدخال بيانات دفع، وكل احتكاك صغير فيه يكلّف مستخدمين حقيقيين. الدرس يبني نماذج `React Native` احترافية من الأساس: ‏`TextInput` مضبوط (`Controlled`) بحالة واحدة للحقيقة، وأنواع لوحة مفاتيح (`keyboardType`) وخصائص إكمال تلقائي ورسملة تليق بكل حقل، وإدخال آمن (`secureTextEntry`) لكلمات المرور مع إظهار واعٍ، وتجنّب لوحة المفاتيح (`KeyboardAvoidingView`) بسلوك مختلف بين المنصتين حتى لا تختفي الحقول والأزرار خلفها. ثم تجربة تحقق (`Validation UX`) محترمة: أخطاء عند اللمس والترك لا عند كل حرف، ورسائل تصف الإصلاح لا تلوم المستخدم، وإمكانية وصول تعلن الخطأ لقارئ الشاشة. وأخيرًا إدارة تركيز (`Focus Management`): انتقال بـ«التالي» بين الحقول، وإرسال من لوحة المفاتيح، وإغلاقها عند الحاجة، بلا قفزات تخطيط أو حقول محجوبة. بنهايته تبني نموذج تسجيل كاملًا يبدو أصليًا على المنصتين وبالعربية والإنجليزية.",
    summaryEn:
      "The form is the moment of truth in any app: sign-in, account creation, search or payment entry, where every small friction costs real users. This lesson builds professional React Native forms from the ground: controlled TextInput with one source of truth, keyboard types and autocomplete/capitalization props fitting each field, secure entry for passwords with conscious reveal, and KeyboardAvoidingView with differing platform behavior so fields and buttons never hide behind the keyboard. Then respectful validation UX: errors on touch and blur, not at every character, messages describing the fix rather than blaming the user, and accessibility announcing errors to screen readers. Finally focus management: next-key traversal between fields, submitting from the keyboard, and dismissing it when needed, without layout jumps or obscured fields. By its end you build a complete registration form feeling native on both platforms, in Arabic and English.",
    duration: "135 دقيقة",
    source: "https://reactnative.dev/docs/textinput",
    prerequisitesAr: [
      "دروس المكوّنات والتخطيط والقوائم: شاشة قابلة للتمرير بمناطق أمان وخصائص منطقية هي هيكل النموذج.",
      "حالة `React` المضبوطة ورفعها من دورة `React`؛ كل حقل هنا قيمة وحالة وحدث تغيير صريح.",
      "وعي أمني أولي: كلمات المرور وبيانات المستخدم أمانة، وسنعاملها كذلك في الإدخال والتخزين والنقل.",
    ],
    prerequisitesEn: [
      "The components, layout and lists lessons: a scrollable screen with safe areas and logical properties is the form's structure.",
      "Controlled React state and lifting it from the React course; every field here is a value, state and explicit change event.",
      "Initial security awareness: passwords and user data are a trust, treated as such in entry, storage and transport.",
    ],
    objectivesAr: [
      "بناء حقول `TextInput` مضبوطة بأنواع لوحة ورسملة وإكمال تلقائي مناسبة لكل نوع بيانات.",
      "حماية كلمات المرور بـ`secureTextEntry` وإظهار واعٍ، دون تسجيلها أو عرضها في أخطاء أو سجلات.",
      "تجنّب لوحة المفاتيح بـ`KeyboardAvoidingView` وسلوك منصتين، بحيث لا يُحجب حقل أو زر إجراء أبدًا.",
      "تصميم تحقق محترم التوقيت والرسائل: عند الترك والإرسال، ووصف للإصلاح، وإعلان وصول للخطأ.",
      "إدارة التركيز: انتقال «التالي» بين الحقول، وإرسال أخير، وإغلاق لوحة بلا قفزات أو فقدان إدخال.",
    ],
    objectivesEn: [
      "Build controlled TextInput fields with keyboard type, capitalization and autocomplete fitting each data kind.",
      "Protect passwords with secureTextEntry and conscious reveal, without logging or showing them in errors or logs.",
      "Avoid the keyboard with KeyboardAvoidingView and two-platform behavior, so no field or action button is ever obscured.",
      "Design validation respectful in timing and messages: on blur and submit, describing the fix, with accessibility error announcement.",
      "Manage focus: next-key traversal between fields, final submit, and keyboard dismissal without jumps or lost input.",
    ],
    explanationAr: [
      "الحقل المضبوط (`Controlled Input`) عقد بسيط: قيمة الحقل تأتي من حالتك (`value`)، وكل تغيير يصعد حدثًا (`onChangeText`) يحدّث الحالة، فتكون حالتك مصدر الحقيقة الوحيد الذي يقرأه التحقق والإرسال والحفظ المسودة. البديل غير المضبوط يترك الحقيقة داخل العرض الأصلي فتطاردها بمراجع وقراءات متأخرة، ويصعب التحقق الفوري وتنسيق الإدخال كتجميع أرقام هاتف. لكن الضبط له كلفة يجب احترامها: كل حرف يعيد رسم ما يملك الحالة، فنموذج ضخم بحالة واحدة في الجذر يعيد رسم كل الحقول عند كل حرف؛ الحل مكوّن حقل مذكّر أو حالة موزعة بحسب الحقل حين يثبت القياس الحاجة، لا هجر الضبط. وانتبه لفرق `onChangeText` الذي يعطيك السلسلة مباشرة عن `onChange` الحدثي الأثقل؛ الأول هو أداة النماذج اليومية.",
      "كل حقل يجب أن يطلب لوحة المفاتيح التي يستحقها: ‏`keyboardType` بقيم `email-address` للبريد، و`phone-pad` للهاتف، و`number-pad` أو `decimal-pad` للأرقام والمبالغ، و`url` للروابط، فيظهر للمستخدم مفاتيح ذات صلة بدل لوحة حروف كاملة يصطاد منها أرقامًا. رافقها بخصائص دقيقة: `autoCapitalize` بقيمة `none` للبريد وأسماء المستخدمين حتى لا تفسد الرسملة التلقائية قيمة حساسة، و`autoCorrect` معطّلًا لحقول لا تحتمل تصحيحًا كالأكواد، و`autoComplete` و`textContentType` بقيم دلالية (`email` و`password` و`one-time-code`) تتيح للنظام ملء بيانات محفوظة واقتراح كلمات مرور قوية ورموز تحقق من الرسائل. هذه الخصائص ليست زينة؛ هي الفرق بين نموذج يشعر بأنه ابن المنصة ونموذج غريب يعاقب كل إدخال. ولكلمة المرور `secureTextEntry` يخفي الحروف، مع زر إظهار واعٍ يبدّلها مؤقتًا بطلب المستخدم، ولا تُسجّل القيمة في سجل أو خطأ أو تحليلات أبدًا.",
      "لوحة المفاتيح ضيف يغطي نصف الشاشة السفلي، ونموذج لا يتجنبها يخفي حقوله وأزراره خلفها فيضيع المستخدم. ‏`KeyboardAvoidingView` يضبط حشوة أو ارتفاع أو موضع محتواه عند ظهور اللوحة، وسلوكه يختلف منصاتيًا: ‏`behavior` بقيمة `padding` غالبًا في `iOS` و`height` أو اعتماد تغيير حجم النافذة الأصلي في `Android`، مع `keyboardVerticalOffset` لتعويض رأس تنقل فوقه. داخل تمرير، اجمع بينه وبين `ScrollView` بحشوة سفلية كافية و`keyboardShouldPersistTaps` حتى تعمل الأزرار من أول لمسة، واختبر أطول نموذج على أصغر شاشة بلوحة مفتوحة: هل يصل المستخدم لكل حقل وزر الإرسال دون إغلاق اللوحة؟ إن لم يصل، فالنموذج مكسور مهما بدا جميلًا واللوحة مغلقة. هذه هي لحظة الاختبار التي ينساها الجميع ويدفع ثمنها المستخدم عند أول تسجيل.",
      "التحقق المحترم توقيت ورسالة وإعلان. التوقيت: لا تصرخ بخطأ عند أول حرف يكتبه مستخدم لم يكمل بريده بعد؛ اعرض الخطأ بعد ترك الحقل (`onBlur`) أو عند محاولة إرسال، وأعد التحقق أثناء الإصلاح بعد ظهور الخطأ حتى يختفي فور صحته، فتشعر التجربة بمساعدة لا بمراقبة. الرسالة تصف الإصلاح: «أدخل بريدًا بصيغة name@example.com» لا «إدخال غير صالح» الغامضة ولا لومًا. والإعلان: اربط الخطأ بالحقل بصريًا وسمعيًا — لون وحدود ورسالة أسفله، و`accessibilityLabel` أو وصف يضم الخطأ، وتركيز ينتقل لأول حقل خاطئ عند إرسال فاشل. وإدارة التركيز تكمل التجربة: مفتاح «التالي» (`returnKeyType: next`) ينقل للحقل التالي بمرجع (`ref`)، وآخر حقل مفتاحه «إرسال» ينفذ الإرسال نفسه، وزر الإجراء يبقى مرئيًا فوق اللوحة. نموذج بهذه التفاصيل يحوّل أعلى لحظات الاحتكاك إلى ثقة.",
    ],
    explanationEn: [
      "A controlled input is a simple contract: the field's value comes from your state (value), every change rises as an event (onChangeText) updating state, so your state is the single source of truth read by validation, submission and draft saving. The uncontrolled alternative leaves truth inside the native view, chased via refs and late reads, making instant validation and input formatting like phone grouping hard. But control has a cost to respect: every character re-renders whoever owns the state, so a huge form with one root state re-renders all fields per character; the fix is a memoized field component or per-field distributed state when measurement proves need, not abandoning control. Note onChangeText giving you the string directly versus the heavier event-based onChange; the former is the daily forms tool.",
      "Every field should request the keyboard it deserves: keyboardType with email-address for email, phone-pad for phone, number-pad or decimal-pad for numbers and amounts, and url for links, showing relevant keys instead of a full letter keyboard hunting for digits. Accompany with precise props: autoCapitalize none for email and usernames so automatic capitalization never corrupts a sensitive value, autoCorrect disabled for fields tolerating no correction like codes, and autoComplete/textContentType with semantic values (email, password, one-time-code) letting the system fill saved data, suggest strong passwords and offer verification codes from messages. These props are not decoration; they are the difference between a form feeling native to the platform and a foreign form punishing every entry. For passwords, secureTextEntry hides characters, with a conscious reveal button toggling temporarily at user request, and the value is never logged in logs, errors or analytics.",
      "The keyboard is a guest covering the screen's lower half, and a form not avoiding it hides fields and buttons behind it, losing the user. KeyboardAvoidingView adjusts its content's padding, height or position when the keyboard appears, behaving differently per platform: behavior padding usually on iOS, height or relying on native window resizing on Android, with keyboardVerticalOffset compensating a navigation header above it. Inside scrolling, combine it with ScrollView with sufficient bottom padding and keyboardShouldPersistTaps so buttons work on first tap, and test the longest form on the smallest screen with keyboard open: can the user reach every field and the submit button without closing the keyboard? If not, the form is broken however beautiful with keyboard closed. This is the test moment everyone forgets and users pay for at first registration.",
      "Respectful validation is timing, message and announcement. Timing: do not shout an error at the first character of an unfinished email; show error after leaving the field (onBlur) or on submit attempt, and re-validate during fixing after the error appeared so it vanishes the moment it is correct, feeling like help not surveillance. The message describes the fix: 'Enter an email like name@example.com', not vague 'invalid input' or blame. Announcement: tie error to field visually and audibly—color, border and message below, an accessibility label or description including the error, and focus moving to the first wrong field on failed submit. Focus management completes the experience: the next key (returnKeyType: next) moves to the next field via ref, the last field's send key performs submission itself, and the action button stays visible above the keyboard. A form with these details turns the highest-friction moment into trust.",
    ],
    sections: [
      {
        title: {
          ar: "نموذج تسجيل كامل: حقول مضبوطة ولوحات صحيحة وتجنّب لوحة",
          en: "A complete registration form: controlled fields, right keyboards and keyboard avoidance",
        },
        paragraphs: {
          ar: [
            "المثال التالي نموذج تسجيل مصغر يجمع الدرس: بريد بلوحة بريد ورسملة معطلة وإكمال تلقائي دلالي، وكلمة مرور آمنة الإدخال بزر إظهار، وحاوية تجنّب لوحة بسلوك منصاتي، وتمرير يبقي الأزرار حية اللمس. اقرأ الخصائص حقلًا حقلًا واسأل عن كلٍّ: هل تليق بنوع البيانات؟ بريد يُرسمل أول حرف تلقائيًا خطأ صامت يفسد تسجيل الدخول، وكلمة مرور بلا إكمال تلقائي دلالي تحرم المستخدم مدير كلمات مرور النظام، ولوحة حروف لحقل هاتف عقوبة صغيرة تتكرر. النموذج الاحترافي مجموع هذه الملاءمات الصغيرة، لا تصميم بصري وحده.",
            "لاحظ بنية الحالة: قيم وأخطاء ولمس (`touched`) منفصلة، فيُعرض الخطأ فقط لحقل لُمس أو بعد محاولة إرسال، ويختفي أثناء الإصلاح. وزر الإرسال معطّل أو مفعّل بقرار واعٍ: تعطيله حتى اكتمال الصحة يخفي سبب عدم العمل، بينما إبقاؤه مفعّلًا وعرض الأخطاء عند الضغط يعلّم المستخدم ما ينقص؛ أغلب النماذج الجادة تختار الثاني مع تركيز أول خطأ. ولا تنسَ أن الإرسال حالة غير متزامنة: مؤشر تقدم، ومنع إرسال مزدوج، ورسالة نجاح أو فشل صادقة من الخادم لا تفترض النجاح. النموذج لا ينتهي عند ضغط الزر بل عند تأكيد النتيجة للمستخدم.",
          ],
          en: [
            "The following miniature registration form gathers the lesson: email with email keyboard, disabled capitalization and semantic autocomplete, a secure-entry password with reveal button, a keyboard-avoiding container with platform behavior, and scrolling keeping buttons tap-alive. Read props field by field asking of each: does it fit the data kind? An email auto-capitalizing its first letter is a silent error corrupting sign-in, a password without semantic autocomplete denies the user the system password manager, and a letter keyboard for a phone field is a small repeated punishment. The professional form is the sum of these small fittings, not visual design alone.",
            "Note the state structure: values, errors and touched kept separate, so error shows only for a touched field or after a submit attempt, vanishing during fixing. The submit button's disabled-or-enabled is a conscious decision: disabling until fully valid hides why it does not work, while keeping it enabled and showing errors on press teaches what is missing; most serious forms choose the second with first-error focus. And submission is an async state: progress indicator, double-submit prevention, and an honest success or failure message from the server, never assuming success. The form ends not at button press but at confirming the outcome to the user.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Values = { email: string; password: string };
type Errors = Partial<Record<keyof Values, string>>;

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter an email like name@example.com";
  }
  if (values.password.length < 8) {
    errors.password = "Use at least 8 characters";
  }
  return errors;
}

export function RegisterForm({ onSubmit }: { onSubmit: (v: Values) => void }) {
  const [values, setValues] = useState<Values>({ email: "", password: "" });
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const passwordRef = useRef<TextInput>(null);

  const errors = validate(values);
  const showError = (field: keyof Values) =>
    (touched[field] === true || submitted) && errors[field] != null;

  function update(field: keyof Values, text: string) {
    setValues((prev) => ({ ...prev, [field]: text }));
  }

  function submit() {
    setSubmitted(true);
    if (Object.keys(errors).length === 0) onSubmit(values);
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>Email</Text>
        <TextInput
          value={values.email}
          onChangeText={(text) => update("email", text)}
          onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
          accessibilityLabel="Email"
          placeholder="name@example.com"
          style={[styles.input, showError("email") && styles.inputError]}
        />
        {showError("email") ? (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {errors.email}
          </Text>
        ) : null}

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordRow}>
          <TextInput
            ref={passwordRef}
            value={values.password}
            onChangeText={(text) => update("password", text)}
            onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="done"
            onSubmitEditing={submit}
            accessibilityLabel="Password"
            placeholder="At least 8 characters"
            style={[styles.input, styles.passwordInput, showError("password") && styles.inputError]}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={showPassword ? "Hide password" : "Show password"}
            onPress={() => setShowPassword((value) => !value)}
            style={styles.reveal}
          >
            <Text style={styles.revealText}>{showPassword ? "Hide" : "Show"}</Text>
          </Pressable>
        </View>
        {showError("password") ? (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {errors.password}
          </Text>
        ) : null}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Create account"
          onPress={submit}
          style={({ pressed }) => [styles.submit, pressed && styles.pressed]}
        >
          <Text style={styles.submitText}>Create account</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 20, gap: 10, paddingBottom: 40 },
  label: { fontSize: 15, fontWeight: "700", color: "#14213d", marginTop: 8 },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingStart: 14,
    paddingEnd: 14,
    fontSize: 16,
    color: "#14213d",
    backgroundColor: "#ffffff",
  },
  inputError: { borderColor: "#dc2626" },
  passwordRow: { flexDirection: "row", gap: 10, alignItems: "center" },
  passwordInput: { flex: 1 },
  reveal: {
    minHeight: 48,
    paddingStart: 14,
    paddingEnd: 14,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#e8eefc",
  },
  revealText: { fontSize: 15, fontWeight: "600", color: "#1d4ed8" },
  error: { fontSize: 14, color: "#b91c1c" },
  submit: {
    minHeight: 54,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#2563eb",
    marginTop: 16,
  },
  pressed: { opacity: 0.85 },
  submitText: { color: "#ffffff", fontSize: 16, fontWeight: "700" },
});`,
          explanation: {
            ar: "نموذج مضبوط كامل: لوحات وإكمال دلالي لكل حقل، وكلمة مرور آمنة بإظهار واعٍ، وأخطاء بعد اللمس، وتركيز ينتقل بـ«التالي» ويرسل بـ«تم».",
            en: "A complete controlled form: keyboards and semantic autocomplete per field, secure password with conscious reveal, errors after touch, and focus moving with next and submitting with done.",
          },
          expectedOutput:
            "Keyboard never hides fields or submit; errors appear after blur with fix instructions and vanish as corrected.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: كلمة المرور لا تُسجّل ولا تُعرض في خطأ",
            en: "Security: passwords are never logged or shown in errors",
          },
          body: {
            ar: "قيمة كلمة المرور تعيش في حالة النموذج لحظة الإرسال فقط: لا سجلات تنقيح، لا رسائل خطأ تعيدها، لا تحليلات، لا تخزين محلي بنص صريح. التخزين الآمن للرموز (`expo-secure-store`) لاحقًا، وكلمة المرور نفسها لا تُحفظ على الجهاز أصلًا.",
            en: "The password value lives in form state only for submission: no debug logs, no error messages echoing it, no analytics, no plaintext local storage. Secure token storage (expo-secure-store) comes later; the password itself is never stored on device at all.",
          },
        },
      },
      {
        title: {
          ar: "تحقق محترم وإدارة تركيز: التوقيت والرسالة والانتقال",
          en: "Respectful validation and focus management: timing, message and traversal",
        },
        paragraphs: {
          ar: [
            "تخيّل نموذجًا يصرخ «بريد غير صالح» عند كتابة أول حرف، ويبقي الخطأ بعد إصلاحه حتى إرسال جديد، وزر إرساله معطّل بلا تفسير. كل قرار فيه عكس الاحترام. النموذج المحترم صامت أثناء الكتابة الأولى، واضح عند الترك أو الإرسال، فوري الاختفاء عند الإصلاح، ورسائله تعليمات إصلاح محددة بموضعها تحت الحقل. وحقول بأقنعة تنسيق — هاتف مجمع، تاريخ، مبلغ — تنسّق العرض دون إفساد القيمة الخام المخزنة، وتتحمل الحذف واللصق دون قفز مؤشر عبثي؛ اختبر اللصق دائمًا فهو طريق إدخال حقيقي من مديري كلمات المرور والرسائل. والتحقق على العميل تجربة استخدام فقط؛ الخادم يعيد التحقق كاملًا لأن العميل بيئة غير موثوقة، وقاعدة «تحقق مرتين: للتجربة هنا وللأمن هناك» لا استثناء لها.",
            "إدارة التركيز سلسلة قرارات صغيرة تصنع شعور الاحتراف: تركيز تلقائي (`autoFocus`) لحقل البحث الوحيد في شاشته لا لنموذج طويل يفتح اللوحة فورًا بلا طلب، ومفتاح «التالي» ينقل بترتيب قراءة منطقي يوافق اتجاه اللغة، وآخر حقل يرسل، ولمس خارج الحقول يغلق اللوحة دون فقدان إدخال، وعودة من شاشة أخرى تحفظ مسودة النموذج إن كان طويلًا. وعند إرسال فاشل ينتقل التركيز لأول حقل خاطئ مع إعلان خطئه، فلا يبحث مستخدم قارئ الشاشة عن المشكلة في شاشة كاملة. الجدول التالي يلخص قرارات الحقل بحسب نوع بياناته، وهو قائمة مراجعة عملية قبل بناء أي نموذج جديد في مشروعك أو مشروع الوحدة.",
          ],
          en: [
            "Imagine a form shouting 'invalid email' at the first typed character, keeping the error after fixing until a new submit, with a disabled submit button unexplained. Every decision is the opposite of respect. The respectful form is silent during first typing, clear on blur or submit, instantly vanishing on fix, with messages as specific fix instructions placed under the field. Masked-format fields—grouped phone, date, amount—format display without corrupting the stored raw value, tolerating deletion and paste without absurd cursor jumps; always test paste, a real entry path from password managers and messages. Client validation is user experience only; the server re-validates completely because the client is an untrusted environment, and 'validate twice: for experience here, for security there' has no exception.",
            "Focus management is a chain of small decisions making the feeling of professionalism: autoFocus for the sole search field on its screen, not a long form opening the keyboard uninvited; the next key traversing in logical reading order matching language direction; the last field submitting; tapping outside fields dismissing the keyboard without losing input; and returning from another screen preserving a long form's draft. On failed submit, focus moves to the first wrong field announcing its error, so screen-reader users do not hunt the problem across a whole screen. The table summarizes field decisions by data kind, a practical review checklist before building any new form in your project or the unit project.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useRef, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

type FieldSpec = {
  key: "name" | "phone" | "code";
  label: string;
  keyboardType: "default" | "phone-pad" | "number-pad";
  autoComplete: "name" | "tel" | "one-time-code";
  returnKeyType: "next" | "done";
};

const FIELDS: FieldSpec[] = [
  { key: "name", label: "Full name", keyboardType: "default", autoComplete: "name", returnKeyType: "next" },
  { key: "phone", label: "Phone", keyboardType: "phone-pad", autoComplete: "tel", returnKeyType: "next" },
  { key: "code", label: "Verification code", keyboardType: "number-pad", autoComplete: "one-time-code", returnKeyType: "done" },
];

export function FocusChainForm({ onDone }: { onDone: () => void }) {
  const [values, setValues] = useState({ name: "", phone: "", code: "" });
  const refs = useRef<Array<TextInput | null>>([]);

  return (
    <View style={styles.form}>
      {FIELDS.map((field, index) => (
        <View key={field.key} style={styles.group}>
          <Text style={styles.label}>{field.label}</Text>
          <TextInput
            ref={(node) => {
              refs.current[index] = node;
            }}
            value={values[field.key]}
            onChangeText={(text) =>
              setValues((prev) => ({ ...prev, [field.key]: text }))
            }
            keyboardType={field.keyboardType}
            autoComplete={field.autoComplete}
            textContentType={field.autoComplete === "one-time-code" ? "oneTimeCode" : undefined}
            returnKeyType={field.returnKeyType}
            blurOnSubmit={field.returnKeyType === "done"}
            onSubmitEditing={() => {
              if (index < FIELDS.length - 1) refs.current[index + 1]?.focus();
              else onDone();
            }}
            accessibilityLabel={field.label}
            style={styles.input}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { padding: 20, gap: 16 },
  group: { gap: 8 },
  label: { fontSize: 15, fontWeight: "700", color: "#14213d" },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingStart: 14,
    paddingEnd: 14,
    fontSize: 16,
    color: "#14213d",
    backgroundColor: "#ffffff",
  },
});`,
          explanation: {
            ar: "سلسلة تركيز بمواصفات حقل معلنة: لوحة وإكمال ومفتاح إرجاع لكل نوع، وانتقال «التالي» بالمراجع وإرسال أخير، ورمز تحقق يقترحه النظام من الرسائل.",
            en: "A focus chain with declared field specs: keyboard, autocomplete and return key per kind, next traversal via refs with final submit, and a verification code the system suggests from messages.",
          },
          expectedOutput:
            "Next key walks name to phone to code; the code field offers the SMS code and done submits.",
        },
        table: {
          title: {
            ar: "جدول قرار: خصائص الحقل بحسب نوع البيانات",
            en: "Decision table: field props by data kind",
          },
          headers: {
            ar: ["نوع البيانات", "اللوحة", "خصائص حاسمة", "تحذير"],
            en: ["Data kind", "Keyboard", "Decisive props", "Warning"],
          },
          rows: [
            {
              cellsAr: [
                "بريد إلكتروني",
                "`email-address`",
                "`autoCapitalize: none` وإكمال `email`",
                "رسملة تلقائية تفسد القيمة صامتًا",
              ],
              cellsEn: [
                "Email",
                "email-address",
                "autoCapitalize none, email autocomplete",
                "Auto-capitalization silently corrupts value",
              ],
            },
            {
              cellsAr: [
                "كلمة مرور جديدة",
                "افتراضية آمنة الإدخال",
                "`secureTextEntry` وإكمال `new-password`",
                "لا تسجيل ولا تخزين نصي أبدًا",
              ],
              cellsEn: [
                "New password",
                "Default with secure entry",
                "secureTextEntry, new-password autocomplete",
                "Never log or store plaintext",
              ],
            },
            {
              cellsAr: [
                "هاتف",
                "`phone-pad`",
                "إكمال `tel` وتنسيق عرض بلا إفساد خام",
                "اختبر اللصق والحذف عند الأقنعة",
              ],
              cellsEn: [
                "Phone",
                "phone-pad",
                "tel autocomplete, display formatting keeping raw value",
                "Test paste and deletion with masks",
              ],
            },
            {
              cellsAr: [
                "رمز تحقق",
                "`number-pad`",
                "إكمال `one-time-code` واقتراح النظام",
                "لا تصحيح تلقائي ولا رسملة للأكواد",
              ],
              cellsEn: [
                "Verification code",
                "number-pad",
                "one-time-code autocomplete, system suggestion",
                "No autocorrect or capitalization for codes",
              ],
            },
            {
              cellsAr: [
                "مبلغ مالي",
                "`decimal-pad`",
                "تحليل رقمي آمن وفواصل عرض واضحة",
                "لا تخزن مبلغًا بفاصلة عائمة خامًا",
              ],
              cellsEn: [
                "Money amount",
                "decimal-pad",
                "Safe numeric parsing, clear display separators",
                "Never store money as raw floating point",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحقق العميل تجربة لا أمن",
            en: "Warning: client validation is experience, not security",
          },
          body: {
            ar: "كل قاعدة تحقق في التطبيق يستطيع مهاجم تجاوزها بطلب مباشر لخادمك. تحقق العميل لرسائل فورية محترمة، والخادم يعيد كل قاعدة ويفرضها، خاصة الأسعار والصلاحيات وحدود البيانات.",
            en: "Every validation rule in the app can be bypassed by a direct request to your server. Client validation is for instant respectful messages; the server repeats and enforces every rule, especially prices, permissions and data limits.",
          },
        },
      },
      {
        title: {
          ar: "بحث وإدخال متعدد الأسطر وحالات خاصة تستحق قرارًا",
          en: "Search, multiline input and special cases deserving a decision",
        },
        paragraphs: {
          ar: [
            "حقل البحث نمط خاص: تركيز تلقائي عند فتح شاشة بحث مخصصة، ومفتاح إرجاع «بحث» (`returnKeyType: search`)، وزر مسح يظهر عند وجود نص، ونتائج حية بتأخير قصير (`Debounce`) حتى لا يطلق كل حرف طلب شبكة، وحالة فراغ نتائج مصممة تقترح بدائل بدل شاشة ميتة. والإدخال متعدد الأسطر (`multiline`) لملاحظات أو وصف يحتاج ارتفاعًا أدنى وحدًا أقصى يتمدد بينهما، ومحاذاة علوية للنص، وعدّاد أحرف حين يوجد حد حقيقي يفرضه الخادم لا حد متخيل. وفي الاتجاهين، نص عربي داخل حقل إنجليزي الواجهة أو العكس يجب أن يتبع اتجاه محتواه في المحاذاة، وخصائص منطقية في الحشوة تحفظ ذلك دون فروع.",
            "حالات خاصة أخرى تظهر في المنتجات الحقيقية: إدخال رمز `PIN` بخانات منفصلة تنتقل تلقائيًا وتتحمل اللصق الكامل، وحقول تاريخ ووقت بمنتقيات أصلية (`DateTimePicker`) بدل كتابة حرة تخطئ صيغها، واختيار من قائمة بمنتقي أصلي أو شاشة اختيار بدل حقل نصي حر لقيم معدودة. القاعدة الجامعة: **لا تطلب كتابة ما يستطيع النظام اختياره أو اقتراحه أو التحقق منه بنيويًا**؛ كل حرف حر تطلبه احتكاك وخطأ محتمل. راجع كل حقل في نموذجك بسؤال: هل توجد أداة أصلية أو إكمال دلالي أو منتقٍ يلغي هذا الاحتكاك؟ إن وجد، فاستخدامه هو التصميم، والحقل النصي الحر هو الملاذ الأخير لا الافتراضي.",
          ],
          en: [
            "The search field is a special pattern: autoFocus when opening a dedicated search screen, a search return key (returnKeyType: search), a clear button appearing when text exists, live results with short debounce so every character does not fire a network request, and a designed no-results state suggesting alternatives instead of a dead screen. Multiline input for notes or description needs a minimum height and maximum it grows between, top text alignment, and a character counter when a real server-enforced limit exists, not an imagined one. In both directions, Arabic text inside an English-interface field or vice versa should follow its content direction in alignment, with logical padding properties preserving that without branches.",
            "Other special cases appear in real products: PIN entry with separate boxes auto-advancing and tolerating full paste, date and time fields with native pickers (DateTimePicker) instead of free typing with mistaken formats, and choosing from a list via native picker or selection screen instead of a free text field for enumerated values. The unifying rule: **never ask users to type what the system can choose, suggest or structurally validate**; every free character requested is friction and potential error. Review each form field asking: is there a native tool, semantic autocomplete or picker eliminating this friction? If yes, using it is the design, and the free text field is the last resort, not the default.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
  onSearch: (query: string) => void;
  resultCount: number;
};

export function LessonSearch({ onSearch, resultCount }: Props) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => onSearch(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          autoFocus
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          accessibilityLabel="Search lessons"
          placeholder="Search lessons"
          style={styles.input}
        />
        {query.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            hitSlop={10}
            onPress={() => setQuery("")}
            style={styles.clear}
          >
            <Text style={styles.clearText}>×</Text>
          </Pressable>
        ) : null}
      </View>
      {query.trim().length > 0 && resultCount === 0 ? (
        <Text style={styles.empty}>
          No lessons match your search. Try a shorter word.
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 16, gap: 10 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 14,
    paddingStart: 14,
    paddingEnd: 8,
    backgroundColor: "#ffffff",
  },
  input: { flex: 1, minHeight: 52, fontSize: 16, color: "#14213d" },
  clear: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#f1f5f9",
  },
  clearText: { fontSize: 20, color: "#475569" },
  empty: { fontSize: 15, color: "#64748b" },
});`,
          explanation: {
            ar: "بحث بتركيز تلقائي ومفتاح بحث وزر مسح ونتائج مؤجلة `300` مللي ثانية حتى لا يطلق كل حرف طلبًا، وحالة فراغ تقترح إصلاحًا.",
            en: "Search with auto-focus, search key, clear button and results debounced 300ms so every character does not fire a request, plus an empty state suggesting a fix.",
          },
          expectedOutput:
            "Typing searches after a short pause, clear button resets instantly, and no-match shows a helpful suggestion.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر النموذج بلوحة مفتوحة على أصغر شاشة",
            en: "Tip: test the form keyboard-open on the smallest screen",
          },
          body: {
            ar: "أصغر شاشة تدعمها مع أطول نموذج ولوحة مفتوحة هي لحظة الحقيقة: كل حقل وزر يجب أن يكون قابلًا للوصول بالتمرير أو ظاهرًا فوق اللوحة. ما ينجح هناك ينجح في كل مكان، والعكس غير صحيح.",
            en: "The smallest supported screen with the longest form and keyboard open is the moment of truth: every field and button must be reachable by scrolling or visible above the keyboard. What passes there passes everywhere; the converse is false.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "لوحة مفاتيح تحجب حقلًا أو زر إرسال",
          en: "Keyboard obscuring a field or submit button",
        },
        body: {
          ar: "نموذج جميل واللوحة مغلقة قد يصبح غير قابل للإكمال عند فتحها على شاشة صغيرة. تجنّب لوحة بسلوك منصاتي وتمرير بحشوة كافية واختبار أصغر شاشة هي الضمان، لا الانطباع على محاكٍ كبير.",
          en: "A beautiful form with keyboard closed may become uncompletable when it opens on a small screen. Platform-behavior keyboard avoidance, scrolling with sufficient padding and smallest-screen testing are the guarantee, not impression on a large simulator.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أخطاء تحقق تصرخ أثناء الكتابة الأولى",
          en: "Validation errors shouting during first typing",
        },
        body: {
          ar: "خطأ عند أول حرف يعاقب مستخدمًا لم يكمل إدخاله، وخطأ يبقى بعد الإصلاح يفقد الثقة. اعرض بعد اللمس والترك أو الإرسال، وأعد التحقق أثناء الإصلاح حتى يختفي فور الصحة.",
          en: "An error at the first character punishes a user who has not finished entering, and an error persisting after fixing destroys trust. Show after touch-and-blur or submit, and re-validate during fixing until it vanishes on correctness.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "كلمة مرور في سجل أو تخزين نصي أو خطأ معروض",
          en: "Password in a log, plaintext storage or displayed error",
        },
        body: {
          ar: "قيمة كلمة المرور لا تُسجّل تنقيحيًا ولا تُحفظ على الجهاز ولا تُعاد في رسالة خطأ. أرسلها عبر اتصال مشفر لخادم يتحقق ويخزن بصمة آمنة، واحفظ على الجهاز رمز جلسة في تخزين آمن فقط.",
          en: "The password value is never debug-logged, stored on device, or echoed in an error message. Send it over an encrypted connection to a server verifying and storing a secure hash, keeping only a session token in secure storage on device.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نموذج دخول كامل الاحترام والأمن",
          en: "Exercise 1: a sign-in form complete in respect and security",
        },
        prompt: {
          ar: "ابنِ نموذج تسجيل دخول ببريد وكلمة مرور وزر إظهار وأخطاء محترمة التوقيت وتجنّب لوحة وإرسال من لوحة المفاتيح، مع حالة إرسال غير متزامنة تمنع التكرار.",
          en: "Build a sign-in form with email, password, reveal button, respectfully timed errors, keyboard avoidance and keyboard submission, with an async submitting state preventing duplication.",
        },
        requirements: {
          ar: [
            "خصائص لوحة وإكمال دلالي صحيحة لكل حقل، وكلمة مرور آمنة الإدخال لا تُسجّل أبدًا.",
            "أخطاء بعد اللمس أو الإرسال تختفي أثناء الإصلاح، وتركيز أول خطأ عند إرسال فاشل.",
            "حالة إرسال بمؤشر ومنع ضغط مزدوج ورسالة نتيجة صادقة من الخادم.",
          ],
          en: [
            "Correct keyboard and semantic autocomplete props per field; secure-entry password never logged.",
            "Errors after touch or submit vanishing during fixing, with first-error focus on failed submit.",
            "Submitting state with indicator, double-press prevention and an honest server outcome message.",
          ],
        },
        hint: {
          ar: "ابدأ من قالب قسم التسجيل وبدّل الدلالات: إكمال كلمة مرور حالية لا جديدة، ورسالة فشل دخول عامة لا تكشف أي الحقلين أخطأ حتى لا تساعد تخمين الحسابات.",
          en: "Start from the registration template and swap semantics: current-password autocomplete not new, and a generic sign-in failure message not revealing which field was wrong, so account guessing is not helped.",
        },
        solution: {
          language: "tsx",
          code: `import { useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Props = {
  onSignIn: (email: string, password: string) => Promise<boolean>;
};

export function SignInForm({ onSignIn }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const passwordRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);

  async function submit() {
    if (busy) return;
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.trim()) || password.length === 0) {
      setError("Enter your email and password to continue.");
      emailRef.current?.focus();
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const ok = await onSignIn(email.trim(), password);
      if (!ok) setError("Email or password is incorrect. Try again.");
    } catch {
      setError("Could not reach the server. Check your connection.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.form}>
        <TextInput
          ref={emailRef}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
          accessibilityLabel="Email"
          placeholder="name@example.com"
          style={styles.input}
        />
        <View style={styles.row}>
          <TextInput
            ref={passwordRef}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!show}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="current-password"
            textContentType="password"
            returnKeyType="done"
            onSubmitEditing={() => void submit()}
            accessibilityLabel="Password"
            placeholder="Password"
            style={[styles.input, styles.password]}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={show ? "Hide password" : "Show password"}
            onPress={() => setShow((value) => !value)}
            style={styles.reveal}
          >
            <Text style={styles.revealText}>{show ? "Hide" : "Show"}</Text>
          </Pressable>
        </View>
        {error != null ? (
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {error}
          </Text>
        ) : null}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sign in"
          accessibilityState={{ disabled: busy }}
          disabled={busy}
          onPress={() => void submit()}
          style={[styles.submit, busy && styles.busy]}
        >
          {busy ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.submitText}>Sign in</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  form: { padding: 20, gap: 12 },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingStart: 14,
    paddingEnd: 14,
    fontSize: 16,
    color: "#14213d",
    backgroundColor: "#ffffff",
  },
  row: { flexDirection: "row", gap: 10, alignItems: "center" },
  password: { flex: 1 },
  reveal: {
    minHeight: 48,
    paddingStart: 14,
    paddingEnd: 14,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#e8eefc",
  },
  revealText: { fontSize: 15, fontWeight: "600", color: "#1d4ed8" },
  error: { fontSize: 14, color: "#b91c1c" },
  submit: {
    minHeight: 54,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#2563eb",
  },
  busy: { opacity: 0.7 },
  submitText: { color: "#ffffff", fontSize: 16, fontWeight: "700" },
});`,
          explanation: {
            ar: "دخول آمن محترم: إكمال دلالي حالي، وفشل عام لا يكشف الحقل المخطئ، ومنع إرسال مزدوج، ولوحة لا تحجب شيئًا.",
            en: "Secure respectful sign-in: current-password semantic autocomplete, generic failure revealing no wrong field, double-submit prevention, and a keyboard obscuring nothing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تدقيق نموذج قائم وإصلاح احتكاكاته",
          en: "Exercise 2: auditing an existing form and fixing its frictions",
        },
        prompt: {
          ar: "نموذج فيه بريد يُرسمل تلقائيًا، وهاتف بلوحة حروف، وخطأ يظهر عند أول حرف، وزر إرسال يختفي خلف اللوحة. اكتب الإصلاحات الأربعة بخصائصها الدقيقة وبرّر كلًا بجملة.",
          en: "A form has an auto-capitalizing email, a phone field with letter keyboard, an error appearing at the first character, and a submit button hiding behind the keyboard. Write the four fixes with precise props, justifying each in a sentence.",
        },
        requirements: {
          ar: [
            "البريد: رسملة وتصحيح معطّلان ولوحة بريد وإكمال دلالي.",
            "الهاتف: لوحة هاتف وإكمال `tel`، والخطأ: توقيت لمس وترك لا كتابة أولى.",
            "الإرسال: تجنّب لوحة بسلوك منصاتي يبقي الزر مرئيًا أو قابلًا للوصول بالتمرير.",
          ],
          en: [
            "Email: capitalization and correction disabled, email keyboard and semantic autocomplete.",
            "Phone: phone keyboard and tel autocomplete; error: touch-and-blur timing, not first typing.",
            "Submit: platform-behavior keyboard avoidance keeping the button visible or scroll-reachable.",
          ],
        },
        hint: {
          ar: "كل احتكاك هنا خاصية واحدة خاطئة أو غائبة؛ لا إعادة تصميم بل تدقيق خصائص حقل حقلًا بجدول قرار الدرس.",
          en: "Each friction here is one wrong or missing prop; no redesign, just a field-by-field prop audit using the lesson's decision table.",
        },
        solution: {
          language: "tsx",
          code: `import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";

export function AuditedForm() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const emailError =
    emailTouched && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.trim())
      ? "Enter an email like name@example.com"
      : null;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <TextInput
          value={email}
          onChangeText={setEmail}
          onBlur={() => setEmailTouched(true)}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          accessibilityLabel="Email"
          placeholder="name@example.com"
          style={styles.input}
        />
        {emailError != null ? <Text style={styles.error}>{emailError}</Text> : null}
        <TextInput
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          autoComplete="tel"
          textContentType="telephoneNumber"
          accessibilityLabel="Phone"
          placeholder="Phone number"
          style={styles.input}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Save"
          style={styles.submit}
        >
          <Text style={styles.submitText}>Save</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 20, gap: 12, paddingBottom: 40 },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingStart: 14,
    paddingEnd: 14,
    fontSize: 16,
    color: "#14213d",
    backgroundColor: "#ffffff",
  },
  error: { fontSize: 14, color: "#b91c1c" },
  submit: {
    minHeight: 54,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#2563eb",
  },
  submitText: { color: "#ffffff", fontSize: 16, fontWeight: "700" },
});`,
          explanation: {
            ar: "أربعة إصلاحات خصائص دقيقة: بريد لا يُرسمل، وهاتف بلوحته، وخطأ بعد الترك، وزر يبقى فوق اللوحة؛ احتكاكات أزيلت دون إعادة تصميم.",
            en: "Four precise prop fixes: email never capitalizes, phone gets its keyboard, error waits for blur, and the button stays above the keyboard; frictions removed without redesign.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحقل المضبوط مصدر حقيقة واحد للتحقق والإرسال، وكلفته رسم تُدار بالتذكير لا بهجر الضبط.",
      "كل حقل بلوحته ورسملته وإكماله الدلالي؛ بريد يُرسمل وهاتف بحروف احتكاكات صغيرة قاتلة للثقة.",
      "كلمة المرور آمنة الإدخال بإظهار واعٍ، ولا تُسجّل ولا تُحفظ نصيًا ولا تُعاد في خطأ أبدًا.",
      "لوحة المفاتيح تُتجنّب بسلوك منصاتي وتُختبر على أصغر شاشة؛ حقل أو زر محجوب نموذج مكسور.",
      "تحقق محترم: صامت أثناء الكتابة الأولى، واضح عند الترك، فوري الاختفاء عند الإصلاح، ومعلن لقارئ الشاشة.",
    ],
    takeawaysEn: [
      "A controlled field is one source of truth for validation and submission; its render cost is managed by memoization, not abandoning control.",
      "Every field with its keyboard, capitalization and semantic autocomplete; capitalizing email and letter-keyboard phone are small trust-killing frictions.",
      "Passwords use secure entry with conscious reveal, never logged, stored plaintext or echoed in errors.",
      "The keyboard is avoided with platform behavior and tested on the smallest screen; an obscured field or button is a broken form.",
      "Respectful validation: silent during first typing, clear on blur, instantly vanishing on fix, announced to screen readers.",
    ],
    glossary: [
      {
        term: "Controlled Input",
        definition: {
          ar: "إدخال مضبوط: قيمة الحقل من حالتك وتغيّره حدث يحدّثها، فالحالة مصدر الحقيقة الوحيد للتحقق والإرسال.",
          en: "Controlled input: field value from your state and change as an event updating it, so state is the single truth for validation and submission.",
        },
      },
      {
        term: "secureTextEntry",
        definition: {
          ar: "إدخال آمن النص: خاصية تخفي حروف كلمة المرور أثناء الكتابة، مع إظهار مؤقت بطلب صريح من المستخدم فقط.",
          en: "secureTextEntry: a prop hiding password characters while typing, with temporary reveal only at explicit user request.",
        },
      },
      {
        term: "KeyboardAvoidingView",
        definition: {
          ar: "حاوية تجنّب لوحة: تضبط حشوة أو ارتفاع محتواها عند ظهور اللوحة حتى لا تُحجب الحقول والأزرار خلفها.",
          en: "KeyboardAvoidingView: a container adjusting content padding or height when the keyboard appears so fields and buttons are never obscured.",
        },
      },
      {
        term: "Touched State",
        definition: {
          ar: "حالة اللمس: تتبّع أن المستخدم زار الحقل وتركه، فتُعرض أخطاؤه بعدها لا أثناء كتابته الأولى.",
          en: "Touched state: tracking that the user visited and left a field, so its errors show after that, not during first typing.",
        },
      },
      {
        term: "Focus Management",
        definition: {
          ar: "إدارة التركيز: نقل مؤشر الإدخال بوعي بين الحقول بـ«التالي» ولأول خطأ عند إرسال فاشل وإغلاق اللوحة عند الحاجة.",
          en: "Focus management: consciously moving the input cursor between fields via next, to the first error on failed submit, and dismissing the keyboard when needed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-forms-keyboard-input-demo.js
// Simulates respectful validation timing and focus traversal.

function validate(values) {
  const errors = {};
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(values.email.trim()))
    errors.email = "Enter an email like name@example.com";
  if (values.password.length < 8)
    errors.password = "Use at least 8 characters";
  if (!/^[+0-9\\s-]{7,}$/.test(values.phone.trim()))
    errors.phone = "Enter a valid phone number";
  return errors;
}

function visibleErrors(values, touched, submitted) {
  const errors = validate(values);
  const visible = {};
  for (const field of Object.keys(errors)) {
    if (touched[field] || submitted) visible[field] = errors[field];
  }
  return visible;
}

const typing = { email: "m", password: "", phone: "" };
console.log("While first typing (nothing touched):",
  JSON.stringify(visibleErrors(typing, {}, false)));

const blurred = { email: "mona@", password: "short", phone: "12" };
console.log("After blurring email only:",
  JSON.stringify(visibleErrors(blurred, { email: true }, false)));

console.log("On submit attempt (all errors, focus first):",
  JSON.stringify(visibleErrors(blurred, {}, true)));

const fixed = { email: "mona@example.com", password: "long-enough", phone: "+20 100 000 0000" };
console.log("After fixing everything:",
  JSON.stringify(visibleErrors(fixed, { email: true, password: true, phone: true }, true)));

const focusOrder = ["email", "password", "phone", "submit"];
console.log("Focus chain via next key:", focusOrder.join(" -> "));
console.log("Keyboard avoidance keeps submit visible above the keyboard.");`,
    quiz: [
      {
        questionAr:
          "مستخدم يكتب بريده فيظهر خطأ «غير صالح» من أول حرف ويبقى بعد إصلاحه. ما نموذج التوقيت الصحيح؟",
        questionEn:
          "A user types their email and an 'invalid' error shows from the first character, persisting after fixing. What is the correct timing model?",
        optionsAr: [
          "إظهار الخطأ أسرع حتى ينتبه المستخدم مبكرًا",
          "إخفاء الأخطاء كلها حتى نجاح الإرسال",
          "صمت أثناء الكتابة الأولى، وعرض بعد ترك الحقل أو محاولة إرسال، وإعادة تحقق أثناء الإصلاح حتى يختفي فور الصحة",
          "عرض الخطأ عند كل حرف لكن بلون أفتح",
        ],
        optionsEn: [
          "Show the error faster so the user notices early",
          "Hide all errors until submission succeeds",
          "Silence during first typing, show after blur or submit attempt, and re-validate during fixing until it vanishes on correctness",
          "Show the error at every character but in a lighter color",
        ],
        answer: 2,
        explanationAr:
          "التحقق المحترم يساعد لا يراقب: لا صراخ قبل اكتمال الإدخال، ووضوح عند الترك أو الإرسال، واختفاء فوري عند الإصلاح حتى تُبنى الثقة.",
        explanationEn:
          "Respectful validation helps, not surveils: no shouting before entry completes, clarity on blur or submit, and instant vanishing on fix to build trust.",
      },
      {
        questionAr:
          "زر إرسال نموذج طويل يختفي خلف لوحة المفاتيح على هاتف صغير. ما الإصلاح البنيوي؟",
        questionEn:
          "A long form's submit button hides behind the keyboard on a small phone. What is the structural fix?",
        optionsAr: [
          "تصغير كل الحقول حتى يتسع النموذج فوق اللوحة",
          "حاوية تجنّب لوحة بسلوك منصاتي مع تمرير بحشوة سفلية كافية، واختبار أصغر شاشة بلوحة مفتوحة",
          "إلزام المستخدم بإغلاق اللوحة قبل الإرسال دائمًا",
          "نقل زر الإرسال لأعلى النموذج بعيدًا عن اللوحة",
        ],
        optionsEn: [
          "Shrink all fields until the form fits above the keyboard",
          "A keyboard-avoiding container with platform behavior plus scrolling with sufficient bottom padding, tested on the smallest screen keyboard-open",
          "Force users to always close the keyboard before submitting",
          "Move the submit button to the form top away from the keyboard",
        ],
        answer: 1,
        explanationAr:
          "اللوحة ضيف متوقع يجب أن يتكيف التخطيط معه لا أن يهرب منه المستخدم. التجنّب المنصاتي والتمرير المضبوط يجعلان كل حقل وزر قابلًا للوصول واللوحة مفتوحة.",
        explanationEn:
          "The keyboard is an expected guest the layout must adapt to, not one users flee. Platform avoidance and disciplined scrolling make every field and button reachable keyboard-open.",
      },
      {
        questionAr:
          "حقل بريد يُرسمل حرفه الأول تلقائيًا وحقل هاتف يعرض لوحة حروف. ما التدقيق الصحيح؟",
        questionEn:
          "An email field auto-capitalizes its first letter and a phone field shows a letter keyboard. What is the correct audit?",
        optionsAr: [
          "ترك الأمر؛ النظام يعرف الأفضل دائمًا",
          "تحويل الحقلين لنص حر عام بلا خصائص",
          "إضافة تعليمات للمستخدم بتصحيح الرسملة واصطياد الأرقام",
          "خصائص ملائمة لكل نوع: بريد بلوحة بريد ورسملة وتصحيح معطّلين وإكمال دلالي، وهاتف بلوحة هاتف وإكمال tel",
        ],
        optionsEn: [
          "Leave it; the system always knows best",
          "Convert both fields to generic free text without props",
          "Add instructions telling users to fix capitalization and hunt digits",
          "Fitting props per kind: email with email keyboard, capitalization/correction disabled and semantic autocomplete; phone with phone keyboard and tel autocomplete",
        ],
        answer: 3,
        explanationAr:
          "كل حقل يستحق لوحته وخصائصه الدلالية؛ الاحتكاكات الصغيرة المتكررة عند لحظة التسجيل تكلّف مستخدمين. تعليم المستخدم تجاوز عيبك ليس تصميمًا.",
        explanationEn:
          "Every field deserves its keyboard and semantic props; small repeated frictions at registration cost users. Teaching users to work around your flaw is not design.",
      },
      {
        questionAr:
          "زميل يسجّل قيمة كلمة المرور في سجل تنقيح «لتشخيص مشكلة دخول». ما الحكم والبديل؟",
        questionEn:
          "A teammate logs the password value in a debug log 'to diagnose a sign-in problem'. What is the judgment and alternative?",
        optionsAr: [
          "محظور مطلقًا؛ كلمة المرور لا تُسجّل ولا تُحفظ نصيًا ولا تُعاد في خطأ، ويُشخّص الدخول بحالات ورموز خطأ خادمية لا بالقيمة نفسها",
          "مقبول في بيئة التطوير فقط ما دام السجل محليًا",
          "مقبول إن أُخفي نصف الحروف في السجل",
          "مقبول مؤقتًا حتى تُحل المشكلة ثم يُحذف السجل",
        ],
        optionsEn: [
          "Absolutely forbidden; passwords are never logged, stored plaintext or echoed in errors, and sign-in is diagnosed via states and server error codes, not the value itself",
          "Acceptable in development only while the log stays local",
          "Acceptable if half the characters are masked in the log",
          "Acceptable temporarily until the problem is solved, then delete the log",
        ],
        answer: 0,
        explanationAr:
          "السجلات تتسرب وتُنسخ وتُشارك، وكلمة المرور أمانة لا تلمسها إلا لحظة الإرسال المشفر. التشخيص يكون برموز حالة وخطأ لا بأسرار المستخدمين.",
        explanationEn:
          "Logs leak, get copied and shared, and passwords are a trust touched only at encrypted submission. Diagnosis uses status and error codes, not user secrets.",
      },
    ],
  },
  {
    slug: "react-native-navigation-unit-1-project",
    titleAr:
      "التنقل (`React Navigation`): مكدس وتبويبات ومعاملات مكتوبة وروابط عميقة، ومشروع الوحدة الجامع",
    titleEn:
      "Navigation with React Navigation: stack, tabs, typed params and deep linking, plus the unit project",
    summaryAr:
      "شاشة واحدة ليست تطبيقًا؛ التنقل هو الهيكل الذي يربط شاشاتك في تجربة متماسكة بإيماءات أصلية وزر رجوع متوقع وحالة محفوظة. الدرس يبني تنقل `React Navigation` الاحترافي: مكدس (`Stack`) يدفع الشاشات ويعيدها بإيماءة رجوع أصلية، وتبويبات سفلية (`Tabs`) لأقسام التطبيق الرئيسية، وتركيبهما كما في التطبيقات الحقيقية حيث لكل تبويب مكدسه الخاص. معاملات الشاشات (`Route Params`) مكتوبة الأنواع بـ`TypeScript` صارم فلا يصل درس بلا معرّف ولا شاشة بمعامل خاطئ النوع، ورؤوس (`Headers`) مخصصة بأزرار وإجراءات، وروابط عميقة (`Deep Linking`) تفتح شاشة بعينها من إشعار أو رابط ويب بمخطط تطبيقك. ثم مشروع الوحدة الجامع: تطبيق دروس متعدد الشاشات يجمع قوائم الدرس الخامس ونماذج السادس وتنقل اليوم في منتج واحد بمعايير قبول مكتوبة قابلة للاختبار على المنصتين وباتجاهي اللغة، وهو بوابتك للوحدة الثانية بثقة مثبتة لا انطباع.",
    summaryEn:
      "One screen is not an app; navigation is the structure binding your screens into a coherent experience with native gestures, predictable back behavior and preserved state. This lesson builds professional React Navigation: a stack pushing screens and returning with native back gesture, bottom tabs for the app's main sections, and composing both as in real apps where each tab owns its stack. Route params are typed in strict TypeScript so no lesson arrives without an id and no screen receives a wrongly typed param, headers are customized with buttons and actions, and deep linking opens a specific screen from a notification or web link via your app scheme. Then the unit project: a multi-screen lessons app combining lesson five's lists, lesson six's forms and today's navigation into one product with written acceptance criteria testable on both platforms and both language directions—your gate to unit two with proven confidence, not impression.",
    duration: "135 دقيقة",
    source: "https://reactnavigation.org/docs/getting-started",
    prerequisitesAr: [
      "دروس الوحدة كلها: مكوّنات وتخطيط وقوائم ونماذج هي الشاشات التي سيربطها التنقل اليوم في تطبيق واحد.",
      "أنواع `TypeScript` واتحاداتها من دورة `TypeScript`؛ معاملات الشاشات المكتوبة تطبيق مباشر لها.",
      "مشروع `Expo` ببناء تطوير أو `Expo Go` للتجربة، ووعي أن مكتبات التنقل أصلية تحتاج تثبيتًا صحيحًا وإعادة بناء عند الحاجة.",
    ],
    prerequisitesEn: [
      "All unit lessons: components, layout, lists and forms are the screens navigation binds today into one app.",
      "TypeScript types and unions from the TypeScript course; typed route params are their direct application.",
      "An Expo project with a development build or Expo Go for experimenting, aware navigation libraries are native needing correct installation and rebuild when required.",
    ],
    objectivesAr: [
      "بناء مكدس تنقل (`Stack`) وتبويبات (`Tabs`) وتركيبهما بحيث يحتفظ كل تبويب بمكدسه وحالته.",
      "تعريف معاملات شاشات مكتوبة الأنواع تمنع التنقل الناقص أو خاطئ النوع وقت الترجمة لا وقت التشغيل.",
      "تخصيص الرؤوس (`Headers`) بعناوين ديناميكية وأزرار إجراءات دون كسر إيماءة الرجوع الأصلية.",
      "ضبط روابط عميقة (`Deep Linking`) بمخطط تطبيق تفتح شاشة محددة بمعاملاتها من خارج التطبيق.",
      "إنجاز مشروع الوحدة: تطبيق دروس متعدد الشاشات بمعايير قبول مكتوبة مختبرة على المنصتين والاتجاهين.",
    ],
    objectivesEn: [
      "Build a navigation stack and tabs, composing them so each tab keeps its own stack and state.",
      "Define typed route params preventing incomplete or wrongly typed navigation at compile time, not runtime.",
      "Customize headers with dynamic titles and action buttons without breaking the native back gesture.",
      "Configure deep linking with an app scheme opening a specific screen with its params from outside the app.",
      "Complete the unit project: a multi-screen lessons app with written acceptance criteria tested on both platforms and directions.",
    ],
    explanationAr: [
      "التنقل في الجوال ليس روابط صفحات؛ إنه **مكدس شاشات** يعيش في ذاكرة التطبيق: تدفع شاشة درس فوق قائمة الدروس، فتبقى القائمة تحتها بحالتها وموضع تمريرها، والرجوع — بزر أو إيماءة حافة أصلية — يكشفها كما تركتها. هذا النموذج العقلي يفسر قرارات كثيرة: لماذا لا تعيد الشاشة السابقة جلب بياناتها عند كل رجوع، ولماذا معاملات الشاشة يجب أن تكون صغيرة قابلة للتسلسل (معرّف درس لا كائن درس كامل بدوال)، ولماذا إرسال كائنات ضخمة عبر التنقل خطأ معماري يكسر الروابط العميقة واستعادة الحالة. ‏`React Navigation` هي المكتبة القياسية عمليًا: حاوية تنقل (`NavigationContainer`) تحمل الحالة، ومكدسات أصلية (`Native Stack`) تستخدم شاشات نظام التشغيل وإيماءاتها فتبدو طبيعية على كل منصة، وتبويبات سفلية بأيقونات وشارات. بديل `Expo Router` القائم على الملفات خيار مشروع حديث أيضًا، لكن فهم المكدس والتبويبات الصريح هنا هو الأساس الذي يقف عليه أيٌّ منهما.",
      "التبويبات والمكدسات يتركبان كما في كل تطبيق حقيقي تقريبًا: تبويبات سفلية للأقسام الرئيسية — دروس، بحث، حسابي — وداخل كل تبويب مكدسه الخاص، فتتنقل عميقًا في الدروس ثم تبدّل لبحث وتعود فتجد مكدس الدروس كما تركته. هذا الحفظ للحالة توقع مستخدم أصلي؛ كسره بإعادة إنشاء الشاشات عند كل تبديل يبدو رخيصًا ومزعجًا. قرارات تصميم حاسمة: تبويبات لثلاثة إلى خمسة أقسام رئيسية فقط، وما عداها يدخل مكدساتها؛ وشاشات دخول وتسجيل خارج التبويبات في مكدس جذري يبدّل بين «غير مسجل» و«مسجل» بحالة مصادقة واحدة، فلا يرجع مستخدم مسجل لشاشة دخول بزر الرجوع. **هيكل التنقل هو معمارية منتجك المرئية**؛ ارسمه على ورق قبل شيفرته، بشاشاته ومساراته وحالاته، فتعديل هيكل بعد بناء عشرين شاشة أغلى بكثير من رسمه أولًا.",
      "معاملات الشاشات المكتوبة هي حيث يخدمك `TypeScript` الصارم خدمة عمر: تعرّف خريطة مسارات (`Param List`) لكل مكدس — شاشة قائمة بلا معاملات، وشاشة درس بمعرّف وعنوان، وشاشة تحرير بمعرّف اختياري — فيرفض المترجم تنقلًا ناقصًا أو معاملًا خاطئ النوع أو اسم شاشة غير موجود، قبل أن يصل الخطأ لمستخدم. داخل الشاشة تقرأ المعاملات مكتوبة من `route.params` أو خطاف مخصص، وترسل أحداثًا للأعلى بدل تعديل معاملات شاشة سابقة سرًا. والقاعدة الذهبية: مرّر **معرّفات** لا كائنات كاملة؛ الشاشة تجلب بياناتها بمصدرها أو تقرأها من مخزن مشترك، فتبقى الروابط العميقة ممكنة لأن رابطًا يستطيع حمل معرّفًا ولا يستطيع حمل كائنك. من يمرر كائن درس كاملًا عبر التنقل يبني تطبيقًا لا يُربط ولا يُستعاد ولا يتحدث عند تغير البيانات تحت شاشته المفتوحة.",
      "الروابط العميقة (`Deep Linking`) تجعل شاشتك عنوانًا قابلًا للفتح من الخارج: إشعار «درس جديد» يفتح الدرس نفسه، ورابط ويب يفتح التطبيق على شاشته المقصودة، بمخطط خاص (`sanadlessons://lesson/42`) أو روابط عالمية (`Universal Links`/`App Links`) بمجالك الموثق. تضبط خريطة ربط (`Linking Configuration`) تترجم مسارات الروابط لشاشات ومعاملات مكتوبة، وتختبرها بأدوات سطر أوامر قبل الإطلاق، مع مسار احتياطي لروابط مجهولة لا تنهار بالتطبيق. ورؤوس الشاشات جزء من التجربة الأصلية: عنوان ديناميكي من المعاملات، وزر إجراء يمينًا أو نهايةً بحسب الاتجاه، ورجوع أصلي لا تعبث بإيماءته. مشروع الوحدة يجمع كل هذا: قائمة دروس افتراضية، وشاشة درس بمعرّف، ونموذج ملاحظة أو تسجيل، وتبويبات أقسام، ورابط عميق لدرس، بمعايير قبول مكتوبة تختبرها بنفسك على المنصتين وبالعربية والإنجليزية قبل أن تعلن الوحدة منجزة.",
    ],
    explanationEn: [
      "Mobile navigation is not page links; it is a **stack of screens** living in app memory: you push a lesson screen over the lesson list, the list stays beneath with its state and scroll position, and back—by button or native edge gesture—reveals it as you left it. This mental model explains many decisions: why the previous screen does not refetch data on every return, why route params must be small and serializable (a lesson id, not a whole lesson object with functions), and why sending huge objects through navigation is an architectural error breaking deep linking and state restoration. React Navigation is the practical standard library: a NavigationContainer holding state, native stacks using operating-system screens and gestures feeling natural per platform, and bottom tabs with icons and badges. The file-based Expo Router alternative is also a legitimate modern choice, but understanding explicit stacks and tabs here is the foundation either stands on.",
      "Tabs and stacks compose as in nearly every real app: bottom tabs for main sections—Lessons, Search, Account—with each tab owning its stack, so you navigate deep in Lessons, switch to Search and return finding the Lessons stack as left. This state preservation is a native user expectation; breaking it by recreating screens at every switch feels cheap and annoying. Decisive design decisions: tabs for three to five main sections only, everything else inside their stacks; and sign-in/registration screens outside tabs in a root stack switching between 'signed out' and 'signed in' by one auth state, so a signed-in user never backs into a sign-in screen. **Navigation structure is your product's visible architecture**; draw it on paper before coding, with screens, paths and states, because restructuring after building twenty screens costs far more than drawing first.",
      "Typed route params are where strict TypeScript serves you for life: you define a param list map per stack—list screen with no params, lesson screen with id and title, edit screen with optional id—so the compiler rejects incomplete navigation, wrongly typed params or nonexistent screen names before the error reaches a user. Inside the screen you read typed params from route.params or a custom hook, and send events upward instead of secretly mutating a previous screen's params. The golden rule: pass **identifiers**, not whole objects; the screen fetches its data from its source or reads a shared store, keeping deep links possible because a link can carry an id and cannot carry your object. Whoever passes a whole lesson object through navigation builds an app that cannot be linked, restored, or updated when data changes beneath its open screen.",
      "Deep linking makes your screen an address openable from outside: a 'new lesson' notification opens the lesson itself, a web link opens the app at its intended screen, via a custom scheme (sanadlessons://lesson/42) or universal/app links with your verified domain. You configure a linking map translating link paths to screens and typed params, test it with command-line tools before launch, with a fallback path for unknown links that never crashes the app. Screen headers are part of the native experience: dynamic title from params, an action button at the end side per direction, and native back whose gesture you do not tamper with. The unit project gathers all this: a virtualized lesson list, a lesson screen by id, a note or registration form, section tabs, and a deep link to a lesson, with written acceptance criteria you test yourself on both platforms, in Arabic and English, before declaring the unit done.",
    ],
    sections: [
      {
        title: {
          ar: "مكدس وتبويبات بمعاملات مكتوبة: هيكل تطبيق دروس حقيقي",
          en: "Stack and tabs with typed params: a real lessons-app structure",
        },
        paragraphs: {
          ar: [
            "المثال التالي هيكل تنقل مصغر لكنه حقيقي البنية: تبويبان رئيسيان، وداخل تبويب الدروس مكدس بقائمة وشاشة درس، ومعاملات مكتوبة تفرض معرّفًا وعنوانًا لشاشة الدرس. لاحظ أن شاشة القائمة تنتقل بمعرّف وعنوان فقط لا بكائن درس كامل، وأن عنوان الرأس يأتي من المعاملات فيظهر فورًا قبل جلب أي بيانات، وأن أنواع خصائص الشاشات مشتقة من خريطة المسارات فلا انحراف بين تعريف وتنفيذ. جرّب حذف معرّف من نداء التنقل ولاحظ رفض المترجم؛ هذه هي الحماية التي تشتريها بالأنواع، أخطاء تنقل كاملة تختفي من وقت التشغيل إلى وقت الكتابة حيث إصلاحها أرخص بمراحل.",
            "تركيب التبويبات فوق مكدسات يعني أن لكل قسم ذاكرته: عمّق في درس، بدّل لتبويب الحساب، عد، فتجد الدرس مفتوحًا كما تركته. اختبر هذا السلوك بنفسك واعتبره معيار قبول لا تفصيلًا. وأيقونات التبويبات وشاراتها (`tabBarBadge`) لعدد جديد أو تنبيه، ورؤوس كل مكدس مستقلة بعناوينها وإجراءاتها. وحين يكبر التطبيق، يبقى الهيكل نفسه ويتسع: تبويب بحث بمكدسه، وشاشات إعدادات داخل حسابي، ومكدس جذري للمصادقة يبدّل الهيكل كله بحالة الدخول. من يرسم الهيكل أولًا ويكتبه بأنواع صارمة يبني فوق أساس، ومن يضيف شاشات عشوائيًا يراكم متاهة يضيع فيها مستخدموه قبل شيفرته.",
          ],
          en: [
            "The following example is a miniature but truly structured navigation skeleton: two main tabs, inside the Lessons tab a stack with list and lesson screens, and typed params requiring an id and title for the lesson screen. Note the list screen navigates with id and title only, not a whole lesson object; the header title comes from params appearing instantly before any data fetch; and screen prop types derive from the param map so definition and implementation never drift. Try deleting the id from the navigate call and watch the compiler refuse; that is the protection types buy, whole navigation errors moving from runtime to writing time where fixing is stages cheaper.",
            "Composing tabs over stacks means each section has its memory: go deep into a lesson, switch to the Account tab, return, and find the lesson open as left. Test this behavior yourself and treat it as an acceptance criterion, not a detail. Tab icons and badges (tabBarBadge) signal new counts or alerts, and each stack's headers are independent with their titles and actions. As the app grows, the same structure expands: a Search tab with its stack, settings screens inside Account, and a root auth stack switching the whole structure by sign-in state. Whoever draws the structure first and writes it in strict types builds on a foundation; whoever adds screens randomly accumulates a maze losing users before code.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Pressable, StyleSheet, Text, View } from "react-native";

export type LessonsStackParamList = {
  LessonList: undefined;
  LessonDetails: { lessonId: string; title: string };
};

const Stack = createNativeStackNavigator<LessonsStackParamList>();
const Tabs = createBottomTabNavigator();

type ListProps = NativeStackScreenProps<LessonsStackParamList, "LessonList">;
type DetailsProps = NativeStackScreenProps<LessonsStackParamList, "LessonDetails">;

function LessonListScreen({ navigation }: ListProps) {
  return (
    <View style={styles.screen}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open mental model lesson"
        onPress={() =>
          navigation.navigate("LessonDetails", {
            lessonId: "rn-01",
            title: "Mental model",
          })
        }
        style={styles.row}
      >
        <Text style={styles.rowText}>Mental model and New Architecture</Text>
      </Pressable>
    </View>
  );
}

function LessonDetailsScreen({ route }: DetailsProps) {
  const { lessonId, title } = route.params;
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.meta}>Lesson id: {lessonId}</Text>
      <Text style={styles.body}>
        Fetch full lesson data by id here; navigation carried only the id.
      </Text>
    </View>
  );
}

function LessonsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="LessonList"
        component={LessonListScreen}
        options={{ title: "Lessons" }}
      />
      <Stack.Screen
        name="LessonDetails"
        component={LessonDetailsScreen}
        options={({ route }) => ({ title: route.params.title })}
      />
    </Stack.Navigator>
  );
}

function AccountScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Account</Text>
    </View>
  );
}

export function AppNavigation() {
  return (
    <NavigationContainer>
      <Tabs.Navigator screenOptions={{ headerShown: false }}>
        <Tabs.Screen
          name="LessonsTab"
          component={LessonsStack}
          options={{ tabBarLabel: "Lessons", tabBarBadge: 3 }}
        />
        <Tabs.Screen
          name="AccountTab"
          component={AccountScreen}
          options={{ tabBarLabel: "Account" }}
        />
      </Tabs.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20, gap: 10, backgroundColor: "#f8fafc" },
  row: {
    minHeight: 56,
    justifyContent: "center",
    paddingStart: 16,
    paddingEnd: 16,
    borderRadius: 14,
    backgroundColor: "#ffffff",
  },
  rowText: { fontSize: 16, fontWeight: "600", color: "#14213d" },
  title: { fontSize: 22, fontWeight: "700", color: "#14213d" },
  meta: { fontSize: 14, color: "#475569" },
  body: { fontSize: 16, lineHeight: 24, color: "#334155" },
});`,
          explanation: {
            ar: "تبويبات فوق مكدس دروس بمعاملات مكتوبة: تنقل بمعرّف وعنوان فقط، ورأس ديناميكي، وذاكرة مكدس لكل تبويب، وأخطاء تنقل يرفضها المترجم.",
            en: "Tabs over a lessons stack with typed params: navigation by id and title only, dynamic header, per-tab stack memory, and navigation errors the compiler refuses.",
          },
          expectedOutput:
            "Tapping a lesson pushes its details with native back gesture; switching tabs and returning preserves the open lesson.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مرّر معرّفات لا كائنات كاملة عبر التنقل",
            en: "Warning: pass identifiers, not whole objects, through navigation",
          },
          body: {
            ar: "كائن درس كامل في المعاملات يكسر الروابط العميقة واستعادة الحالة ويتجمد عند تغير البيانات تحت الشاشة. مرّر معرّفًا صغيرًا قابلًا للتسلسل، واجلب البيانات أو اقرأها من مخزن مشترك داخل الشاشة.",
            en: "A whole lesson object in params breaks deep linking and state restoration and freezes when data changes beneath the screen. Pass a small serializable id, and fetch data or read a shared store inside the screen.",
          },
        },
      },
      {
        title: {
          ar: "روابط عميقة ورؤوس مخصصة دون كسر الإيماءات الأصلية",
          en: "Deep linking and custom headers without breaking native gestures",
        },
        paragraphs: {
          ar: [
            "إعداد الربط (`Linking`) خريطة من مسارات روابط إلى شاشاتك المتداخلة: مخطط تطبيقك وبادئات مجالك، ثم كل شاشة ومسارها بمعاملاته المحللة من النص. رابط `sanadlessons://lessons/rn-01` يجب أن يفتح تبويب الدروس ثم شاشة الدرس بمعرّفه، ورابط مجهول يجب أن يسقط لشاشة آمنة أو رسالة صادقة لا انهيار. اختبر الروابط بأدوات المنصة من سطر الأوامر والمحاكي قبل أن يختبرها مستخدم من إشعار حقيقي، ووثّق مخطط الروابط بوصفه واجهة عامة: تغيير مسار منشور يكسر روابط وإشعارات قديمة، فعامله بثبات واجهات برمجية لا بتسميات داخلية حرة. وحين تنضج، الروابط العالمية بمجالك الموثق تجعل رابط الويب نفسه يفتح التطبيق إن وُجد والموقع إن لم يوجد.",
            "الرؤوس المخصصة توازن بين هوية منتجك وتوقعات المنصة: عنوان واضح، وزر إجراء واحد رئيسي في جهة النهاية المنطقية، ورجوع أصلي بإيماءته لا تستبدله بزر مرسوم يكسر إيماءة الحافة أو توقع قارئ الشاشة. خيارات الشاشة (`options`) دالة تستقبل المعاملات والتنقل فتبني عنوانًا ديناميكيًا وزرًا يتصرف بحسب الحالة، و`headerRight` و`headerLeft` فيزيائيان بالاسم لكن المكتبة تضعهما بوعي اتجاه غالبًا؛ اختبر العربية فعليًا. واحذر رأسًا مزدحمًا بأزرار صغيرة متلاصقة؛ إجراء رئيسي واحد واضح وقائمة إجراءات ثانوية عند الحاجة أرحم بمناطق اللمس وقارئ الشاشة معًا. الرأس الجيد يختفي انتباهيًا: يعرف المستخدم أين هو وكيف يرجع وما فعله الرئيسي دون تفكير.",
          ],
          en: [
            "Linking configuration is a map from link paths to your nested screens: your app scheme and domain prefixes, then each screen and its path with params parsed from text. A link sanadlessons://lessons/rn-01 should open the Lessons tab then the lesson screen by id, and an unknown link should fall to a safe screen or honest message, never a crash. Test links with platform command-line tools and simulator before a user tests them from a real notification, and document the link scheme as a public interface: changing a published path breaks old links and notifications, so treat it with API stability, not free internal naming. When mature, universal links with your verified domain make the same web link open the app if present and the site if not.",
            "Custom headers balance product identity with platform expectations: a clear title, one primary action button at the logical end side, and native back with its gesture, never replaced by a drawn button breaking edge gesture or screen-reader expectation. Screen options as a function receiving params and navigation build a dynamic title and a state-aware button, and headerRight/headerLeft are physical by name but the library usually places them direction-aware; test Arabic actually. Beware a header crowded with small adjacent buttons; one clear primary action and a secondary actions menu when needed are kinder to touch targets and screen readers alike. A good header disappears attentionally: the user knows where they are, how to go back and their main action without thinking.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import type { LinkingOptions } from "@react-navigation/native";
import { Pressable, StyleSheet, Text } from "react-native";

// Link map: sanadlessons://lessons/rn-01 opens the lesson directly.
// Unknown paths fall back safely instead of crashing.
export const linking: LinkingOptions<Record<string, object | undefined>> = {
  prefixes: ["sanadlessons://", "https://sanad.example/app"],
  config: {
    screens: {
      LessonsTab: {
        screens: {
          LessonList: "lessons",
          LessonDetails: "lessons/:lessonId",
        },
      },
      AccountTab: "account",
    },
  },
};

type HeaderActionProps = {
  completed: boolean;
  onToggle: () => void;
};

export function LessonHeaderAction({ completed, onToggle }: HeaderActionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={completed ? "Mark lesson not completed" : "Mark lesson completed"}
      accessibilityState={{ checked: completed }}
      hitSlop={10}
      onPress={onToggle}
      style={styles.action}
    >
      <Text style={styles.actionText}>{completed ? "Done ✓" : "Done"}</Text>
    </Pressable>
  );
}

// Usage inside Stack.Screen options:
// options={({ route, navigation }) => ({
//   title: route.params.title,
//   headerRight: () => (
//     <LessonHeaderAction completed={false} onToggle={() => {}} />
//   ),
// })}

const styles = StyleSheet.create({
  action: {
    minHeight: 40,
    paddingStart: 12,
    paddingEnd: 12,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#e8eefc",
  },
  actionText: { fontSize: 15, fontWeight: "700", color: "#1d4ed8" },
});`,
          explanation: {
            ar: "خريطة ربط تترجم روابط خارجية لشاشات متداخلة بمعرّفات، وزر رأس رئيسي واحد كامل الوصول دون مساس بإيماءة الرجوع الأصلية.",
            en: "A linking map translating external links to nested screens by id, and one primary header button with full accessibility, untouched native back gesture.",
          },
          expectedOutput:
            "Opening sanadlessons://lessons/rn-01 lands on that lesson; unknown links fall back safely.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: معاملات الرابط العميق مدخل غير موثوق",
            en: "Security: deep-link params are untrusted input",
          },
          body: {
            ar: "أي تطبيق أو موقع يستطيع فتح رابط بمخططك بمعاملات من اختياره؛ تحقق من صيغة المعرّف وصلاحية الوصول على الخادم، ولا تنفّذ إجراءً حساسًا كحذف أو دفع لمجرد فتح رابط دون تأكيد مستخدم داخل التطبيق.",
            en: "Any app or site can open a link with your scheme and params of its choosing; validate id format and access permission on the server, and never perform a sensitive action like deletion or payment merely from opening a link without in-app user confirmation.",
          },
        },
      },
      {
        title: {
          ar: "مشروع الوحدة: تطبيق دروس متعدد الشاشات بمعايير قبول مكتوبة",
          en: "Unit project: a multi-screen lessons app with written acceptance criteria",
        },
        paragraphs: {
          ar: [
            "مشروع الوحدة ليس تمرينًا إضافيًا بل إثبات تركيب: تطبيق دروس بتبويبات أقسام، وقائمة دروس افتراضية بهوية مستقرة وصفوف مذكّرة وحالات فراغ وتحميل، وشاشة درس تفتح بمعرّف مكتوب النوع وتعرض محتوى وتسمح بإكماله، ونموذج ملاحظة أو تسجيل بلوحات صحيحة وتحقق محترم وتجنّب لوحة، ورابط عميق يفتح درسًا بعينه. كل درس في الوحدة يظهر في المشروع ظهورًا وظيفيًا: نموذج ذهني في عروض أصلية، وسير عمل `Expo` في بنائك، ومكوّنات أساسية في شاشاتك، وتخطيط مرن منطقي الاتجاه، وقائمة افتراضية، ونموذج منضبط، وتنقل مكتوب. إن غاب درس عن المشروع فهو فجوة فهم ستظهر في الوحدة الثانية مضاعفة؛ المشروع مصمم ليكشفها الآن وهي رخيصة.",
            "معايير القبول مكتوبة قبل البناء وقابلة للاختبار بنعم أو لا: قائمة ألف درس تجريبي تتمرير بلا فراغ مقاس على أضعف جهاز متاح، وإكمال درس يحدّث صفه وحده ويبقى بعد رجوع وتبديل تبويب، ونموذج بلوحة مفتوحة على أصغر شاشة يصل لزر إرساله، وأخطاء تحقق بعد اللمس تختفي عند الإصلاح، ورابط عميق يفتح الدرس الصحيح ورابط مجهول لا ينهار، وشاشات تعمل عربيًا `RTL` وإنجليزيًا بخصائص منطقية، وقارئ شاشة يعلن كل عنصر تفاعلي بدوره ووصفه وحالته. اختبر كل معيار فعليًا وسجّل نتيجته؛ «يبدو يعمل» ليست نتيجة اختبار. من يجتاز مشروعه بهذه المعايير يدخل الوحدة الثانية — حالة وبيانات وشبكة — بأساس مثبت يستطيع البناء عليه بثقة.",
          ],
          en: [
            "The unit project is not an extra exercise but proof of composition: a lessons app with section tabs, a virtualized lesson list with stable identity, memoized rows and empty/loading states, a lesson screen opening by typed id showing content and allowing completion, a note or registration form with right keyboards, respectful validation and keyboard avoidance, and a deep link opening a specific lesson. Every unit lesson appears functionally in the project: mental model in native views, Expo workflow in your build, core components in your screens, flexible logical-direction layout, virtualized list, disciplined form, and typed navigation. If a lesson is absent from the project it is an understanding gap appearing doubled in unit two; the project is designed to reveal it now while cheap.",
            "Acceptance criteria are written before building and testable yes-or-no: a thousand-lesson test list scrolling without measured blank on the weakest available device, completing a lesson updating only its row and persisting after back and tab switch, a form keyboard-open on the smallest screen reaching its submit button, validation errors after touch vanishing on fix, a deep link opening the correct lesson and an unknown link not crashing, screens working in Arabic RTL and English with logical properties, and a screen reader announcing every interactive element with role, label and state. Test each criterion actually and record its result; 'seems to work' is not a test result. Whoever passes their project by these criteria enters unit two—state, data and network—on a proven foundation they can build on with confidence.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// Unit 1 project acceptance criteria: written before building,
// each testable yes/no on both platforms and both directions.
export const unitProjectCriteria = [
  {
    id: "list-performance",
    criterion:
      "1000 test lessons scroll without measured white blank " +
      "on the weakest available device",
  },
  {
    id: "local-update",
    criterion:
      "Completing one lesson re-renders only its row and " +
      "persists after back navigation and tab switch",
  },
  {
    id: "typed-navigation",
    criterion:
      "Navigating without lessonId fails TypeScript compilation; " +
      "params carry ids, never whole lesson objects",
  },
  {
    id: "form-keyboard",
    criterion:
      "With keyboard open on the smallest screen, every field " +
      "and the submit button are reachable",
  },
  {
    id: "validation-respect",
    criterion:
      "Errors appear after touch/blur or submit, describe the " +
      "fix, and vanish immediately when corrected",
  },
  {
    id: "deep-link",
    criterion:
      "sanadlessons://lessons/<id> opens that lesson; an " +
      "unknown link falls back safely without crashing",
  },
  {
    id: "rtl-ltr",
    criterion:
      "All screens mirror correctly in Arabic RTL and English " +
      "LTR using logical start/end properties",
  },
  {
    id: "accessibility",
    criterion:
      "Screen reader announces every interactive element with " +
      "role, label and state; touch targets are at least 48",
  },
] as const;

export type CriterionId = (typeof unitProjectCriteria)[number]["id"];`,
          explanation: {
            ar: "ثمانية معايير قبول مكتوبة قابلة للاختبار بنعم أو لا، تغطي أداء القائمة والتنقل المكتوب والنموذج والرابط العميق والاتجاهين وإمكانية الوصول.",
            en: "Eight written acceptance criteria testable yes-or-no, covering list performance, typed navigation, form, deep link, both directions and accessibility.",
          },
          expectedOutput:
            "Each criterion is tested and recorded pass/fail on iOS and Android, Arabic and English, before unit two.",
        },
        table: {
          title: {
            ar: "جدول ربط: أين يظهر كل درس في مشروع الوحدة؟",
            en: "Mapping table: where does each lesson appear in the unit project?",
          },
          headers: {
            ar: ["الدرس", "ظهوره في المشروع", "معيار إثباته"],
            en: ["Lesson", "Appearance in project", "Proof criterion"],
          },
          rows: [
            {
              cellsAr: [
                "النموذج الذهني والبنية الجديدة",
                "عروض أصلية وخيوط غير محجوبة",
                "تمرير ولمس بلا تجميد مقاس",
              ],
              cellsEn: [
                "Mental model and New Architecture",
                "Native views, unblocked threads",
                "Scrolling and touch without measured freeze",
              ],
            },
            {
              cellsAr: [
                "`Expo` مقابل العاري",
                "بناء تطوير وإعداد موثق القرار",
                "تشغيل على جهاز حقيقي بمكتبات المشروع",
              ],
              cellsEn: [
                "Expo vs bare",
                "Development build, documented decision",
                "Runs on a real device with project libraries",
              ],
            },
            {
              cellsAr: [
                "المكوّنات والتخطيط",
                "بطاقات مرنة منطقية الاتجاه وآمنة الحواف",
                "عربي وإنجليزي على عرضين مختلفين",
              ],
              cellsEn: [
                "Components and layout",
                "Flexible logical-direction safe-edged cards",
                "Arabic and English at two widths",
              ],
            },
            {
              cellsAr: [
                "القوائم الافتراضية",
                "قائمة دروس بهوية وتذكير وحالات",
                "ألف عنصر بلا فراغ وتحديث موضعي",
              ],
              cellsEn: [
                "Virtualized lists",
                "Lesson list with identity, memoization, states",
                "Thousand items, no blank, local update",
              ],
            },
            {
              cellsAr: [
                "النماذج والتنقل",
                "نموذج منضبط ومكدس وتبويبات ورابط عميق",
                "لوحة مفتوحة ومعاملات مكتوبة ورابط يعمل",
              ],
              cellsEn: [
                "Forms and navigation",
                "Disciplined form, stack, tabs, deep link",
                "Keyboard open, typed params, working link",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سجّل نتائج معايير القبول لا انطباعاتك",
            en: "Tip: record acceptance results, not impressions",
          },
          body: {
            ar: "لكل معيار سطر نتيجة: الجهاز، والمنصة، والاتجاه، وناجح أو فاشل بدليل. هذا السجل هو ما تراجعه عند عطل لاحق لتعرف ما كان يعمل فعلًا، وهو عادة احترافية تنتقل معك لكل مشروع قادم.",
            en: "For each criterion, a result line: device, platform, direction, pass or fail with evidence. This record is what you consult at a later bug to know what truly worked, a professional habit carrying to every future project.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تمرير كائنات كاملة عبر معاملات التنقل",
          en: "Passing whole objects through navigation params",
        },
        body: {
          ar: "كائن كامل يكسر الروابط العميقة واستعادة الحالة ويتجمد عند تغير البيانات. مرّر معرّفات صغيرة قابلة للتسلسل مكتوبة الأنواع، واجلب البيانات داخل الشاشة بمصدرها أو مخزن مشترك.",
          en: "A whole object breaks deep linking and state restoration and freezes when data changes. Pass small serializable typed identifiers, fetching data inside the screen from its source or a shared store.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "هيكل تنقل مرتجل بلا رسم ولا أنواع",
          en: "Improvised navigation structure without drawing or types",
        },
        body: {
          ar: "شاشات تضاف عشوائيًا بمعاملات غير مكتوبة تصنع متاهة وأخطاء تشغيل عند كل مسار جديد. ارسم الهيكل أولًا، وعرّف خرائط معاملات لكل مكدس، ودع المترجم يرفض التنقل الناقص.",
          en: "Randomly added screens with untyped params make a maze and runtime errors at every new path. Draw the structure first, define param maps per stack, and let the compiler refuse incomplete navigation.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إجراء حساس ينفذ بمجرد فتح رابط عميق",
          en: "Sensitive action executed merely by opening a deep link",
        },
        body: {
          ar: "رابط خارجي يستطيع أي طرف صياغته؛ فتحه يجب أن يعرض شاشة لا أن يحذف أو يدفع أو يغيّر صلاحية. تحقق خادميًا من الصلاحية، واطلب تأكيدًا صريحًا داخل التطبيق قبل أي إجراء حساس.",
          en: "An external link can be crafted by anyone; opening it should display a screen, not delete, pay or change permission. Verify authorization server-side and require explicit in-app confirmation before any sensitive action.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: هيكل تنقل مصادقة وتبويبات مكتوب الأنواع",
          en: "Exercise 1: typed auth-and-tabs navigation structure",
        },
        prompt: {
          ar: "صمّم هيكل تنقل لتطبيق دروس: غير المسجل يرى دخولًا وتسجيلًا، والمسجل يرى تبويبات دروس وبحث وحساب لكلٍّ مكدسه، بمعاملات مكتوبة تمنع الوصول الخاطئ.",
          en: "Design navigation structure for a lessons app: signed-out users see sign-in and registration; signed-in users see Lessons, Search and Account tabs each with its stack, with typed params preventing wrong access.",
        },
        requirements: {
          ar: [
            "مكدس جذري يبدّل بحالة مصادقة واحدة، فلا رجوع لشاشة دخول بعد التسجيل.",
            "خرائط معاملات مكتوبة لكل مكدس، ومعرّفات فقط عبر التنقل لا كائنات كاملة.",
            "رسم هيكل مكتوب قبل الشيفرة يسمي كل شاشة ومسار وحالة.",
          ],
          en: [
            "A root stack switching by one auth state, so no back to sign-in after registering.",
            "Typed param maps per stack, identifiers only through navigation, never whole objects.",
            "A written structure drawing before code naming every screen, path and state.",
          ],
        },
        hint: {
          ar: "المصادقة حالة جذرية واحدة تقرر أي هيكل يعيش، لا شاشة تدفع فوق التبويبات يستطيع الرجوع كشفها؛ فكّر بعالمين منفصلين لا بمسار واحد طويل.",
          en: "Auth is one root state deciding which structure lives, not a screen pushed over tabs that back can reveal; think two separate worlds, not one long path.",
        },
        solution: {
          language: "tsx",
          code: `import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text, View } from "react-native";

// Structure drawing:
// SignedOut stack: SignIn -> Register
// SignedIn tabs: Lessons(stack: List -> Details{id}),
//   Search(stack: Search -> Details{id}),
//   Account(stack: Profile -> Settings)
export type AuthStackParamList = {
  SignIn: undefined;
  Register: undefined;
};

export type LessonsStackParamList = {
  LessonList: undefined;
  LessonDetails: { lessonId: string; title: string };
};

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const Tabs = createBottomTabNavigator();

function Placeholder({ label }: { label: string }) {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>{label}</Text>
    </View>
  );
}

export function RootNavigation({ signedIn }: { signedIn: boolean }) {
  return (
    <NavigationContainer>
      {signedIn ? (
        <Tabs.Navigator>
          <Tabs.Screen name="LessonsTab">
            {() => <Placeholder label="Lessons stack" />}
          </Tabs.Screen>
          <Tabs.Screen name="SearchTab">
            {() => <Placeholder label="Search stack" />}
          </Tabs.Screen>
          <Tabs.Screen name="AccountTab">
            {() => <Placeholder label="Account stack" />}
          </Tabs.Screen>
        </Tabs.Navigator>
      ) : (
        <AuthStack.Navigator>
          <AuthStack.Screen name="SignIn">
            {() => <Placeholder label="Sign in form" />}
          </AuthStack.Screen>
          <AuthStack.Screen name="Register">
            {() => <Placeholder label="Register form" />}
          </AuthStack.Screen>
        </AuthStack.Navigator>
      )}
    </NavigationContainer>
  );
}`,
          explanation: {
            ar: "عالما تنقل منفصلان بحالة مصادقة جذرية، وتبويبات بمكدساتها، ومعاملات مكتوبة بمعرّفات؛ لا رجوع يكشف دخولًا بعد تسجيل.",
            en: "Two navigation worlds separated by root auth state, tabs with their stacks, and typed params by id; no back reveals sign-in after registering.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تنفيذ مشروع الوحدة وتدقيق معاييره",
          en: "Exercise 2: building the unit project and auditing its criteria",
        },
        prompt: {
          ar: "نفّذ مشروع الوحدة كاملًا — قائمة دروس وشاشة درس ونموذج وتبويبات ورابط عميق — ثم دقّق معايير القبول الثمانية وسجّل نتيجة كل معيار بدليل جهاز ومنصة واتجاه.",
          en: "Build the full unit project—lesson list, lesson screen, form, tabs and deep link—then audit the eight acceptance criteria recording each result with device, platform and direction evidence.",
        },
        requirements: {
          ar: [
            "كل درس وحدة ظاهر وظيفيًا في المشروع كما في جدول الربط، بلا استثناء صامت.",
            "اختبار فعلي على منصتين واتجاهين وأصغر شاشة وأضعف جهاز متاحين.",
            "سجل نتائج مكتوب: معيار، وجهاز، ومنصة، واتجاه، وناجح أو فاشل وإصلاح الفاشل.",
          ],
          en: [
            "Every unit lesson functionally present in the project per the mapping table, no silent exception.",
            "Actual testing on both platforms and directions, smallest screen and weakest available device.",
            "A written results record: criterion, device, platform, direction, pass or fail, and fixing failures.",
          ],
        },
        hint: {
          ar: "ابنِ بترتيب الدروس نفسه واختبر كل معيار عند اكتمال جزئه لا في نهاية المشروع دفعة واحدة؛ عطل مبكر في القائمة أرخص من عطل يكتشف تحت التنقل والنموذج معًا.",
          en: "Build in lesson order and test each criterion when its part completes, not all at project end; an early list fault is cheaper than one discovered under navigation and form together.",
        },
        solution: {
          language: "ts",
          code: `// Unit project audit record: evidence, not impressions.
// Fill one row per criterion per platform/direction tested.
export type AuditRow = {
  criterionId: string;
  device: string;
  platform: "ios" | "android";
  direction: "rtl" | "ltr";
  result: "pass" | "fail";
  evidence: string;
  fixApplied?: string;
};

export const exampleAudit: AuditRow[] = [
  {
    criterionId: "list-performance",
    device: "Budget Android (weakest available)",
    platform: "android",
    direction: "rtl",
    result: "pass",
    evidence: "1000 lessons, fast fling, no white blank rows observed",
  },
  {
    criterionId: "form-keyboard",
    device: "Smallest supported phone",
    platform: "ios",
    direction: "ltr",
    result: "fail",
    evidence: "Submit hidden behind keyboard in long form",
    fixApplied: "KeyboardAvoidingView padding + scroll bottom padding",
  },
  {
    criterionId: "deep-link",
    device: "Simulator + real device",
    platform: "android",
    direction: "rtl",
    result: "pass",
    evidence: "sanadlessons://lessons/rn-01 opened correct lesson; unknown link fell back safely",
  },
];

// Project is done only when every criterion has a passing
// row on both platforms and both directions.`,
          explanation: {
            ar: "سجل تدقيق بدليل جهاز ومنصة واتجاه لكل معيار، وفشل موثق بإصلاحه؛ المشروع منجز حين تنجح المعايير كلها على المنصتين والاتجاهين.",
            en: "An audit record with device, platform and direction evidence per criterion, and a documented failure with its fix; the project is done when all criteria pass on both platforms and directions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التنقل مكدس شاشات حي الحالة لا روابط صفحات؛ الرجوع يكشف السابق كما تُرك بإيماءة أصلية.",
      "تبويبات للأقسام الرئيسية ولكل تبويب مكدسه وذاكرته، ومصادقة جذرية تبدّل عالمين منفصلين.",
      "معاملات مكتوبة بمعرّفات صغيرة قابلة للتسلسل؛ كائنات كاملة تكسر الروابط والاستعادة والتحديث.",
      "رابط عميق مدخل غير موثوق يعرض شاشة ولا ينفذ إجراءً حساسًا، ويُختبر قبل أن يختبره مستخدم.",
      "مشروع الوحدة إثبات تركيب بمعايير قبول مكتوبة مختبرة منصتين واتجاهين، وهو بوابة الوحدة الثانية.",
    ],
    takeawaysEn: [
      "Navigation is a live-state screen stack, not page links; back reveals the previous as left, with native gesture.",
      "Tabs for main sections, each tab with its stack and memory, and root auth switching two separate worlds.",
      "Typed params with small serializable identifiers; whole objects break links, restoration and updating.",
      "A deep link is untrusted input displaying a screen, never executing a sensitive action, tested before users test it.",
      "The unit project is composition proof with written acceptance criteria tested on both platforms and directions, gating unit two.",
    ],
    glossary: [
      {
        term: "Native Stack",
        definition: {
          ar: "مكدس أصلي: تنقل دفع ورجوع يستخدم شاشات نظام التشغيل وإيماءاتها فيبدو طبيعيًا على كل منصة.",
          en: "Native stack: push/back navigation using operating-system screens and gestures, feeling natural on each platform.",
        },
      },
      {
        term: "Param List",
        definition: {
          ar: "خريطة معاملات: تعريف مكتوب الأنواع لشاشات مكدس ومعاملات كلٍّ، يرفض به المترجم تنقلًا ناقصًا أو خاطئًا.",
          en: "Param list: a typed definition of a stack's screens and each one's params, letting the compiler refuse incomplete or wrong navigation.",
        },
      },
      {
        term: "Deep Linking",
        definition: {
          ar: "ربط عميق: فتح شاشة محددة بمعاملاتها من خارج التطبيق عبر مخطط خاص أو رابط مجال موثق.",
          en: "Deep linking: opening a specific screen with its params from outside the app via a custom scheme or verified domain link.",
        },
      },
      {
        term: "NavigationContainer",
        definition: {
          ar: "حاوية التنقل: جذر يحمل حالة التنقل ويربط الروابط العميقة والاستعادة بكل المكدسات والتبويبات تحته.",
          en: "NavigationContainer: the root holding navigation state and wiring deep links and restoration to all stacks and tabs beneath it.",
        },
      },
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "معايير قبول: شروط مكتوبة قبل البناء قابلة للاختبار بنعم أو لا، تحدد متى يكون العمل منجزًا فعلًا.",
          en: "Acceptance criteria: conditions written before building, testable yes-or-no, defining when work is truly done.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// react-native-navigation-unit-1-project-demo.js
// Simulates a navigation stack reducer with tabs and deep-link parsing.

const initialState = {
  activeTab: "LessonsTab",
  stacks: {
    LessonsTab: [{ name: "LessonList", params: {} }],
    AccountTab: [{ name: "Profile", params: {} }],
  },
};

function navigate(state, action) {
  const stack = state.stacks[state.activeTab];
  switch (action.type) {
    case "PUSH":
      return {
        ...state,
        stacks: {
          ...state.stacks,
          [state.activeTab]: [...stack, { name: action.name, params: action.params || {} }],
        },
      };
    case "POP":
      if (stack.length <= 1) return state;
      return {
        ...state,
        stacks: { ...state.stacks, [state.activeTab]: stack.slice(0, -1) },
      };
    case "SWITCH_TAB":
      return { ...state, activeTab: action.tab };
    default:
      return state;
  }
}

function parseDeepLink(url) {
  const match = url.match(/^sanadlessons:\\/\\/lessons\\/([A-Za-z0-9-]+)$/);
  if (match) return { tab: "LessonsTab", screen: "LessonDetails", params: { lessonId: match[1] } };
  if (url === "sanadlessons://account") return { tab: "AccountTab", screen: "Profile", params: {} };
  return { tab: "LessonsTab", screen: "LessonList", params: {}, fallback: true };
}

let state = initialState;
state = navigate(state, { type: "PUSH", name: "LessonDetails", params: { lessonId: "rn-01" } });
console.log("After push:", JSON.stringify(state.stacks.LessonsTab.map((s) => s.name)));
state = navigate(state, { type: "SWITCH_TAB", tab: "AccountTab" });
state = navigate(state, { type: "SWITCH_TAB", tab: "LessonsTab" });
console.log("Tab switch preserves stack:", JSON.stringify(state.stacks.LessonsTab.map((s) => s.name)));
state = navigate(state, { type: "POP" });
console.log("After pop:", JSON.stringify(state.stacks.LessonsTab.map((s) => s.name)));
console.log("Deep link lesson:", JSON.stringify(parseDeepLink("sanadlessons://lessons/rn-05")));
console.log("Deep link unknown (safe fallback):", JSON.stringify(parseDeepLink("sanadlessons://admin/delete")));`,
    quiz: [
      {
        questionAr:
          "شاشة درس تستقبل كائن الدرس كاملًا عبر معاملات التنقل، فانكسر فتحها من إشعار. ما العلّة والإصلاح؟",
        questionEn:
          "A lesson screen receives the whole lesson object via navigation params, so opening it from a notification broke. What is the fault and fix?",
        optionsAr: [
          "الإشعارات لا تستطيع فتح شاشات أصلًا؛ اعرض تنبيهًا فقط",
          "مرّر معرّف الدرس الصغير القابل للتسلسل مكتوب النوع، واجلب بيانات الدرس داخل الشاشة؛ الرابط يحمل معرّفًا ولا يحمل كائنك",
          "ضغط كائن الدرس قبل تمريره عبر التنقل",
          "خزّن كائن الدرس في متغير عام يقرأه الجميع",
        ],
        optionsEn: [
          "Notifications cannot open screens at all; show an alert only",
          "Pass the small serializable typed lesson id and fetch lesson data inside the screen; a link carries an id, not your object",
          "Compress the lesson object before passing it through navigation",
          "Store the lesson object in a global variable everyone reads",
        ],
        answer: 1,
        explanationAr:
          "المعاملات الكاملة تكسر الروابط العميقة والاستعادة وتتجمد عند تغير البيانات. المعرّف هو العقد الصحيح بين الشاشات والعالم الخارجي معًا.",
        explanationEn:
          "Whole-object params break deep linking and restoration and freeze when data changes. The identifier is the correct contract between screens and the outside world alike.",
      },
      {
        questionAr:
          "مستخدم مسجل يضغط رجوعًا من التبويبات فيصل شاشة تسجيل الدخول. ما خطأ الهيكل وإصلاحه؟",
        questionEn:
          "A signed-in user presses back from the tabs and reaches the sign-in screen. What is the structure error and fix?",
        optionsAr: [
          "زر الرجوع يجب تعطيله في التبويبات كلها",
          "شاشة الدخول تحتاج تأكيد خروج عند الرجوع إليها",
          "المصادقة يجب أن تكون حالة جذرية تبدّل بين هيكل غير مسجل وهيكل مسجل منفصلين، لا شاشة مدفوعة فوق التبويبات يكشفها الرجوع",
          "إخفاء شريط التبويبات حتى لا يرجع المستخدم",
        ],
        optionsEn: [
          "The back button must be disabled across all tabs",
          "The sign-in screen needs an exit confirmation when backed into",
          "Auth must be root state switching between separate signed-out and signed-in structures, not a screen pushed over tabs that back reveals",
          "Hide the tab bar so the user cannot go back",
        ],
        answer: 2,
        explanationAr:
          "عالما مصادقة منفصلان بحالة جذرية يمنعان تسرب الرجوع بينهما بنيويًا. تعطيل الرجوع أو التأكيدات رقع على هيكل خاطئ تظهر في مسارات أخرى.",
        explanationEn:
          "Two auth worlds separated by root state structurally prevent back leaking between them. Disabling back or adding confirmations are patches on a wrong structure surfacing in other paths.",
      },
      {
        questionAr:
          "رابط عميق خارجي يطلب حذف حساب بمعرّف في الرابط. ما السلوك الآمن الصحيح؟",
        questionEn:
          "An external deep link requests account deletion with an id in the link. What is the correct safe behavior?",
        optionsAr: [
          "تنفيذ الحذف فورًا لأن الرابط وصل التطبيق",
          "تجاهل كل الروابط العميقة نهائيًا خوفًا من الخطر",
          "تنفيذ الحذف إن كان المعرّف بصيغة صحيحة",
          "فتح شاشة تأكيد داخل التطبيق فقط، مع تحقق خادمي من الصلاحية وطلب تأكيد صريح قبل أي حذف؛ الرابط مدخل غير موثوق يعرض ولا ينفذ",
        ],
        optionsEn: [
          "Execute deletion immediately because the link reached the app",
          "Ignore all deep links forever out of fear",
          "Execute deletion if the id format is valid",
          "Open an in-app confirmation screen only, with server-side authorization verification and explicit confirmation before any deletion; a link is untrusted input that displays, never executes",
        ],
        answer: 3,
        explanationAr:
          "أي طرف يستطيع صياغة رابط بمخططك؛ تنفيذه إجراءً حساسًا ثغرة جاهزة. العرض مع تأكيد وصلاحية خادمية يحفظ فائدة الروابط دون خطرها.",
        explanationEn:
          "Anyone can craft a link with your scheme; executing a sensitive action from it is a ready vulnerability. Displaying with confirmation and server authorization keeps links' benefit without their danger.",
      },
      {
        questionAr:
          "مشروع وحدة «يبدو يعمل» على محاكي مطوّره، بلا اختبار منصتين واتجاهين ولا معايير مكتوبة. ما الحكم المهني؟",
        questionEn:
          "A unit project 'seems to work' on its developer's simulator, with no two-platform/two-direction testing and no written criteria. What is the professional judgment?",
        optionsAr: [
          "غير منجز بعد؛ الإنجاز معايير قبول مكتوبة مختبرة فعليًا على المنصتين والاتجاهين وأصغر شاشة وأضعف جهاز، بنتائج مسجلة لا انطباعات",
          "منجز ما دام يعمل على جهاز واحد على الأقل",
          "منجز إن لم تظهر أخطاء ترجمة في الشيفرة",
          "يحتاج فقط اختبارًا إضافيًا على المحاكي نفسه بثقة أكبر",
        ],
        optionsEn: [
          "Not done yet; done means written acceptance criteria actually tested on both platforms and directions, smallest screen and weakest device, with recorded results not impressions",
          "Done as long as it works on at least one device",
          "Done if no compile errors appear in the code",
          "It only needs one more test on the same simulator with more confidence",
        ],
        answer: 0,
        explanationAr:
          "انطباع محاكٍ واحد يخفي فروق منصات واتجاهات وأحجام هي صلب هذه الوحدة. المعايير المكتوبة المختبرة بدليل هي تعريف الإنجاز الذي يبني عليه ما بعده.",
        explanationEn:
          "One simulator's impression hides platform, direction and size differences that are this unit's core. Written criteria tested with evidence define the done that later work builds on.",
      },
    ],
  },
];
