// بنك أسئلة Java — بيانات فقط، منفصلة عن واجهة الاختبار.
// كل سؤال بهدف تعليمي فريد، والإجابة الصحيحة فهرسها في answer قبل أي خلط في الواجهة.

export type JavaDifficulty = "easy" | "medium" | "hard";

export type JavaQuestion = {
  id: string;
  topic: string;
  difficulty: JavaDifficulty;
  question: string;
  code?: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
};

export const javaQuestions: JavaQuestion[] = [
  {
    "id": "java-01-001",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "إلى ماذا يُترجم كود Java المصدري عند تجميعه بـ javac؟",
    "options": [
      "Bytecode محايد للمنصة",
      "كود آلة خاص بنظام التشغيل مباشرة",
      "كود C++ وسيط",
      "نص HTML قابل للعرض"
    ],
    "answer": 0,
    "explanation": "يحوّل javac الكود المصدري إلى Bytecode، ثم تتولى JVM تنفيذه على المنصة الحالية."
  },
  {
    "id": "java-01-002",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "ما الدور الأساسي لـ JVM؟",
    "options": [
      "تحرير الكود المصدري وكتابته",
      "تنفيذ Bytecode وتوفير بيئة تشغيل لبرامج Java",
      "تصميم واجهات المستخدم الرسومية فقط",
      "حفظ الكود في قاعدة بيانات"
    ],
    "answer": 1,
    "explanation": "JVM هي بيئة التشغيل التي تقرأ Bytecode وتنفّذه وتدير الذاكرة أثناء التشغيل."
  },
  {
    "id": "java-01-003",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "ما الفرق الأقرب بين JDK و JRE؟",
    "options": [
      "JRE أكبر دائماً لأنه يتضمن المترجم",
      "JDK للتشغيل فقط وJRE للتطوير فقط",
      "JDK يتضمن أدوات التطوير مثل javac إضافة إلى بيئة التشغيل، بينما JRE لتشغيل البرامج",
      "لا فرق بينهما إطلاقاً"
    ],
    "answer": 2,
    "explanation": "يحتاج المطوّر JDK للتجميع والتطوير، بينما تكفي بيئة التشغيل لتنفيذ برنامج جاهز."
  },
  {
    "id": "java-01-004",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "ما وظيفة الأداة javac؟",
    "options": [
      "تشغيل البرنامج مباشرة دون تجميع",
      "حذف الملفات غير المستخدمة",
      "تحويل البرنامج إلى تطبيق ويب",
      "تجميع ملفات .java إلى ملفات .class"
    ],
    "answer": 3,
    "explanation": "javac هو مترجم Java الذي ينتج Bytecode داخل ملفات .class."
  },
  {
    "id": "java-01-005",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "ما امتداد ملف كود Java المصدري؟",
    "options": [
      ".java",
      ".class",
      ".jar فقط",
      ".exe"
    ],
    "answer": 0,
    "explanation": "يُحفظ الكود المصدري في ملفات بامتداد .java."
  },
  {
    "id": "java-01-006",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "ماذا يحتوي ملف .class عادةً؟",
    "options": [
      "الكود المصدري كما كتبه المبرمج حرفياً",
      "Bytecode ناتج عن تجميع class",
      "صورة من واجهة البرنامج",
      "بيانات قاعدة البيانات"
    ],
    "answer": 1,
    "explanation": "ملف .class هو ناتج التجميع ويحتوي Bytecode الذي تنفّذه JVM."
  },
  {
    "id": "java-01-007",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "أي توقيع هو نقطة بدء تشغيل تطبيق Java تقليدي؟",
    "options": [
      "public void start(String args)",
      "static int run()",
      "public static void main(String[] args)",
      "private static void main()"
    ],
    "answer": 2,
    "explanation": "يبحث مشغّل Java عن main بالتوقيع القياسي public static void main(String[] args)."
  },
  {
    "id": "java-01-008",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "ماذا يفعل System.out.println مقارنة بـ System.out.print؟",
    "options": [
      "يطبع النص مرتين",
      "يحذف النص بعد طباعته",
      "يطبع دون أي إخراج فعلي",
      "يطبع النص ثم ينتقل إلى سطر جديد"
    ],
    "answer": 3,
    "explanation": "println يضيف line terminator بعد الإخراج، بينما print لا يضيفه."
  },
  {
    "id": "java-01-009",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "كيف يبدأ تعليق سطر واحد في Java؟",
    "options": [
      "//",
      "#",
      "<!--",
      "**"
    ],
    "answer": 0,
    "explanation": "يبدأ تعليق السطر الواحد بـ // ويمتد حتى نهاية السطر."
  },
  {
    "id": "java-01-010",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "أي صيغة تمثل تعليقاً متعدد الأسطر في Java؟",
    "options": [
      "// نص التعليق //",
      "/* نص التعليق */",
      "# نص التعليق #",
      "{ نص التعليق }"
    ],
    "answer": 1,
    "explanation": "التعليق متعدد الأسطر يبدأ بـ /* وينتهي بـ */."
  },
  {
    "id": "java-01-011",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "ما الكلمة المفتاحية المستخدمة لتعريف class في Java؟",
    "options": [
      "struct",
      "def",
      "class",
      "module"
    ],
    "answer": 2,
    "explanation": "تُعرَّف الفئات في Java بالكلمة المفتاحية class."
  },
  {
    "id": "java-01-012",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "لماذا يوصف Java بأنه مستقل عن المنصة نسبياً؟",
    "options": [
      "لأن الكود المصدري يعمل دون أي بيئة تشغيل",
      "لأن كل الأنظمة تستخدم كود الآلة نفسه",
      "لأنه لا يحتاج إلى ذاكرة",
      "لأن Bytecode نفسه يعمل على أي JVM مناسبة لنظام التشغيل"
    ],
    "answer": 3,
    "explanation": "يُجمَّع البرنامج مرة واحدة إلى Bytecode، وتوجد JVM خاصة بكل منصة لتنفيذه."
  },
  {
    "id": "java-01-013",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "ممَّ تتكون JRE أساساً؟",
    "options": [
      "JVM ومكتبات Java الأساسية اللازمة للتشغيل",
      "محرر نصوص ومتصفح فقط",
      "مترجم javac وحده دون مكتبات",
      "قاعدة بيانات وخادم ويب"
    ],
    "answer": 0,
    "explanation": "توفر JRE آلة JVM والمكتبات القياسية التي يحتاجها البرنامج أثناء التشغيل."
  },
  {
    "id": "java-01-014",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "من أين يبدأ تنفيذ برنامج Java تقليدي؟",
    "options": [
      "من أول تعليق في الملف",
      "من method المسماة main",
      "من آخر class في الملف دائماً",
      "من اسم الملف نفسه"
    ],
    "answer": 1,
    "explanation": "نقطة الدخول القياسية هي main، ومنها يستدعي البرنامج بقية methods."
  },
  {
    "id": "java-01-015",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "بمَ تنتهي معظم عبارات Java التنفيذية؟",
    "options": [
      "بنقطة .",
      "بفاصلة , دائماً",
      "بفاصلة منقوطة ;",
      "بعلامة #"
    ],
    "answer": 2,
    "explanation": "تنتهي العبارة التنفيذية عادةً بـ ; ليفصلها المترجم عن العبارة التالية."
  },
  {
    "id": "java-01-016",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "ما وظيفة الأقواس { } في كود Java؟",
    "options": [
      "تعريف تعليق",
      "إنهاء كل سطر",
      "تحويل النص إلى رقم",
      "تحديد كتلة block من العبارات أو جسم class أو method"
    ],
    "answer": 3,
    "explanation": "تجمع الأقواس المعقوفة العبارات في block واحد له نطاق scope محدد."
  },
  {
    "id": "java-01-017",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "هل Java حساسة لحالة الأحرف case-sensitive؟",
    "options": [
      "نعم، String تختلف عن string",
      "لا، كل الأسماء متكافئة مهما تغيرت الحالة",
      "فقط في أسماء الملفات",
      "فقط داخل التعليقات"
    ],
    "answer": 0,
    "explanation": "Java حساسة لحالة الأحرف، فتغيير حرف كبير إلى صغير يغيّر الاسم."
  },
  {
    "id": "java-01-018",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "easy",
    "question": "ما الغرض من عبارة import؟",
    "options": [
      "نسخ الكود المصدري داخل الملف",
      "إتاحة استخدام classes من packages أخرى باسمها القصير",
      "تشغيل البرنامج فوراً",
      "تعريف متغير جديد"
    ],
    "answer": 1,
    "explanation": "تسمح import بالإشارة إلى class من package أخرى دون كتابة اسمها الكامل كل مرة."
  },
  {
    "id": "java-01-019",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "medium",
    "question": "لديك ملف Main.java سليم. ما التسلسل الصحيح لتجميعه وتشغيله من سطر الأوامر؟",
    "options": [
      "java Main.java ثم javac Main",
      "javac Main ثم java Main.java",
      "javac Main.java ثم java Main",
      "java Main.class ثم javac Main.class"
    ],
    "answer": 2,
    "explanation": "يُجمَّع الملف أولاً بـ javac، ثم يُشغَّل اسم class بـ java دون امتداد .class."
  },
  {
    "id": "java-01-020",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "medium",
    "question": "سؤال عن خطأ التجميع: ملف اسمه App.java يحتوي public class Main. ما المشكلة؟",
    "options": [
      "لا توجد مشكلة أبداً",
      "يجب حذف كلمة public من main فقط",
      "يجب تغيير امتداد الملف إلى .class",
      "يجب أن يطابق اسم الملف اسم public class، فيكون Main.java"
    ],
    "answer": 3,
    "explanation": "في Java يجب أن يحمل الملف اسم public top-level class الموجودة فيه."
  },
  {
    "id": "java-01-021",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "medium",
    "question": "ماذا تمثل String[] args في توقيع main؟",
    "options": [
      "وسائط سطر الأوامر الممررة عند تشغيل البرنامج",
      "أسماء جميع classes في المشروع",
      "نتائج البرنامج بعد انتهائه",
      "أخطاء التجميع"
    ],
    "answer": 0,
    "explanation": "تُمرَّر كلمات سطر الأوامر بعد اسم البرنامج إلى args كمصفوفة نصوص."
  },
  {
    "id": "java-01-022",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "medium",
    "question": "أين تُخزَّن objects عادةً أثناء تشغيل برنامج Java؟",
    "options": [
      "في ملف .java",
      "في heap",
      "في تعليقات الكود",
      "في اسم package"
    ],
    "answer": 1,
    "explanation": "تُنشأ objects في heap، بينما تحمل المتغيرات المرجعية إشارات إليها."
  },
  {
    "id": "java-01-023",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "medium",
    "question": "ما الذي يخزّنه stack أثناء استدعاء methods؟",
    "options": [
      "كل objects البرنامج حتماً",
      "الكود المصدري كاملاً",
      "إطارات الاستدعاء والمتغيرات المحلية لكل استدعاء",
      "ملفات المشروع"
    ],
    "answer": 2,
    "explanation": "لكل استدعاء method إطار stack frame يحمل متغيراته المحلية وبيانات العودة."
  },
  {
    "id": "java-01-024",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "medium",
    "question": "ما وظيفة Garbage Collector في JVM؟",
    "options": [
      "حذف ملفات الكود القديمة",
      "تجميع الكود إلى Bytecode",
      "إغلاق البرنامج عند أول خطأ",
      "استعادة ذاكرة objects التي لم تعد قابلة للوصول تلقائياً"
    ],
    "answer": 3,
    "explanation": "يجمع GC ذاكرة objects غير القابلة للوصول من البرنامج دون حذف يدوي."
  },
  {
    "id": "java-01-025",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "medium",
    "question": "ما دور JIT compiler داخل JVM؟",
    "options": [
      "ترجمة Bytecode الساخن كثير التنفيذ إلى كود آلة أصلي لتحسين الأداء",
      "كتابة الكود المصدري تلقائياً",
      "فحص أسماء المتغيرات فقط",
      "تحويل Java إلى JavaScript"
    ],
    "answer": 0,
    "explanation": "يراقب JIT الأجزاء كثيرة التنفيذ ويترجمها إلى native code أسرع."
  },
  {
    "id": "java-01-026",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "medium",
    "question": "ما الغرض من classpath؟",
    "options": [
      "تحديد لون واجهة البرنامج",
      "إخبار JVM ومترجم Java أين يبحثان عن classes والمكتبات",
      "حفظ كلمات المرور",
      "ترتيب أسطر الكود أبجدياً"
    ],
    "answer": 1,
    "explanation": "يحدد classpath المسارات والمكتبات التي تُبحث فيها classes المطلوبة."
  },
  {
    "id": "java-01-027",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "medium",
    "question": "ما الفائدة الأساسية من package في Java؟",
    "options": [
      "تسريع كل عملية حسابية",
      "الاستغناء عن main",
      "تنظيم classes في مساحات أسماء وتجنب تعارض الأسماء",
      "تحويل classes إلى متغيرات"
    ],
    "answer": 2,
    "explanation": "تجمع package classes ذات الصلة وتمنع تعارض أسمائها مع classes أخرى."
  },
  {
    "id": "java-01-028",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "medium",
    "question": "كم public top-level class يمكن أن يحتوي ملف .java واحد؟",
    "options": [
      "عدد غير محدود",
      "اثنتان دائماً",
      "لا يمكن وجود أي واحدة",
      "واحدة على الأكثر"
    ],
    "answer": 3,
    "explanation": "يسمح Java بـ public top-level class واحدة كحد أقصى في الملف الواحد."
  },
  {
    "id": "java-01-029",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "medium",
    "question": "برنامج يُجمَّع بنجاح لكنه لا يحتوي main بالتوقيع الصحيح. ماذا يحدث عند محاولة تشغيله كتطبيق؟",
    "options": [
      "يفشل التشغيل لأن نقطة الدخول main غير موجودة",
      "يعمل من أول سطر تلقائياً",
      "يُحذف ملف .class",
      "يتحول إلى مكتبة ويب"
    ],
    "answer": 0,
    "explanation": "غياب main لا يمنع التجميع دائماً، لكنه يمنع التشغيل كتطبيق مستقل."
  },
  {
    "id": "java-01-030",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "hard",
    "question": "ما الغرض من Bytecode verification قبل تنفيذ class؟",
    "options": [
      "تسريع طباعة النصوص",
      "التحقق من سلامة الأنواع وبنية Bytecode لحماية JVM من كود غير آمن",
      "ضغط ملف .class",
      "ترجمة التعليقات"
    ],
    "answer": 1,
    "explanation": "يتحقق verifier من أن Bytecode لا ينتهك قواعد الأنواع والذاكرة قبل تنفيذه."
  },
  {
    "id": "java-01-031",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "hard",
    "question": "ما الترتيب العام لمراحل تحميل class في JVM؟",
    "options": [
      "Initialization ثم Loading ثم Linking",
      "Linking ثم Initialization ثم Loading",
      "Loading ثم Linking ثم Initialization",
      "Loading ثم Initialization دون Linking"
    ],
    "answer": 2,
    "explanation": "تُحمَّل class ثم تُربط عبر verification وpreparation وresolution ثم تُهيَّأ."
  },
  {
    "id": "java-01-032",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "hard",
    "question": "متى يعمل static initializer block في class؟",
    "options": [
      "عند إنشاء كل object جديد",
      "بعد انتهاء البرنامج",
      "عند تجميع الملف فقط",
      "مرة واحدة عند تهيئة class قبل أول استخدام فعلي لها"
    ],
    "answer": 3,
    "explanation": "تُنفَّذ static initializers مرة واحدة أثناء class initialization."
  },
  {
    "id": "java-01-033",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "hard",
    "question": "لماذا قد يبدأ برنامج Java أبطأ ثم يصبح أسرع مع استمرار التشغيل؟",
    "options": [
      "لأن JVM تبدأ بالتفسير أو ترجمة محدودة ثم يترجم JIT الأجزاء الساخنة إلى native code",
      "لأن Bytecode يختفي بعد أول سطر",
      "لأن الذاكرة تُلغى تدريجياً",
      "لأن main تُستدعى مرات أكثر تلقائياً"
    ],
    "answer": 0,
    "explanation": "تكلفة بدء JVM والتحميل تظهر أولاً، ثم يحسّن JIT أداء الكود المتكرر."
  },
  {
    "id": "java-01-034",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "hard",
    "question": "objectان يشير كل منهما إلى الآخر، لكن لا يوجد أي مرجع إليهما من بقية البرنامج. هل يمكن لـ GC استعادة ذاكرتهما؟",
    "options": [
      "لا، المرجع الدائري يمنع الجمع دائماً",
      "نعم، لأنهما غير قابلين للوصول رغم المرجع الدائري بينهما",
      "فقط إذا حُذف اسماهما من الكود",
      "فقط بعد إعادة تشغيل الحاسوب"
    ],
    "answer": 1,
    "explanation": "يعتمد GC الحديث على قابلية الوصول من جذور البرنامج، لا على عدّ المراجع فقط."
  },
  {
    "id": "java-01-035",
    "topic": "Fundamentals and JVM basics",
    "difficulty": "hard",
    "question": "لماذا لا يعتمد مبرمج Java على destructor لحذف object في لحظة محددة؟",
    "options": [
      "لأن objects لا تستهلك ذاكرة",
      "لأن JVM لا تدير الذاكرة",
      "لأن توقيت Garbage Collection غير مضمون ولا يوجد حذف يدوي حتمي للذاكرة",
      "لأن كل object يُحذف فور إنشائه"
    ],
    "answer": 2,
    "explanation": "يدير GC الذاكرة تلقائياً دون ضمان لحظة الجمع، فلا يصح الاعتماد على توقيته."
  },
  {
    "id": "java-02-001",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "كم بتاً يشغل النوع int في Java؟",
    "options": [
      "8 بتات",
      "16 بتاً",
      "64 بتاً",
      "32 بتاً"
    ],
    "answer": 3,
    "explanation": "int عدد صحيح موقّع بحجم 32 بتاً في Java دائماً."
  },
  {
    "id": "java-02-002",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "ما اللاحقة التي تجعل literal عدداً من نوع long؟",
    "options": [
      "L مثل 100L",
      "f مثل 100f",
      "d مثل 100d فقط",
      "s مثل 100s"
    ],
    "answer": 0,
    "explanation": "تُضاف L إلى literal لجعله long بدل int الافتراضي."
  },
  {
    "id": "java-02-003",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "ما النوع الافتراضي لعدد عشري مكتوب مثل 3.14 دون لاحقة؟",
    "options": [
      "float",
      "double",
      "int",
      "long"
    ],
    "answer": 1,
    "explanation": "الأعداد العشرية literal تكون double ما لم تُضف لاحقة f."
  },
  {
    "id": "java-02-004",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "كيف يُكتب literal من نوع float صحيحاً؟",
    "options": [
      "9.5 دون أي لاحقة في إسناد مباشر",
      "\"9.5\"",
      "9.5f",
      "9.5L"
    ],
    "answer": 2,
    "explanation": "يحتاج float إلى لاحقة f لأن 9.5 وحده من نوع double."
  },
  {
    "id": "java-02-005",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "ما القيم الممكنة للنوع boolean؟",
    "options": [
      "0 و 1 فقط",
      "أي عدد صحيح",
      "yes و no فقط",
      "true و false فقط"
    ],
    "answer": 3,
    "explanation": "boolean في Java له قيمتان فقط: true و false."
  },
  {
    "id": "java-02-006",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "كيف يُكتب literal من نوع char؟",
    "options": [
      "بين علامتي اقتباس مفردتين مثل 'A'",
      "بين علامتي اقتباس مزدوجتين مثل \"A\"",
      "دون أي علامات دائماً",
      "بين قوسين معقوفين"
    ],
    "answer": 0,
    "explanation": "يمثل char حرفاً واحداً ويُكتب بين علامتي اقتباس مفردتين."
  },
  {
    "id": "java-02-007",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "ما مدى قيم النوع byte؟",
    "options": [
      "من 0 إلى 255",
      "من -128 إلى 127",
      "من -32768 إلى 32767",
      "من 0 إلى 127 فقط"
    ],
    "answer": 1,
    "explanation": "byte عدد موقّع من 8 بتات، لذا مداه -128 إلى 127."
  },
  {
    "id": "java-02-008",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "كم بتاً يشغل النوع short؟",
    "options": [
      "8 بتات",
      "32 بتاً",
      "16 بتاً",
      "64 بتاً"
    ],
    "answer": 2,
    "explanation": "short عدد صحيح موقّع بحجم 16 بتاً."
  },
  {
    "id": "java-02-009",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "ما الفرق بين declaration و initialization لمتغير؟",
    "options": [
      "declaration يطبع القيمة وinitialization يحذفها",
      "لا فرق بينهما",
      "initialization يغيّر نوع المتغير",
      "declaration يعرّف الاسم والنوع، وinitialization يعطيه قيمة أولى"
    ],
    "answer": 3,
    "explanation": "قد يُعرَّف المتغير أولاً ثم تُسند له قيمة أولى عند التهيئة."
  },
  {
    "id": "java-02-010",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "أي اسم متغير صالح في Java؟",
    "options": [
      "studentAge",
      "2student",
      "student-age",
      "class"
    ],
    "answer": 0,
    "explanation": "يبدأ الاسم الصالح بحرف أو _ أو $ ولا يكون كلمة محجوزة ولا يحتوي شرطة."
  },
  {
    "id": "java-02-011",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "ماذا تعني كلمة final قبل متغير؟",
    "options": [
      "قيمته تتغير تلقائياً كل ثانية",
      "لا يمكن إعادة إسناد قيمة جديدة له بعد تهيئته",
      "يُحذف بعد أول استخدام",
      "يصبح متغيراً عاماً لكل البرامج"
    ],
    "answer": 1,
    "explanation": "final يجعل المتغير ثابت الإسناد بعد إعطائه قيمته."
  },
  {
    "id": "java-02-012",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "هل String نوع primitive في Java؟",
    "options": [
      "نعم، مثل int تماماً",
      "نعم، لكنه من 8 بتات",
      "لا، String class ونوع مرجعي reference type",
      "فقط عند كتابته بحرف صغير"
    ],
    "answer": 2,
    "explanation": "String ليست من الأنواع البدائية الثمانية، بل class مرجعية."
  },
  {
    "id": "java-02-013",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "ما القيمة الافتراضية لحقل int داخل object لم يُهيَّأ صراحةً؟",
    "code": "public class Main {\n    int count;\n    public static void main(String[] args) {\n        System.out.println(new Main().count);\n    }\n}",
    "options": [
      "null",
      "1",
      "لا يُجمَّع البرنامج",
      "0"
    ],
    "answer": 3,
    "explanation": "حقول الأنواع العددية تُهيَّأ افتراضياً إلى صفر."
  },
  {
    "id": "java-02-014",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "سؤال عن خطأ التجميع: متغير محلي int x; ثم طباعته مباشرة دون إسناد. ما النتيجة؟",
    "options": [
      "خطأ تجميع لأن المتغير المحلي لا قيمة افتراضية له",
      "يطبع 0 دائماً",
      "يطبع null",
      "يعمل ويطبع قيمة عشوائية مضمونة"
    ],
    "answer": 0,
    "explanation": "لا يحصل local variable على قيمة افتراضية ويجب تهيئته قبل الاستخدام."
  },
  {
    "id": "java-02-015",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "ما فائدة الشرطة السفلية في literal مثل 1_000_000؟",
    "options": [
      "تحويل الرقم إلى نص",
      "تحسين قراءة الرقم دون تغيير قيمته",
      "جعله عدداً عشرياً",
      "جعله من نوع long تلقائياً"
    ],
    "answer": 1,
    "explanation": "تُستخدم underscores داخل الأرقام للقراءة فقط وتُتجاهل في القيمة."
  },
  {
    "id": "java-02-016",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "ما الفرق بين 'A' و \"A\" في Java؟",
    "options": [
      "كلاهما char",
      "كلاهما String",
      "'A' من نوع char و\"A\" من نوع String",
      "'A' رقم و\"A\" boolean"
    ],
    "answer": 2,
    "explanation": "علامتا الاقتباس المفردتان لـ char والمزدوجتان لـ String."
  },
  {
    "id": "java-02-017",
    "topic": "Variables and primitive types",
    "difficulty": "easy",
    "question": "ماذا تفعل var عند تعريف متغير محلي مثل var age = 20;؟",
    "options": [
      "يجعل النوع قابلاً للتغيير لاحقاً بحرية",
      "ينشئ متغيراً بلا نوع وقت التشغيل",
      "يحول القيمة إلى String",
      "يستنتج المترجم النوع int من القيمة الأولية"
    ],
    "answer": 3,
    "explanation": "var استنتاج نوع وقت التجميع من initializer، ويبقى النوع ثابتاً."
  },
  {
    "id": "java-02-018",
    "topic": "Variables and primitive types",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي الذي يستخدم literal ثنائياً وآخر ثمانياً؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 0b1010;\n        int y = 010;\n        System.out.println(x + \" \" + y);\n    }\n}",
    "options": [
      "10 8",
      "10 10",
      "1010 10",
      "2 8"
    ],
    "answer": 0,
    "explanation": "البادئة 0b تعني ثنائياً فتكون 10، والبادئة 0 تعني ثمانياً فتكون 010 مساوية 8."
  },
  {
    "id": "java-02-019",
    "topic": "Variables and primitive types",
    "difficulty": "medium",
    "question": "ما القيمة العددية للحرف 'A' عند تحويله إلى int؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((int) 'A');\n    }\n}",
    "options": [
      "0",
      "65",
      "1",
      "97"
    ],
    "answer": 1,
    "explanation": "رمز Unicode للحرف A الكبير هو 65."
  },
  {
    "id": "java-02-020",
    "topic": "Variables and primitive types",
    "difficulty": "medium",
    "question": "لماذا قد لا تكون نتيجة 0.1 + 0.2 مساوية تماماً 0.3 في double؟",
    "options": [
      "لأن Java لا تدعم الجمع العشري",
      "لأن double نوع صحيح",
      "لأن الكسور العشرية تُمثَّل تقريبياً في النظام الثنائي",
      "لأن النتيجة تُقرَّب دائماً إلى صفر"
    ],
    "answer": 2,
    "explanation": "تمثيل floating-point ثنائي وتقريبي لمعظم الكسور العشرية."
  },
  {
    "id": "java-02-021",
    "topic": "Variables and primitive types",
    "difficulty": "medium",
    "question": "ما الفرق العملي الرئيس بين float و double؟",
    "options": [
      "float أعلى دقة دائماً",
      "double للصحيح فقط",
      "لا فرق في الدقة أو الحجم",
      "double أكبر حجماً وأعلى دقة من float"
    ],
    "answer": 3,
    "explanation": "float بحجم 32 بتاً وdouble بحجم 64 بتاً مع دقة أعلى."
  },
  {
    "id": "java-02-022",
    "topic": "Variables and primitive types",
    "difficulty": "medium",
    "question": "ما القيمتان الافتراضيتان لحقلي boolean و char داخل object؟",
    "options": [
      "false و '\\u0000'",
      "true و 'A'",
      "null و null",
      "0 و 1"
    ],
    "answer": 0,
    "explanation": "يُهيَّأ boolean إلى false وchar إلى الحرف ذي الرمز صفر."
  },
  {
    "id": "java-02-023",
    "topic": "Variables and primitive types",
    "difficulty": "medium",
    "question": "ماذا يخزّن متغير مرجعي مثل String name فعلياً؟",
    "options": [
      "نسخة كاملة من object داخل المتغير دائماً",
      "مرجعاً يشير إلى object أو قيمة null",
      "اسم class فقط",
      "عنوان ملف الكود"
    ],
    "answer": 1,
    "explanation": "المتغير المرجعي يحمل إشارة إلى object في heap أو null."
  },
  {
    "id": "java-02-024",
    "topic": "Variables and primitive types",
    "difficulty": "medium",
    "question": "سؤال عن خطأ التجميع: متغير عُرّف داخل block ثم استُخدم خارجه. ما النتيجة؟",
    "options": [
      "يعمل ويحتفظ بقيمته خارج block",
      "يطبع null تلقائياً",
      "خطأ تجميع لأن scope المتغير ينتهي بنهاية block",
      "يتحول إلى حقل في class"
    ],
    "answer": 2,
    "explanation": "المتغير المحلي مرئي فقط داخل block الذي عُرّف فيه."
  },
  {
    "id": "java-02-025",
    "topic": "Variables and primitive types",
    "difficulty": "medium",
    "question": "عند وجود حقل name ومتغير محلي بالاسم نفسه داخل method، كيف تصل إلى الحقل؟",
    "options": [
      "باستخدام super.name دائماً",
      "بحذف المتغير المحلي من الذاكرة",
      "بكتابة name مرتين",
      "باستخدام this.name"
    ],
    "answer": 3,
    "explanation": "يشير this إلى object الحالي ويميز حقله عن المتغير المحلي الحاجب له."
  },
  {
    "id": "java-02-026",
    "topic": "Variables and primitive types",
    "difficulty": "medium",
    "question": "إذا كان final StringBuilder sb يشير إلى object، فما المسموح؟",
    "options": [
      "تعديل محتوى object دون إعادة إسناد sb إلى object آخر",
      "إعادة إسناد sb بحرية",
      "لا تعديل ولا إعادة إسناد إطلاقاً",
      "حذف object تلقائياً"
    ],
    "answer": 0,
    "explanation": "final يثبّت المرجع نفسه، لا يجمّد محتوى object القابل للتعديل."
  },
  {
    "id": "java-02-027",
    "topic": "Variables and primitive types",
    "difficulty": "medium",
    "question": "سؤال عن خطأ التجميع: long big = 3000000000; دون لاحقة L. لماذا يفشل؟",
    "options": [
      "لأن long لا يقبل الأعداد الكبيرة",
      "لأن literal نفسه int ويتجاوز مدى int قبل الإسناد",
      "لأن الإسناد يحتاج String",
      "لأن الرقم يحتوي أصفاراً كثيرة فقط"
    ],
    "answer": 1,
    "explanation": "يُفسَّر literal أولاً كـ int، وقيمته أكبر من مدى int فيحدث خطأ."
  },
  {
    "id": "java-02-028",
    "topic": "Variables and primitive types",
    "difficulty": "medium",
    "question": "سؤال عن خطأ التجميع: var value = null; لماذا لا يقبله المترجم؟",
    "options": [
      "لأن var لا تعمل إلا مع الأرقام",
      "لأن null قيمة نصية",
      "لأنه لا يستطيع استنتاج نوع محدد من null",
      "لأن اسم value محجوز"
    ],
    "answer": 2,
    "explanation": "يحتاج var إلى initializer يحدد النوع، وnull وحدها لا تحدد نوعاً."
  },
  {
    "id": "java-02-029",
    "topic": "Variables and primitive types",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي عند مقارنة NaN بنفسها؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        double x = Double.NaN;\n        System.out.println(x == x);\n    }\n}",
    "options": [
      "true",
      "NaN",
      "خطأ تجميع",
      "false"
    ],
    "answer": 3,
    "explanation": "قيمة NaN لا تساوي نفسها وفق قواعد floating-point."
  },
  {
    "id": "java-02-030",
    "topic": "Variables and primitive types",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي عند حساب length لنص يحتوي رمزاً تعبيرياً؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"😀\";\n        System.out.println(s.length());\n    }\n}",
    "options": [
      "2",
      "1",
      "4",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "يُخزَّن هذا الرمز في زوج surrogate من وحدتي char، فطول String بوحدات UTF-16 هو 2."
  },
  {
    "id": "java-02-031",
    "topic": "Variables and primitive types",
    "difficulty": "hard",
    "question": "أي إسناد ينجح دون cast صريح؟",
    "options": [
      "byte b = 128;",
      "byte b = 100;",
      "byte b = 1000;",
      "byte b = -129;"
    ],
    "answer": 1,
    "explanation": "يسمح المترجم بتضييق constant ضمن مدى byte، و100 داخل المدى."
  },
  {
    "id": "java-02-032",
    "topic": "Variables and primitive types",
    "difficulty": "hard",
    "question": "ما مدى النوع char في Java؟",
    "options": [
      "من -32768 إلى 32767",
      "من -128 إلى 127",
      "من 0 إلى 65535 لأنه غير موقّع",
      "من 0 إلى 255 فقط"
    ],
    "answer": 2,
    "explanation": "char بحجم 16 بتاً وغير موقّع، لذا أقصى قيمة 65535."
  },
  {
    "id": "java-02-033",
    "topic": "Variables and primitive types",
    "difficulty": "hard",
    "question": "سؤال عن خطأ التجميع: var n = 5; ثم n = \"five\"; ما السبب؟",
    "options": [
      "var تمنع أي إعادة إسناد",
      "الأعداد لا تُسند إلى متغيرات",
      "String لا تُستخدم داخل main",
      "نوع n استُنتج int وثبت، فلا يقبل String"
    ],
    "answer": 3,
    "explanation": "var لا تعني نوعاً ديناميكياً؛ النوع المستنتج ثابت وقت التجميع."
  },
  {
    "id": "java-02-034",
    "topic": "Variables and primitive types",
    "difficulty": "hard",
    "question": "ما حكم final blank variable مثل final int limit; داخل method؟",
    "options": [
      "يمكن إسناده مرة واحدة قبل استخدامه، ولا يمكن إعادة إسناده بعدها",
      "يجب إسناده عند تعريفه حتماً في كل الحالات",
      "يمكن إسناده مرات غير محدودة",
      "يأخذ قيمة افتراضية صفراً كمتغير محلي"
    ],
    "answer": 0,
    "explanation": "يسمح Java بتأجيل تهيئة final المحلي بشرط إسناده مرة واحدة قبل الاستخدام."
  },
  {
    "id": "java-02-035",
    "topic": "Variables and primitive types",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي بعد تعديل StringBuilder عبر مرجع ثانٍ يشير إلى object نفسه؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder a = new StringBuilder(\"Hi\");\n        StringBuilder b = a;\n        b.append(\"!\");\n        System.out.println(a);\n    }\n}",
    "options": [
      "Hi",
      "Hi!",
      "Hi!!",
      "null"
    ],
    "answer": 1,
    "explanation": "a وb يشيران إلى object نفسه، فالتعديل عبر b يظهر عند قراءة a."
  },
  {
    "id": "java-03-001",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ماذا يطبع البرنامج التالي عند جمع عددين صحيحين بعامل +؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(7 + 3);\n    }\n}",
    "options": [
      "73",
      "21",
      "10",
      "4"
    ],
    "answer": 2,
    "explanation": "عامل + بين عددين صحيحين يجمعهما حسابياً فيعطي 10."
  },
  {
    "id": "java-03-002",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ماذا يطبع البرنامج التالي عند حساب باقي القسمة بعامل %؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(17 % 5);\n    }\n}",
    "options": [
      "3",
      "3.4",
      "12",
      "2"
    ],
    "answer": 3,
    "explanation": "عامل % يعطي باقي قسمة 17 على 5 وهو 2."
  },
  {
    "id": "java-03-003",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ما نتيجة مقارنة عددين صحيحين بعامل == عند تساويهما؟",
    "options": [
      "true",
      "1",
      "false",
      "null"
    ],
    "answer": 0,
    "explanation": "يعيد == قيمة boolean هي true عند تساوي القيمتين البدائيتين."
  },
  {
    "id": "java-03-004",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ماذا يعني العامل != ؟",
    "options": [
      "مساوٍ تماماً",
      "غير مساوٍ",
      "أكبر من",
      "إسناد قيمة"
    ],
    "answer": 1,
    "explanation": "يتحقق != من عدم تساوي الطرفين ويعيد boolean."
  },
  {
    "id": "java-03-005",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "متى تكون نتيجة a && b مساوية true؟",
    "options": [
      "عندما يكون أحدهما فقط true",
      "عندما يكون الطرفان false",
      "عندما يكون الطرفان true معاً",
      "دائماً"
    ],
    "answer": 2,
    "explanation": "عامل AND المنطقي يتطلب صدق الطرفين معاً."
  },
  {
    "id": "java-03-006",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "متى تكون نتيجة a || b مساوية false؟",
    "options": [
      "عندما يكون أحدهما true",
      "عندما يكون الطرفان true",
      "لا يمكن أن تكون false",
      "عندما يكون الطرفان false معاً"
    ],
    "answer": 3,
    "explanation": "عامل OR يكون false فقط إذا كان الطرفان false."
  },
  {
    "id": "java-03-007",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ماذا يطبع البرنامج التالي عند تطبيق عامل النفي المنطقي !؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(!true);\n    }\n}",
    "options": [
      "false",
      "true",
      "0",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "عامل ! ينفي القيمة المنطقية فيحوّل true إلى false."
  },
  {
    "id": "java-03-008",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ماذا يفعل العامل ++ بمتغير عددي؟",
    "options": [
      "يضاعف قيمته",
      "يزيد قيمته بمقدار واحد",
      "يجمعه مع نفسه مرتين دائماً",
      "يحوّله إلى String"
    ],
    "answer": 1,
    "explanation": "++ عامل زيادة بمقدار 1."
  },
  {
    "id": "java-03-009",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ما معنى x += 5 ؟",
    "options": [
      "x أكبر من 5",
      "مقارنة x بـ 5 فقط",
      "x = x + 5 مع مراعاة قواعد compound assignment",
      "حذف قيمة x"
    ],
    "answer": 2,
    "explanation": "+= يجمع 5 إلى x ويسند النتيجة إليه."
  },
  {
    "id": "java-03-010",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ما نوع نتيجة تعبير مقارنة مثل 5 > 3 ؟",
    "options": [
      "int",
      "String",
      "double",
      "boolean"
    ],
    "answer": 3,
    "explanation": "عوامل المقارنة تعيد true أو false من نوع boolean."
  },
  {
    "id": "java-03-011",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "أي تحويل يحدث تلقائياً دون cast صريح؟",
    "options": [
      "من int إلى long",
      "من long إلى int دائماً",
      "من double إلى int",
      "من String إلى int"
    ],
    "answer": 0,
    "explanation": "التحويل من int إلى long توسيع widening آمن فيحدث ضمنياً."
  },
  {
    "id": "java-03-012",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ماذا يطبع البرنامج التالي عند تحويل 7.9 إلى int بـ cast؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((int) 7.9);\n    }\n}",
    "options": [
      "8",
      "7",
      "7.9",
      "خطأ تجميع"
    ],
    "answer": 1,
    "explanation": "cast من double إلى int يحذف الجزء الكسري دون تقريب."
  },
  {
    "id": "java-03-013",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ماذا يطبع البرنامج التالي مع مراعاة أولوية الضرب على الجمع؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(2 + 3 * 4);\n    }\n}",
    "options": [
      "20",
      "24",
      "14",
      "9"
    ],
    "answer": 2,
    "explanation": "الضرب أعلى أولوية من الجمع، فيُحسب 3*4 أولاً ثم يضاف 2."
  },
  {
    "id": "java-03-014",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ماذا يطبع البرنامج التالي عند اختيار Pass أو Fail بعامل ternary؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int score = 80;\n        System.out.println(score >= 60 ? \"Pass\" : \"Fail\");\n    }\n}",
    "options": [
      "Fail",
      "true",
      "80",
      "Pass"
    ],
    "answer": 3,
    "explanation": "الشرط صحيح، فيختار ternary operator القيمة الأولى Pass."
  },
  {
    "id": "java-03-015",
    "topic": "Operators and casting",
    "difficulty": "easy",
    "question": "ماذا يطبع البرنامج التالي عند قسمة عدد صحيح على عدد صحيح؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(7 / 2);\n    }\n}",
    "options": [
      "3",
      "3.5",
      "4",
      "2"
    ],
    "answer": 0,
    "explanation": "قسمة int على int قسمة صحيحة تحذف الكسر فتعطي 3."
  },
  {
    "id": "java-03-016",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي عند استخدام post-increment داخل الطباعة؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 5;\n        System.out.println(x++ + \" \" + x);\n    }\n}",
    "options": [
      "6 6",
      "5 6",
      "5 5",
      "6 5"
    ],
    "answer": 1,
    "explanation": "post-increment يعيد القيمة القديمة 5 ثم يزيد x إلى 6."
  },
  {
    "id": "java-03-017",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "لماذا يفيد short-circuit في تعبير مثل x != 0 && 10 / x > 1 ؟",
    "options": [
      "لأنه يقيّم الطرفين دائماً",
      "لأنه يحوّل القسمة إلى double",
      "لأنه لا يقيّم القسمة إذا كان x صفراً فيتجنب ArithmeticException",
      "لأنه يلغي الشرط الأول"
    ],
    "answer": 2,
    "explanation": "إذا كان الطرف الأول false توقف && دون تقييم الطرف الثاني."
  },
  {
    "id": "java-03-018",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "ما الفرق بين & و && عند استخدامهما مع boolean؟",
    "options": [
      "&& يقيّم الطرفين دائماً و& يتوقف",
      "& يعيد int دائماً مع boolean",
      "لا فرق إطلاقاً",
      "& يقيّم الطرفين، بينما && قد يتوقف بعد الطرف الأول"
    ],
    "answer": 3,
    "explanation": "&& عامل short-circuit، أما & المنطقي فيقيّم الطرفين."
  },
  {
    "id": "java-03-019",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي عند إزاحة عدد يساراً بعامل <<؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(3 << 2);\n    }\n}",
    "options": [
      "12",
      "6",
      "9",
      "24"
    ],
    "answer": 0,
    "explanation": "إزاحة 3 يساراً بمقدار 2 تضربه في 4 فتعطي 12."
  },
  {
    "id": "java-03-020",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "ما الفرق بين >> و >>> مع عدد سالب؟",
    "options": [
      "كلاهما يملأ بالأصفار دائماً",
      ">> يحافظ على بت الإشارة، و>>> يملأ من اليسار بالأصفار",
      ">>> يحافظ على الإشارة و>> يملأ بالأصفار",
      "لا يعملان إلا مع boolean"
    ],
    "answer": 1,
    "explanation": ">> إزاحة حسابية موقّعة، و>>> إزاحة منطقية غير موقّعة."
  },
  {
    "id": "java-03-021",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "لماذا ينجح byte b = 10; b += 5; رغم أن b + 5 من نوع int؟",
    "options": [
      "لأن byte يتحول نهائياً إلى int",
      "لأن += لا يجمع فعلياً",
      "لأن compound assignment يتضمن cast ضمنياً إلى نوع المتغير",
      "لأن 5 من نوع byte حتماً"
    ],
    "answer": 2,
    "explanation": "يعادل b += 5 إسناداً مع cast ضمني إلى byte."
  },
  {
    "id": "java-03-022",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي عند جمع char مع int؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println('A' + 1);\n    }\n}",
    "options": [
      "A1",
      "B",
      "خطأ تجميع",
      "66"
    ],
    "answer": 3,
    "explanation": "يُرقّى char إلى int في العملية الحسابية، وقيمة A هي 65 فيصبح الناتج 66."
  },
  {
    "id": "java-03-023",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي عند تسلسل لصق String مع عددين؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"x\" + 1 + 2);\n    }\n}",
    "options": [
      "x12",
      "x3",
      "3x",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "يُقيَّم التعبير من اليسار، فيصبح \"x1\" ثم يلصق 2 فيعطي x12."
  },
  {
    "id": "java-03-024",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي عند تحويل مجموع عددين عشريين إلى int؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println((int) (2.9 + 1.9));\n    }\n}",
    "options": [
      "3",
      "4",
      "4.8",
      "5"
    ],
    "answer": 1,
    "explanation": "تُحسب القيمة داخل القوسين 4.8 ثم يحذف cast الكسر فيعطي 4."
  },
  {
    "id": "java-03-025",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي عند تجاوز أكبر قيمة int بمقدار واحد؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int x = Integer.MAX_VALUE;\n        System.out.println(x + 1);\n    }\n}",
    "options": [
      "2147483648",
      "0",
      "-2147483648",
      "ArithmeticException"
    ],
    "answer": 2,
    "explanation": "تجاوز int يلتف overflow إلى أصغر قيمة سالبة دون استثناء."
  },
  {
    "id": "java-03-026",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي عند قسمة double على صفر؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(10.0 / 0);\n    }\n}",
    "options": [
      "ArithmeticException",
      "0.0",
      "NaN",
      "Infinity"
    ],
    "answer": 3,
    "explanation": "قسمة double غير الصفرية على صفر تعطي Infinity، بخلاف قسمة الأعداد الصحيحة."
  },
  {
    "id": "java-03-027",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "ما وظيفة عامل instanceof؟",
    "options": [
      "التحقق مما إذا كان object من نوع معين أو نوع فرعي منه",
      "إنشاء object جديد",
      "مقارنة نصين حرفياً",
      "تحويل object إلى رقم"
    ],
    "answer": 0,
    "explanation": "يعيد instanceof قيمة boolean تدل على علاقة النوع وقت التشغيل."
  },
  {
    "id": "java-03-028",
    "topic": "Operators and casting",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي عند تطبيق XOR على قيمتين منطقيتين متساويتين؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(true ^ true);\n    }\n}",
    "options": [
      "true",
      "false",
      "1",
      "خطأ تجميع"
    ],
    "answer": 1,
    "explanation": "XOR يكون true فقط عندما يختلف الطرفان، وهنا هما متساويان."
  },
  {
    "id": "java-03-029",
    "topic": "Operators and casting",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي عند جمع post-increment وpre-increment للمتغير نفسه؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int i = 5;\n        System.out.println(i++ + ++i);\n    }\n}",
    "options": [
      "11",
      "10",
      "12",
      "13"
    ],
    "answer": 2,
    "explanation": "يُقيَّم i++ فيعطي 5 ويصبح i ستة، ثم ++i يعطي 7، والمجموع 12."
  },
  {
    "id": "java-03-030",
    "topic": "Operators and casting",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي بعد إسناد متسلسل لمتغيرين؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int a;\n        int b;\n        a = b = 5;\n        System.out.println(a + \" \" + b);\n    }\n}",
    "options": [
      "0 5",
      "5 0",
      "خطأ تجميع",
      "5 5"
    ],
    "answer": 3,
    "explanation": "الإسناد المتسلسل يقيَّم من اليمين، فيأخذ b ثم a القيمة 5."
  },
  {
    "id": "java-03-031",
    "topic": "Operators and casting",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي عندما يخلط ternary بين int وdouble؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(true ? 1 : 2.0);\n    }\n}",
    "options": [
      "1.0",
      "1",
      "2.0",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "يُرقّى نوعا فرعي ternary إلى نوع مشترك double، فتُطبع 1.0."
  },
  {
    "id": "java-03-032",
    "topic": "Operators and casting",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي عند تحويل long كبير إلى int بـ cast؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        long x = 4294967296L;\n        System.out.println((int) x);\n    }\n}",
    "options": [
      "4294967296",
      "0",
      "-1",
      "ArithmeticException"
    ],
    "answer": 1,
    "explanation": "cast من long إلى int يحتفظ بالبتات الدنيا فقط، وهي هنا كلها أصفار."
  },
  {
    "id": "java-03-033",
    "topic": "Operators and casting",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي عند تطبيق عامل المتمم البتي ~؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(~5);\n    }\n}",
    "options": [
      "4",
      "-5",
      "-6",
      "6"
    ],
    "answer": 2,
    "explanation": "عامل ~ يقلب كل البتات، ولعدد صحيح يكون ~n مساوياً -n-1."
  },
  {
    "id": "java-03-034",
    "topic": "Operators and casting",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي عندما يُسند ناتج x++ + 3 إلى x نفسه؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 2;\n        x = x++ + 3;\n        System.out.println(x);\n    }\n}",
    "options": [
      "6",
      "2",
      "3",
      "5"
    ],
    "answer": 3,
    "explanation": "يعيد x++ القيمة 2 ثم يزيد x، لكن الإسناد الأخير يكتب 2+3 فوقه فيبقى 5."
  },
  {
    "id": "java-03-035",
    "topic": "Operators and casting",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي عندما يمنع short-circuit تنفيذ الزيادة في الطرف الثاني؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 0;\n        boolean r = false && (++x > 0);\n        System.out.println(x + \" \" + r);\n    }\n}",
    "options": [
      "0 false",
      "1 false",
      "1 true",
      "0 true"
    ],
    "answer": 0,
    "explanation": "بسبب short-circuit لا يُنفَّذ ++x عندما يكون الطرف الأول false."
  },
  {
    "id": "java-04-001",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "ما نوع التعبير الذي يجب أن يكون داخل شرط if في Java؟",
    "options": [
      "int",
      "boolean",
      "String",
      "char فقط"
    ],
    "answer": 1,
    "explanation": "شروط if يجب أن تعطي true أو false من نوع boolean."
  },
  {
    "id": "java-04-002",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "متى يُنفَّذ block التابع لـ else؟",
    "options": [
      "عندما يكون الشرط true",
      "قبل فحص الشرط دائماً",
      "عندما يكون شرط if مساوياً false",
      "بعد انتهاء البرنامج"
    ],
    "answer": 2,
    "explanation": "يُنفَّذ else عند عدم تحقق شرط if."
  },
  {
    "id": "java-04-003",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "في سلسلة if-else if، كم block يُنفَّذ عند تحقق أكثر من شرط؟",
    "options": [
      "كل blocks التي تحققت شروطها",
      "آخر block فقط دائماً",
      "لا يُنفَّذ أي block",
      "أول block شرطه true فقط"
    ],
    "answer": 3,
    "explanation": "تتوقف السلسلة عند أول شرط صحيح وتنفّذ block التابع له فقط."
  },
  {
    "id": "java-04-004",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "ما وظيفة switch أساساً؟",
    "options": [
      "اختيار مسار تنفيذ بحسب قيمة تعبير واحد",
      "تكرار كود عدداً ثابتاً من المرات",
      "تعريف class جديدة",
      "حجز ذاكرة لمصفوفة"
    ],
    "answer": 0,
    "explanation": "يقارن switch قيمة التعبير بـ case labels ويختار المسار المطابق."
  },
  {
    "id": "java-04-005",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "ماذا يفعل break داخل switch تقليدي؟",
    "options": [
      "ينهي البرنامج كله دائماً",
      "ينهي switch ويمنع الانتقال إلى case التالية",
      "يعيد تنفيذ case نفسها",
      "يتخطى الشرط التالي فقط"
    ],
    "answer": 1,
    "explanation": "يخرج break من switch فيمنع fall-through إلى الحالات التالية."
  },
  {
    "id": "java-04-006",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "ما أجزاء حلقة for التقليدية الثلاثة؟",
    "options": [
      "input ثم output ثم storage",
      "class ثم method ثم variable",
      "initialization ثم condition ثم update",
      "try ثم catch ثم finally"
    ],
    "answer": 2,
    "explanation": "تُهيّئ for العداد، وتفحص الشرط، وتحدّثه بعد كل دورة."
  },
  {
    "id": "java-04-007",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "متى تفحص حلقة while شرطها؟",
    "options": [
      "بعد أول تنفيذ دائماً",
      "عند تجميع البرنامج فقط",
      "بعد انتهاء الحلقة",
      "قبل تنفيذ جسم الحلقة في كل دورة"
    ],
    "answer": 3,
    "explanation": "while حلقة pre-test، فقد لا يُنفَّذ جسمها إطلاقاً."
  },
  {
    "id": "java-04-008",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "ما الميزة الأساسية لحلقة do-while؟",
    "options": [
      "يُنفَّذ جسمها مرة واحدة على الأقل قبل فحص الشرط",
      "لا تُنفَّذ أبداً إذا كان الشرط false ابتداءً",
      "لا تحتاج إلى شرط",
      "تعمل مع النصوص فقط"
    ],
    "answer": 0,
    "explanation": "do-while حلقة post-test تفحص الشرط بعد تنفيذ الجسم."
  },
  {
    "id": "java-04-009",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "ماذا يفعل continue داخل حلقة؟",
    "options": [
      "ينهي الحلقة نهائياً",
      "يتخطى بقية الدورة الحالية وينتقل إلى الدورة التالية",
      "ينهي method كلها",
      "يعيد تشغيل البرنامج"
    ],
    "answer": 1,
    "explanation": "continue ينهي الدورة الحالية فقط دون إنهاء الحلقة."
  },
  {
    "id": "java-04-010",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "ماذا يفعل return داخل method؟",
    "options": [
      "يكرر method من بدايتها",
      "يتخطى سطراً واحداً فقط",
      "ينهي تنفيذ method ويعيد التحكم إلى المستدعي",
      "يوقف JVM دائماً"
    ],
    "answer": 2,
    "explanation": "return يخرج من method فوراً، وقد يعيد قيمة إن كان لها نوع إرجاع."
  },
  {
    "id": "java-04-011",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "ما المقصود بـ nested if؟",
    "options": [
      "if بلا شرط",
      "if داخل تعليق",
      "تكرار else مرتين",
      "عبارة if داخل block تابع لعبارة if أخرى"
    ],
    "answer": 3,
    "explanation": "التداخل يعني وضع شرط داخل مسار شرط آخر."
  },
  {
    "id": "java-04-012",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "ما استخدام حلقة for-each؟",
    "options": [
      "المرور على عناصر array أو Iterable عنصراً عنصراً",
      "إنشاء array جديدة دائماً",
      "فحص شرط واحد فقط",
      "استبدال كل switch"
    ],
    "answer": 0,
    "explanation": "صُممت enhanced for للمرور التسلسلي على العناصر دون عداد يدوي."
  },
  {
    "id": "java-04-013",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "أي حلقة تمثل infinite loop بصورة مباشرة؟",
    "options": [
      "while (false) { }",
      "while (true) { }",
      "for (int i = 0; i < 3; i++) { }",
      "do { } while (false);"
    ],
    "answer": 1,
    "explanation": "شرط while هنا true دائماً، فلا تتوقف الحلقة من تلقاء نفسها."
  },
  {
    "id": "java-04-014",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "ماذا يطبع البرنامج التالي في حلقة for من 1 إلى 3 ضمناً؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++) {\n            System.out.print(i);\n        }\n    }\n}",
    "options": [
      "012",
      "1234",
      "123",
      "321"
    ],
    "answer": 2,
    "explanation": "يبدأ العداد من 1 ويزيد حتى 3 ضمناً، فيطبع 123."
  },
  {
    "id": "java-04-015",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "متى يُنفَّذ default في switch؟",
    "options": [
      "قبل كل case دائماً",
      "عند مطابقة أول case فقط",
      "عند حدوث خطأ تجميع",
      "عند عدم مطابقة أي case لقيمة التعبير"
    ],
    "answer": 3,
    "explanation": "default هو المسار الاحتياطي عند غياب أي مطابقة."
  },
  {
    "id": "java-04-016",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "سؤال عن خطأ التجميع: if (1) { } في Java. ما المشكلة؟",
    "options": [
      "الشرط يجب أن يكون boolean لا int",
      "الرقم 1 كبير جداً",
      "if تحتاج إلى else دائماً",
      "الأقواس المعقوفة ممنوعة"
    ],
    "answer": 0,
    "explanation": "لا تعامل Java الأعداد كقيم منطقية كما في بعض اللغات."
  },
  {
    "id": "java-04-017",
    "topic": "Control flow",
    "difficulty": "easy",
    "question": "ماذا يطبع البرنامج التالي في حالة dangling else؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 5;\n        if (x > 0)\n            if (x > 10)\n                System.out.println(\"A\");\n            else\n                System.out.println(\"B\");\n    }\n}",
    "options": [
      "A",
      "B",
      "لا شيء",
      "خطأ تجميع"
    ],
    "answer": 1,
    "explanation": "يرتبط else بأقرب if، والشرط الداخلي false فيُطبع B."
  },
  {
    "id": "java-04-018",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي في switch تقليدي مع fall-through؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 2;\n        switch (x) {\n            case 1: System.out.print(\"A\");\n            case 2: System.out.print(\"B\");\n            case 3: System.out.print(\"C\"); break;\n            default: System.out.print(\"D\");\n        }\n    }\n}",
    "options": [
      "B",
      "BCD",
      "BC",
      "ABC"
    ],
    "answer": 2,
    "explanation": "يبدأ التنفيذ عند case 2 ثم يقع fall-through إلى case 3 حتى break."
  },
  {
    "id": "java-04-019",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "ما الفرق بين switch التقليدي وصيغة arrow مثل case 1 -> ؟",
    "options": [
      "arrow يكرر case مرتين",
      "arrow لا يقبل default",
      "التقليدي لا يقبل break",
      "صيغة arrow لا يحدث فيها fall-through تلقائياً"
    ],
    "answer": 3,
    "explanation": "تنفّذ صيغة arrow فرعها فقط دون الانتقال للفرع التالي."
  },
  {
    "id": "java-04-020",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "ما فائدة labeled break مثل break outer; ؟",
    "options": [
      "الخروج من حلقة خارجية محددة من داخل حلقة متداخلة",
      "إنهاء البرنامج كله",
      "تسمية متغير جديد",
      "تخطي دورة واحدة فقط"
    ],
    "answer": 0,
    "explanation": "يسمح label بتحديد الحلقة أو block المقصود بالخروج منه."
  },
  {
    "id": "java-04-021",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "عند تنفيذ continue داخل for، ما الذي يحدث قبل فحص الشرط مجدداً؟",
    "options": [
      "تُعاد initialization من البداية",
      "يُنفَّذ update expression الخاص بالحلقة",
      "يُحذف عداد الحلقة",
      "ينتهي البرنامج"
    ],
    "answer": 1,
    "explanation": "ينتقل continue إلى جزء update في for ثم يُفحص الشرط."
  },
  {
    "id": "java-04-022",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي عند مقارنة while وdo-while بشرط false ابتداءً؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int i = 10;\n        while (i < 5) {\n            System.out.print(\"W\");\n        }\n        do {\n            System.out.print(\"D\");\n        } while (i < 5);\n    }\n}",
    "options": [
      "WD",
      "W",
      "D",
      "لا شيء"
    ],
    "answer": 2,
    "explanation": "while لا تنفّذ جسمها لأن الشرط false، بينما do-while تنفّذه مرة واحدة."
  },
  {
    "id": "java-04-023",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "كم مرة يُطبع الحرف X في البرنامج التالي؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            for (int j = 0; j < 2; j++) {\n                System.out.print(\"X\");\n            }\n        }\n    }\n}",
    "options": [
      "5 مرات",
      "3 مرات",
      "2 مرة",
      "6 مرات"
    ],
    "answer": 3,
    "explanation": "الحلقة الخارجية 3 دورات والداخلية دورتان في كل منها، فالمجموع 6."
  },
  {
    "id": "java-04-024",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "لماذا يفيد return المبكر داخل حلقة بحث في method؟",
    "options": [
      "لإنهاء البحث فور العثور على النتيجة دون إكمال بقية العناصر",
      "لإعادة البحث من البداية",
      "لتجاهل النتيجة",
      "لتحويل الحلقة إلى switch"
    ],
    "answer": 0,
    "explanation": "يوقف return method كلها عند تحقق هدف البحث."
  },
  {
    "id": "java-04-025",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "أي نوع لا يصلح تعبيراً في switch تقليدي في Java؟",
    "options": [
      "int",
      "long",
      "String",
      "enum"
    ],
    "answer": 1,
    "explanation": "يقبل switch أنواعاً محددة مثل int وString وenum، ولا يقبل long."
  },
  {
    "id": "java-04-026",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي في حلقة for بمتغيرين يتقاربان؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 0, j = 10; i < j; i++, j--) {\n            System.out.print(i);\n        }\n    }\n}",
    "options": [
      "012345",
      "54321",
      "01234",
      "0"
    ],
    "answer": 2,
    "explanation": "يزيد i وينقص j كل دورة، ويتوقف عندما يلتقيان عند 5 بعد طباعة 0 إلى 4."
  },
  {
    "id": "java-04-027",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "سؤال عن خطأ التجميع: استخدام i بعد انتهاء for (int i = 0; i < 3; i++) خارج الحلقة. ما السبب؟",
    "options": [
      "i يُحذف من ملف الكود",
      "for لا تقبل int",
      "يجب أن يكون i من نوع String",
      "نطاق i مقصور على حلقة for التي عُرّف فيها"
    ],
    "answer": 3,
    "explanation": "متغير التهيئة في for مرئي داخل الحلقة فقط."
  },
  {
    "id": "java-04-028",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "أي شرط يكافئ منطقياً نفي الشرط (a > 0 && b > 0) وفق De Morgan؟",
    "options": [
      "a <= 0 || b <= 0",
      "a <= 0 && b <= 0",
      "a > 0 || b > 0",
      "a < 0 && b < 0"
    ],
    "answer": 0,
    "explanation": "نفي AND يحوّله إلى OR مع نفي كل طرف، ونفي > هو <=."
  },
  {
    "id": "java-04-029",
    "topic": "Control flow",
    "difficulty": "medium",
    "question": "ماذا يطبع البرنامج التالي عندما يحتوي شرط while على post-decrement؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int i = 3;\n        while (i-- > 0) {\n            System.out.print(i);\n        }\n    }\n}",
    "options": [
      "321",
      "210",
      "3210",
      "210-1"
    ],
    "answer": 1,
    "explanation": "يُقارن i-- بالقيمة القديمة ثم ينقص i قبل الجسم، فتُطبع 2 ثم 1 ثم 0."
  },
  {
    "id": "java-04-030",
    "topic": "Control flow",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي عند استخدام labeled continue في حلقتين متداخلتين؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        outer:\n        for (int i = 0; i < 3; i++) {\n            for (int j = 0; j < 3; j++) {\n                if (j == 1) continue outer;\n                System.out.print(i + \"\" + j + \" \");\n            }\n        }\n    }\n}",
    "options": [
      "00 02 10 12 20 22 ",
      "00 ",
      "00 10 20 ",
      "00 10 20 21 "
    ],
    "answer": 2,
    "explanation": "عند j=1 ينتقل continue outer إلى دورة i التالية، فتُطبع فقط حالات j=0."
  },
  {
    "id": "java-04-031",
    "topic": "Control flow",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي عند استخدام switch expression مع yield؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        int x = 2;\n        String label = switch (x) {\n            case 1 -> \"One\";\n            case 2 -> {\n                yield \"Two\";\n            }\n            default -> \"Other\";\n        };\n        System.out.println(label);\n    }\n}",
    "options": [
      "One",
      "Other",
      "خطأ تجميع",
      "Two"
    ],
    "answer": 3,
    "explanation": "switch expression يعيد قيمة الفرع المطابق، وyield يعيد Two من block."
  },
  {
    "id": "java-04-032",
    "topic": "Control flow",
    "difficulty": "hard",
    "question": "سؤال عن خطأ التجميع: عبارات تنفيذية بعد return غير مشروط في method نفسها. ما الحكم؟",
    "options": [
      "خطأ تجميع لأن العبارات unreachable code",
      "تُنفَّذ بعد return",
      "تُتجاهل بصمت دائماً",
      "تتحول إلى تعليقات"
    ],
    "answer": 0,
    "explanation": "يرفض المترجم الكود الذي يستحيل الوصول إليه بعد return غير مشروط."
  },
  {
    "id": "java-04-033",
    "topic": "Control flow",
    "difficulty": "hard",
    "question": "حلقة يجب أن تعالج العناصر من 1 إلى 10 ضمناً. أي شرط هو الصحيح مع بداية i = 1 وزيادة i++؟",
    "options": [
      "i < 10",
      "i <= 10",
      "i <= 11",
      "i != 1"
    ],
    "answer": 1,
    "explanation": "الشرط i <= 10 يشمل 10 ويتوقف عند 11 دون تجاوز الحد."
  },
  {
    "id": "java-04-034",
    "topic": "Control flow",
    "difficulty": "hard",
    "question": "ماذا يطبع البرنامج التالي عند الجمع بين continue وbreak في حلقة واحدة؟",
    "code": "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 4; i++) {\n            if (i == 2) continue;\n            if (i == 4) break;\n            System.out.print(i);\n        }\n    }\n}",
    "options": [
      "123",
      "134",
      "13",
      "1"
    ],
    "answer": 2,
    "explanation": "تُتخطى 2 بـ continue، وتُطبع 1 و3، ثم ينهي break عند 4 قبل طباعتها."
  },
  {
    "id": "java-04-035",
    "topic": "Control flow",
    "difficulty": "hard",
    "question": "سؤال عن خطأ التجميع: int result; if (flag) { result = 1; } ثم طباعة result دون else. لماذا يرفض المترجم؟",
    "options": [
      "لأن if لا تقبل boolean",
      "لأن result يجب أن يكون String",
      "لأن الطباعة ممنوعة بعد if",
      "لأن result قد لا يكون مُهيَّأً إذا كان flag مساوياً false"
    ],
    "answer": 3,
    "explanation": "يشترط definite assignment تهيئة المتغير المحلي في كل المسارات قبل استخدامه."
  },
  {
    "id": "java-05-001",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "ما أجزاء تعريف الـ method التي تحدد نوع القيمة المُعادة واسمها ومدخلاتها؟",
    "options": [
      "اسم الـ class ثم اسم المتغير ثم قيمة الإرجاع",
      "كلمة new ثم الاسم ثم نوع الإرجاع",
      "return type ثم الاسم ثم قائمة parameters بين قوسين",
      "نوع الإرجاع فقط، والاسم والمدخلات اختيارية دائماً"
    ],
    "answer": 2,
    "explanation": "صيغة التعريف هي: returnType name(parameters) { ... }، مثل int add(int a, int b)."
  },
  {
    "id": "java-05-002",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "ماذا تعني كلمة void كنوع إرجاع (return type) لـ method؟",
    "options": [
      "الـ method لا تُعيد قيمة إلى المستدعي",
      "الـ method تُعيد القيمة 0 دائماً",
      "الـ method لا يمكن استدعاؤها إلا مرة واحدة",
      "الـ method لا تقبل أي parameters"
    ],
    "answer": 0,
    "explanation": "void تعني غياب قيمة الإرجاع؛ تُستخدم الـ method لتنفيذ فعل مثل الطباعة."
  },
  {
    "id": "java-05-003",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static int square(int n) { return n * n; }\n  public static void main(String[] args) {\n    System.out.println(square(5) + 1);\n  }\n}",
    "options": [
      "25",
      "11",
      "26",
      "51"
    ],
    "answer": 2,
    "explanation": "square(5) تُعيد 25، ثم يُضاف 1 فيُطبع 26."
  },
  {
    "id": "java-05-004",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "في الاستدعاء greet(\"Sara\") حيث التعريف void greet(String name)، ما المصطلحان الصحيحان؟",
    "options": [
      "\"Sara\" هي parameter، و name هو argument",
      "كلاهما argument",
      "كلاهما parameter",
      "\"Sara\" هي argument، و name هو parameter"
    ],
    "answer": 3,
    "explanation": "الـ parameter هو المتغير في التعريف، والـ argument هي القيمة الفعلية الممرَّرة عند الاستدعاء."
  },
  {
    "id": "java-05-005",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static void show() { System.out.print(\"A\"); }\n  public static void main(String[] args) {\n    show();\n    System.out.print(\"B\");\n    show();\n  }\n}",
    "options": [
      "AAB",
      "ABB",
      "BAB",
      "ABA"
    ],
    "answer": 3,
    "explanation": "يُنفَّذ الاستدعاء الأول فيطبع A، ثم B، ثم الاستدعاء الثاني فيطبع A."
  },
  {
    "id": "java-05-006",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "ما الذي يتكوّن منه توقيع الـ method (method signature) في Java؟",
    "options": [
      "الاسم وأنواع الـ parameters وترتيبها",
      "الاسم ونوع الإرجاع فقط",
      "الاسم وأسماء الـ parameters",
      "نوع الإرجاع وأسماء الـ parameters"
    ],
    "answer": 0,
    "explanation": "التوقيع هو الاسم مع أنواع الـ parameters بترتيبها؛ لا يشمل نوع الإرجاع ولا أسماء الـ parameters."
  },
  {
    "id": "java-05-007",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "ما المقصود بـ method overloading؟",
    "options": [
      "استدعاء الـ method نفسها مرات كثيرة",
      "تعريف method داخل method أخرى",
      "تغيير اسم الـ method عند كل استدعاء",
      "تعريف أكثر من method بالاسم نفسه مع اختلاف الـ parameters"
    ],
    "answer": 3,
    "explanation": "الـ overloading يسمح بالاسم نفسه بشرط اختلاف عدد الـ parameters أو أنواعها أو ترتيبها."
  },
  {
    "id": "java-05-008",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "أي زوج يمثّل overloading صحيحاً؟",
    "options": [
      "int sum(int a) و int sum(int b)",
      "int sum(int a) و double sum(int a)",
      "int sum(int a, int b) و int sum(int a, int b, int c)",
      "void sum() و void sum()"
    ],
    "answer": 2,
    "explanation": "اختلاف عدد الـ parameters يجعل التوقيعين مختلفين، فيصح الـ overloading."
  },
  {
    "id": "java-05-009",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static String kind(int x) { return \"int\"; }\n  static String kind(String x) { return \"String\"; }\n  public static void main(String[] args) {\n    System.out.println(kind(\"hi\"));\n  }\n}",
    "options": [
      "String",
      "int",
      "hi",
      "خطأ تجميع (compile error)"
    ],
    "answer": 0,
    "explanation": "يُختار الـ overload الذي يطابق نوع الـ argument، وهو String هنا."
  },
  {
    "id": "java-05-010",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "سؤال عن خطأ تجميع (compile error): لماذا لا يُترجم الكود؟",
    "code": "class Main {\n  static int value() { return 1; }\n  static double value() { return 1.0; }\n  public static void main(String[] args) {}\n}",
    "options": [
      "لأن اسم الـ method قصير",
      "لأن main فارغة",
      "لأن اختلاف نوع الإرجاع وحده لا يكفي للـ overloading",
      "لأن double لا تُستخدم كنوع إرجاع"
    ],
    "answer": 2,
    "explanation": "التوقيعان متطابقان (الاسم بلا parameters)، ونوع الإرجاع ليس جزءاً من التوقيع."
  },
  {
    "id": "java-05-011",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static int f() {\n    System.out.print(\"X\");\n    return 7;\n    // نهاية الـ method\n  }\n  public static void main(String[] args) {\n    System.out.println(f());\n  }\n}",
    "options": [
      "7X",
      "X",
      "X7",
      "7"
    ],
    "answer": 2,
    "explanation": "عند استدعاء f تُطبع X ثم تُعاد 7 فتُطبع بعدها مباشرة."
  },
  {
    "id": "java-05-012",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "أين يمكن استخدام متغير محلي (local variable) عُرّف داخل method؟",
    "options": [
      "داخل الـ method نفسها فقط، بعد تعريفه",
      "في أي method أخرى في الـ class",
      "في كل الـ classes في البرنامج",
      "قبل تعريفه داخل الـ method نفسها"
    ],
    "answer": 0,
    "explanation": "نطاق (scope) المتغير المحلي هو الكتلة التي عُرّف فيها، ويبدأ من موضع تعريفه."
  },
  {
    "id": "java-05-013",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static void change(int x) { x = 99; }\n  public static void main(String[] args) {\n    int n = 5;\n    change(n);\n    System.out.println(n);\n  }\n}",
    "options": [
      "99",
      "5",
      "0",
      "خطأ تجميع (compile error)"
    ],
    "answer": 1,
    "explanation": "Java تمرّر القيم البدائية بالنسخ (pass by value)، فتعديل x لا يؤثر في n."
  },
  {
    "id": "java-05-014",
    "topic": "Methods and overloading",
    "difficulty": "easy",
    "question": "عند استدعاء method لها parameters من أنواع مختلفة، ما القاعدة؟",
    "options": [
      "الترتيب لا يهم ما دامت الأنواع موجودة",
      "يجب مطابقة ترتيب الـ arguments وأنواعها مع الـ parameters",
      "يمكن تمرير arguments أكثر من الـ parameters دائماً",
      "تُرتَّب الـ arguments تلقائياً حسب النوع"
    ],
    "answer": 1,
    "explanation": "المطابقة موضعية: كل argument يقابل الـ parameter في الموضع نفسه ونوعاً متوافقاً معه."
  },
  {
    "id": "java-05-015",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static String m(long x) { return \"long\"; }\n  static String m(double x) { return \"double\"; }\n  public static void main(String[] args) {\n    System.out.println(m(5));\n  }\n}",
    "options": [
      "double",
      "long",
      "int",
      "خطأ تجميع (compile error)"
    ],
    "answer": 1,
    "explanation": "الـ int يُوسَّع (widening) إلى long أو double، ويُختار الأقرب والأكثر تحديداً وهو long."
  },
  {
    "id": "java-05-016",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static String m(int x) { return \"int\"; }\n  static String m(long x) { return \"long\"; }\n  public static void main(String[] args) {\n    System.out.println(m('A'));\n  }\n}",
    "options": [
      "long",
      "char",
      "int",
      "خطأ تجميع (compile error)"
    ],
    "answer": 2,
    "explanation": "الـ char يُوسَّع إلى int قبل long، فيُختار overload الـ int بوصفه الأكثر تحديداً."
  },
  {
    "id": "java-05-017",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "سؤال عن خطأ تجميع (compile error): ما سبب عدم ترجمة الاستدعاء m(1, 2)؟",
    "code": "class Main {\n  static void m(int a, long b) {}\n  static void m(long a, int b) {}\n  public static void main(String[] args) { m(1, 2); }\n}",
    "options": [
      "لأن 1 و 2 من نوع double",
      "لأن الـ method لا تُعيد قيمة",
      "لأن main لا تستطيع استدعاء methods",
      "الاستدعاء غامض (ambiguous) لأن كلا الـ overloadين قابل للتطبيق ولا أحدهما أكثر تحديداً"
    ],
    "answer": 3,
    "explanation": "كل overload يحتاج توسيعاً في موضع مختلف، فلا يوجد فائز واضح ويحدث خطأ تجميع."
  },
  {
    "id": "java-05-018",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "سؤال عن خطأ تجميع (compile error): ما الخطأ في تعريف الـ method؟",
    "code": "class Main {\n  static void log(String... parts, int level) {}\n  public static void main(String[] args) {}\n}",
    "options": [
      "الـ varargs لا يقبل String",
      "اسم parts غير صالح",
      "الـ varargs يجب أن يكون آخر parameter",
      "لا يمكن أن يكون للـ method أكثر من parameter"
    ],
    "answer": 2,
    "explanation": "صيغة varargs هي Type... name ويجب أن تكون في الموضع الأخير، وبحد أقصى واحد."
  },
  {
    "id": "java-05-019",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static int total(int... nums) {\n    int s = 0;\n    for (int n : nums) s += n;\n    return s;\n  }\n  public static void main(String[] args) {\n    System.out.println(total() + \" \" + total(1, 2, 3));\n  }\n}",
    "options": [
      "6 0",
      "0 3",
      "0 6",
      "خطأ تجميع (compile error)"
    ],
    "answer": 2,
    "explanation": "الـ varargs يقبل صفراً من الـ arguments فيكون المجموع 0، ويقبل ثلاثة مجموعها 6."
  },
  {
    "id": "java-05-020",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "ما الدور الأساسي لحالة الأساس (base case) في الـ recursion؟",
    "options": [
      "إيقاف الاستدعاءات المتكررة عند تحقق شرط معين",
      "تسريع البرنامج دائماً",
      "تحويل الـ method إلى static",
      "منع استخدام return"
    ],
    "answer": 0,
    "explanation": "بدون base case تستمر الاستدعاءات حتى يمتلئ الـ stack ويحدث StackOverflowError."
  },
  {
    "id": "java-05-021",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static int fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n  }\n  public static void main(String[] args) {\n    System.out.println(fact(5));\n  }\n}",
    "options": [
      "120",
      "60",
      "25",
      "15"
    ],
    "answer": 0,
    "explanation": "fact(5) = 5×4×3×2×1 = 120."
  },
  {
    "id": "java-05-022",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "سؤال عن خطأ تجميع (compile error): لماذا لا يُترجم الكود؟",
    "code": "class Main {\n  static int sign(int n) {\n    if (n > 0) return 1;\n    else if (n < 0) return -1;\n  }\n  public static void main(String[] args) {}\n}",
    "options": [
      "لأن مسار n == 0 لا يُعيد قيمة رغم أن نوع الإرجاع int",
      "لأن else if غير مسموحة",
      "لأن المقارنة مع 0 ممنوعة",
      "لأن الـ method يجب أن تكون void"
    ],
    "answer": 0,
    "explanation": "كل مسارات التنفيذ في method ذات نوع إرجاع يجب أن تنتهي بـ return من النوع المناسب."
  },
  {
    "id": "java-05-023",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "سؤال عن خطأ تجميع (compile error): ما سبب الخطأ؟",
    "code": "class Main {\n  static int f() {\n    return 1;\n    System.out.println(\"done\");\n  }\n  public static void main(String[] args) {}\n}",
    "options": [
      "عبارة الطباعة غير قابلة للوصول (unreachable code) بعد return",
      "لأن return لا تقبل أرقاماً",
      "لأن println تحتاج import",
      "لأن f يجب أن تقبل parameter"
    ],
    "answer": 0,
    "explanation": "return تنهي الـ method فوراً، وJava ترفض العبارات التي يستحيل الوصول إليها."
  },
  {
    "id": "java-05-024",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static void bump(int[] a) { a[0]++; }\n  public static void main(String[] args) {\n    int[] nums = {10, 20};\n    bump(nums);\n    System.out.println(nums[0]);\n  }\n}",
    "options": [
      "10",
      "11",
      "20",
      "21"
    ],
    "answer": 1,
    "explanation": "يُمرَّر مرجع المصفوفة بالقيمة، فيشير الـ parameter إلى المصفوفة نفسها ويظهر تعديل عنصرها عند المستدعي."
  },
  {
    "id": "java-05-025",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static String m(Object o) { return \"Object\"; }\n  static String m(String s) { return \"String\"; }\n  public static void main(String[] args) {\n    System.out.println(m(\"text\"));\n  }\n}",
    "options": [
      "String",
      "Object",
      "text",
      "خطأ تجميع (compile error)"
    ],
    "answer": 0,
    "explanation": "String نوع فرعي من Object، فيُختار الـ overload الأكثر تحديداً وهو String."
  },
  {
    "id": "java-05-026",
    "topic": "Methods and overloading",
    "difficulty": "medium",
    "question": "سؤال عن خطأ تجميع (compile error): ما الخطأ؟",
    "code": "class Main {\n  static void set(final int x) { x = 10; }\n  public static void main(String[] args) { set(3); }\n}",
    "options": [
      "الـ final لا تُستخدم مع parameters",
      "الاستدعاء set(3) يحتاج قيمة إرجاع",
      "لا يمكن إعادة إسناد قيمة إلى parameter مُعلَن final",
      "الـ method يجب أن تُعيد int"
    ],
    "answer": 2,
    "explanation": "الـ parameter الـ final يُقرأ فقط ولا يُعاد إسناده داخل الـ method."
  },
  {
    "id": "java-05-027",
    "topic": "Methods and overloading",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static String m(long x) { return \"long\"; }\n  static String m(Integer x) { return \"Integer\"; }\n  public static void main(String[] args) {\n    System.out.println(m(5));\n  }\n}",
    "options": [
      "Integer",
      "int",
      "خطأ تجميع (compile error)",
      "long"
    ],
    "answer": 3,
    "explanation": "يبحث المترجم أولاً عن مطابقة بالتوسيع دون boxing، فيجد long قبل اللجوء إلى Integer."
  },
  {
    "id": "java-05-028",
    "topic": "Methods and overloading",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static String m(Integer x) { return \"Integer\"; }\n  static String m(int... x) { return \"varargs\"; }\n  public static void main(String[] args) {\n    System.out.println(m(5));\n  }\n}",
    "options": [
      "varargs",
      "int",
      "خطأ تجميع (compile error)",
      "Integer"
    ],
    "answer": 3,
    "explanation": "المطابقة بالـ boxing تسبق المطابقة بالـ varargs في مراحل اختيار الـ overload."
  },
  {
    "id": "java-05-029",
    "topic": "Methods and overloading",
    "difficulty": "hard",
    "question": "سؤال عن خطأ تجميع (compile error): لماذا يفشل الاستدعاء m(null)؟",
    "code": "class Main {\n  static void m(String s) {}\n  static void m(Integer i) {}\n  public static void main(String[] args) { m(null); }\n}",
    "options": [
      "لأن null لا يُمرَّر أبداً كـ argument",
      "لأن String و Integer نوعان بدائيان",
      "لأن الـ method لا تُعيد قيمة",
      "لأن null يناسب النوعين ولا علاقة وراثة بينهما، فالاستدعاء غامض"
    ],
    "answer": 3,
    "explanation": "عند غياب overload أكثر تحديداً من الآخر يرفض المترجم الاستدعاء الغامض."
  },
  {
    "id": "java-05-030",
    "topic": "Methods and overloading",
    "difficulty": "hard",
    "question": "ماذا يحدث عند استدعاء f(3) في هذا البرنامج؟",
    "code": "class Main {\n  static int f(int n) { return f(n + 1); }\n  public static void main(String[] args) {\n    System.out.println(f(3));\n  }\n}",
    "options": [
      "يحدث StackOverflowError لغياب حالة أساس توقف الـ recursion",
      "يُطبع 3",
      "يُطبع 0",
      "خطأ تجميع (compile error)"
    ],
    "answer": 0,
    "explanation": "كل استدعاء يضيف إطاراً جديداً إلى الـ stack دون توقف حتى يمتلئ."
  },
  {
    "id": "java-05-031",
    "topic": "Methods and overloading",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static String m(int a, int b) { return \"fixed\"; }\n  static String m(int... a) { return \"varargs\"; }\n  public static void main(String[] args) {\n    System.out.println(m(1, 2));\n  }\n}",
    "options": [
      "varargs",
      "fixed",
      "خطأ تجميع (compile error)",
      "int"
    ],
    "answer": 1,
    "explanation": "المطابقة بعدد ثابت من الـ parameters تسبق مطابقة الـ varargs."
  },
  {
    "id": "java-05-032",
    "topic": "Methods and overloading",
    "difficulty": "hard",
    "question": "سؤال عن خطأ تجميع (compile error): لماذا لا يُترجم الاستدعاء m(5)؟",
    "code": "class Main {\n  static void m(Long x) {}\n  public static void main(String[] args) { m(5); }\n}",
    "options": [
      "لأن Long نوع بدائي",
      "لأن الرقم 5 أكبر من مدى Long",
      "لأن الـ method يجب أن تكون public",
      "لأن Java لا تجمع بين التوسيع (int إلى long) والـ boxing (long إلى Long) في تحويل واحد"
    ],
    "answer": 3,
    "explanation": "التحويل المسموح هو boxing ثم توسيع مرجعي، لا توسيع بدائي ثم boxing."
  },
  {
    "id": "java-05-033",
    "topic": "Methods and overloading",
    "difficulty": "hard",
    "question": "سؤال عن خطأ تجميع (compile error): ما سبب رفض التعريفين معاً؟",
    "code": "class Main {\n  static void m(int[] a) {}\n  static void m(int... a) {}\n  public static void main(String[] args) {}\n}",
    "options": [
      "لأن int... يُترجم داخلياً إلى int[] فيتطابق التوقيعان",
      "لأن المصفوفات لا تُمرَّر إلى methods",
      "لأن اسم a مكرر",
      "لأن الـ varargs يحتاج نوع إرجاع"
    ],
    "answer": 0,
    "explanation": "الـ varargs هو في الحقيقة مصفوفة، فلا يميّز توقيعاً عن parameter من نوع المصفوفة نفسها."
  },
  {
    "id": "java-05-034",
    "topic": "Methods and overloading",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static void replace(int[] a) { a = new int[] {9, 9}; }\n  public static void main(String[] args) {\n    int[] nums = {1, 2};\n    replace(nums);\n    System.out.println(nums[0]);\n  }\n}",
    "options": [
      "1",
      "9",
      "2",
      "0"
    ],
    "answer": 0,
    "explanation": "إعادة إسناد الـ parameter تغيّر النسخة المحلية من المرجع فقط، ولا تمس مرجع المستدعي."
  },
  {
    "id": "java-05-035",
    "topic": "Methods and overloading",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  static int gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n  }\n  public static void main(String[] args) {\n    System.out.println(gcd(48, 18));\n  }\n}",
    "options": [
      "12",
      "3",
      "6",
      "18"
    ],
    "answer": 2,
    "explanation": "gcd(48,18) = gcd(18,12) = gcd(12,6) = gcd(6,0) = 6."
  },
  {
    "id": "java-06-001",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "أي تعريف ينشئ متغير مصفوفة أعداد صحيحة بالصيغة المفضلة في Java؟",
    "options": [
      "int scores[]; فقط هي الصيغة الصحيحة",
      "array<int> scores;",
      "int scores = new int;",
      "int[] scores;"
    ],
    "answer": 3,
    "explanation": "الصيغة int[] scores هي المفضلة لأن [] جزء من النوع؛ والصيغة الأخرى صحيحة نحوياً لكنها أقل وضوحاً."
  },
  {
    "id": "java-06-002",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[] a = new int[3];\n    System.out.println(a[0] + \" \" + a.length);\n  }\n}",
    "options": [
      "3 0",
      "null 3",
      "0 3",
      "0 0"
    ],
    "answer": 2,
    "explanation": "عناصر int الجديدة قيمتها الافتراضية 0، وطول المصفوفة 3."
  },
  {
    "id": "java-06-003",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "كيف نحصل على عدد عناصر المصفوفة a؟",
    "options": [
      "a.length()",
      "a.size()",
      "length(a)",
      "a.length"
    ],
    "answer": 3,
    "explanation": "length خاصية (field) في المصفوفة وليست method، فلا تُستخدم معها أقواس."
  },
  {
    "id": "java-06-004",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "مصفوفة طولها 5، ما فهارس (indexes) عناصرها الصالحة؟",
    "options": [
      "من 1 إلى 5",
      "من 0 إلى 5",
      "من 0 إلى 4",
      "من 1 إلى 4"
    ],
    "answer": 2,
    "explanation": "الفهرسة تبدأ من 0، وآخر فهرس صالح هو length - 1."
  },
  {
    "id": "java-06-005",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3};\n    System.out.println(a[3]);\n  }\n}",
    "options": [
      "يُطبع 3",
      "يُطبع 0",
      "خطأ تجميع (compile error)",
      "يحدث ArrayIndexOutOfBoundsException"
    ],
    "answer": 3,
    "explanation": "الفهرس 3 خارج النطاق 0..2، فيُرمى استثناء وقت التشغيل."
  },
  {
    "id": "java-06-006",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    String[] names = {\"Ali\", \"Mona\", \"Omar\"};\n    System.out.println(names.length + \" \" + names[1]);\n  }\n}",
    "options": [
      "3 Mona",
      "2 Mona",
      "3 Ali",
      "3 Omar"
    ],
    "answer": 0,
    "explanation": "المصفوفة فيها 3 عناصر، والعنصر ذو الفهرس 1 هو Mona."
  },
  {
    "id": "java-06-007",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما القيمة الافتراضية لعناصر مصفوفة String جديدة؟",
    "options": [
      "سلسلة فارغة \"\"",
      "القيمة 0",
      "null",
      "مسافة واحدة"
    ],
    "answer": 2,
    "explanation": "عناصر الأنواع المرجعية تُهيَّأ افتراضياً بـ null."
  },
  {
    "id": "java-06-008",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    boolean[] flags = new boolean[2];\n    System.out.println(flags[0] + \" \" + flags[1]);\n  }\n}",
    "options": [
      "true true",
      "false true",
      "false false",
      "null null"
    ],
    "answer": 2,
    "explanation": "القيمة الافتراضية لعناصر boolean هي false."
  },
  {
    "id": "java-06-009",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[] a = {5, 6, 7};\n    a[1] = 60;\n    System.out.println(a[0] + a[1] + a[2]);\n  }\n}",
    "options": [
      "18",
      "67",
      "72",
      "60"
    ],
    "answer": 2,
    "explanation": "بعد الإسناد تصبح العناصر 5 و60 و7 ومجموعها 72."
  },
  {
    "id": "java-06-010",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[] a = {2, 4, 6};\n    int sum = 0;\n    for (int x : a) sum += x;\n    System.out.println(sum);\n  }\n}",
    "options": [
      "6",
      "12",
      "24",
      "246"
    ],
    "answer": 1,
    "explanation": "حلقة for-each تمر على كل عنصر، والمجموع 2+4+6 = 12."
  },
  {
    "id": "java-06-011",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ماذا تمثل المصفوفة ثنائية الأبعاد int[][] في Java؟",
    "options": [
      "مصفوفة واحدة مسطحة دائماً بطول ثابت للصفوف",
      "نوعاً بدائياً خاصاً",
      "مصفوفة عناصرها مصفوفات int[]",
      "قائمة ديناميكية تتسع تلقائياً"
    ],
    "answer": 2,
    "explanation": "المصفوفة متعددة الأبعاد في Java هي مصفوفة من المصفوفات، لذا قد تختلف أطوال الصفوف."
  },
  {
    "id": "java-06-012",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3};\n    System.out.println(Arrays.toString(a));\n  }\n}",
    "options": [
      "123",
      "{1, 2, 3}",
      "1 2 3",
      "[1, 2, 3]"
    ],
    "answer": 3,
    "explanation": "Arrays.toString تطبع العناصر بين قوسين مربعين مفصولة بفواصل."
  },
  {
    "id": "java-06-013",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "بعد إنشاء مصفوفة بطول 4، هل يمكن تغيير طولها لاحقاً؟",
    "options": [
      "نعم، بخاصية length",
      "نعم، بإضافة عناصر بـ add",
      "لا، طول المصفوفة ثابت؛ يلزم إنشاء مصفوفة جديدة لطول مختلف",
      "نعم، تلقائياً عند الإسناد لفهرس أكبر"
    ],
    "answer": 2,
    "explanation": "المصفوفات ثابتة الحجم؛ الأدوات مثل Arrays.copyOf تنشئ مصفوفة جديدة."
  },
  {
    "id": "java-06-014",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما التعبير الذي يصل إلى آخر عنصر في المصفوفة a؟",
    "options": [
      "a[a.length]",
      "a[last]",
      "a[-1]",
      "a[a.length - 1]"
    ],
    "answer": 3,
    "explanation": "آخر فهرس صالح هو length - 1 لأن الفهرسة تبدأ من صفر."
  },
  {
    "id": "java-06-015",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3};\n    int[] b = a;\n    b[0] = 99;\n    System.out.println(a[0]);\n  }\n}",
    "options": [
      "1",
      "99",
      "3",
      "0"
    ],
    "answer": 1,
    "explanation": "الإسناد b = a ينسخ المرجع، فيشير المتغيران إلى المصفوفة نفسها."
  },
  {
    "id": "java-06-016",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3};\n    int[] b = a.clone();\n    b[0] = 99;\n    System.out.println(a[0] + \" \" + b[0]);\n  }\n}",
    "options": [
      "99 99",
      "1 99",
      "1 1",
      "99 1"
    ],
    "answer": 1,
    "explanation": "clone تنشئ مصفوفة جديدة مستقلة لعناصر النوع البدائي."
  },
  {
    "id": "java-06-017",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3};\n    System.out.println(Arrays.toString(Arrays.copyOf(a, 5)));\n  }\n}",
    "options": [
      "[1, 2, 3, 0, 0]",
      "[1, 2, 3]",
      "[1, 2, 3, null, null]",
      "[0, 0, 1, 2, 3]"
    ],
    "answer": 0,
    "explanation": "copyOf بطول أكبر تنسخ العناصر وتملأ الباقي بالقيمة الافتراضية 0."
  },
  {
    "id": "java-06-018",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    int[] a = {5, 2, 8, 1};\n    Arrays.sort(a);\n    System.out.println(Arrays.toString(a));\n  }\n}",
    "options": [
      "[8, 5, 2, 1]",
      "[1, 2, 5, 8]",
      "[5, 2, 8, 1]",
      "[1, 2, 8, 5]"
    ],
    "answer": 1,
    "explanation": "Arrays.sort ترتب المصفوفة نفسها تصاعدياً في مكانها."
  },
  {
    "id": "java-06-019",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما الشرط الأساسي قبل استخدام Arrays.binarySearch؟",
    "options": [
      "أن تكون المصفوفة فارغة",
      "أن تكون المصفوفة مرتبة وفق الترتيب المستخدم في البحث",
      "أن تكون العناصر فريدة حتماً",
      "أن يكون الطول عدداً زوجياً"
    ],
    "answer": 1,
    "explanation": "البحث الثنائي يعتمد على الترتيب، ونتائجه غير مضمونة على مصفوفة غير مرتبة."
  },
  {
    "id": "java-06-020",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    int[] a = {1, 2};\n    int[] b = {1, 2};\n    System.out.println((a == b) + \" \" + Arrays.equals(a, b));\n  }\n}",
    "options": [
      "false true",
      "true true",
      "false false",
      "true false"
    ],
    "answer": 0,
    "explanation": "== تقارن المرجعين فتختلف، بينما Arrays.equals تقارن المحتوى فتتساوى."
  },
  {
    "id": "java-06-021",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[][] m = {{1, 2, 3}, {4}, {5, 6}};\n    System.out.println(m.length + \" \" + m[1].length);\n  }\n}",
    "options": [
      "3 3",
      "1 3",
      "3 1",
      "6 1"
    ],
    "answer": 2,
    "explanation": "المصفوفة الخارجية فيها 3 صفوف، والصف الثاني فيه عنصر واحد؛ هذه مصفوفة مسننة (jagged)."
  },
  {
    "id": "java-06-022",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[][] m = {{1, 2}, {3, 4, 5}};\n    int sum = 0;\n    for (int[] row : m)\n      for (int x : row) sum += x;\n    System.out.println(sum);\n  }\n}",
    "options": [
      "10",
      "15",
      "9",
      "20"
    ],
    "answer": 1,
    "explanation": "مجموع كل العناصر 1+2+3+4+5 = 15."
  },
  {
    "id": "java-06-023",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    int[] a = {3, 1, 2};\n    Arrays.sort(a, 0, 2);\n    System.out.println(Arrays.toString(a));\n  }\n}",
    "options": [
      "[1, 3, 2]",
      "[1, 2, 3]",
      "[3, 1, 2]",
      "[2, 3, 1]"
    ],
    "answer": 0,
    "explanation": "الفرز بالمدى [0, 2) يرتب أول عنصرين فقط ويترك الثالث كما هو."
  },
  {
    "id": "java-06-024",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    int[] a = new int[5];\n    Arrays.fill(a, 1, 4, 9);\n    System.out.println(Arrays.toString(a));\n  }\n}",
    "options": [
      "[0, 9, 9, 9, 0]",
      "[9, 9, 9, 9, 0]",
      "[0, 9, 9, 9, 9]",
      "[9, 9, 9, 0, 0]"
    ],
    "answer": 0,
    "explanation": "fill بالمدى [1, 4) تملأ الفهارس 1 و2 و3 فقط؛ الحد الأخير مستبعَد."
  },
  {
    "id": "java-06-025",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[] src = {10, 20, 30, 40};\n    int[] dst = new int[4];\n    System.arraycopy(src, 1, dst, 2, 2);\n    System.out.println(dst[0] + \" \" + dst[2] + \" \" + dst[3]);\n  }\n}",
    "options": [
      "10 20 30",
      "0 20 30",
      "0 10 20",
      "0 30 40"
    ],
    "answer": 1,
    "explanation": "تُنسخ عنصران من src بدءاً من الفهرس 1 إلى dst بدءاً من الفهرس 2."
  },
  {
    "id": "java-06-026",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[] a = {4, 9, 2, 7};\n    int max = a[0];\n    for (int x : a) if (x > max) max = x;\n    System.out.println(max);\n  }\n}",
    "options": [
      "7",
      "9",
      "4",
      "2"
    ],
    "answer": 1,
    "explanation": "تتتبع الحلقة أكبر قيمة مرئية حتى النهاية وهي 9."
  },
  {
    "id": "java-06-027",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    int[][] a = {{1, 2}, {3}};\n    int[][] b = {{1, 2}, {3}};\n    System.out.println(Arrays.equals(a, b) + \" \" + Arrays.deepEquals(a, b));\n  }\n}",
    "options": [
      "true true",
      "false false",
      "false true",
      "true false"
    ],
    "answer": 2,
    "explanation": "equals تقارن الصفوف بالمرجع فتختلف، بينما deepEquals تقارن المحتوى المتداخل."
  },
  {
    "id": "java-06-028",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[][] a = {{1, 2}, {3, 4}};\n    int[][] b = a.clone();\n    b[0][0] = 99;\n    System.out.println(a[0][0]);\n  }\n}",
    "options": [
      "99",
      "1",
      "3",
      "0"
    ],
    "answer": 0,
    "explanation": "استنساخ مصفوفة ثنائية نسخ سطحي (shallow): تُنسخ مراجع الصفوف لا الصفوف نفسها."
  },
  {
    "id": "java-06-029",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    int[] a = {10, 20, 30, 40};\n    System.out.println(Arrays.binarySearch(a, 25));\n  }\n}",
    "options": [
      "-2",
      "-3",
      "2",
      "-1"
    ],
    "answer": 1,
    "explanation": "القيمة 25 تُدرج عند الفهرس 2، وقيمة الإرجاع عند الغياب هي -(2) - 1 = -3."
  },
  {
    "id": "java-06-030",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    String[] a = {\"banana\", \"Apple\", \"cherry\"};\n    Arrays.sort(a);\n    System.out.println(Arrays.toString(a));\n  }\n}",
    "options": [
      "[banana, Apple, cherry]",
      "[Apple, cherry, banana]",
      "[cherry, banana, Apple]",
      "[Apple, banana, cherry]"
    ],
    "answer": 3,
    "explanation": "الترتيب الطبيعي للـ String معجمي حسب قيم Unicode، والحروف الكبيرة تسبق الصغيرة."
  },
  {
    "id": "java-06-031",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ماذا يحدث عند تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    Object[] a = new String[2];\n    a[0] = 42;\n    System.out.println(a[0]);\n  }\n}",
    "options": [
      "يُطبع 42",
      "خطأ تجميع (compile error)",
      "يُطبع null",
      "يحدث ArrayStoreException وقت التشغيل"
    ],
    "answer": 3,
    "explanation": "المصفوفة فعلياً String[]، وإسناد Integer إليها يفشل وقت التشغيل رغم قبوله عند التجميع."
  },
  {
    "id": "java-06-032",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    int[] a = {10, 20, 30, 40, 50};\n    System.out.println(Arrays.toString(Arrays.copyOfRange(a, 1, 4)));\n  }\n}",
    "options": [
      "[20, 30, 40, 50]",
      "[20, 30, 40]",
      "[10, 20, 30]",
      "[30, 40, 50]"
    ],
    "answer": 1,
    "explanation": "copyOfRange تنسخ المدى [1, 4) أي الفهارس 1 و2 و3."
  },
  {
    "id": "java-06-033",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ماذا يحدث عند تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    int[][] m = new int[3][];\n    System.out.println(m[0].length);\n  }\n}",
    "options": [
      "يُطبع 0",
      "يُطبع 3",
      "يحدث NullPointerException لأن الصفوف لم تُنشأ بعد",
      "خطأ تجميع (compile error)"
    ],
    "answer": 2,
    "explanation": "new int[3][] تنشئ المصفوفة الخارجية فقط، وصفوفها null حتى تُهيَّأ."
  },
  {
    "id": "java-06-034",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3};\n    int[] b = {1, 2, 4};\n    System.out.println(Arrays.compare(a, b) < 0);\n  }\n}",
    "options": [
      "false",
      "خطأ تجميع (compile error)",
      "true",
      "يحدث استثناء وقت التشغيل"
    ],
    "answer": 2,
    "explanation": "المقارنة المعجمية تجد 3 أصغر من 4 عند أول اختلاف، فتكون النتيجة سالبة."
  },
  {
    "id": "java-06-035",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "import java.util.Arrays;\nclass Main {\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3, 4, 5};\n    for (int i = 1; i < a.length - 1; i++) a[i] = a[i + 1];\n    System.out.println(Arrays.toString(a));\n  }\n}",
    "options": [
      "[1, 3, 4, 5, 0]",
      "[1, 3, 4, 5, 5]",
      "[1, 2, 4, 5, 5]",
      "[2, 3, 4, 5, 5]"
    ],
    "answer": 1,
    "explanation": "الإزاحة لليسار من الفهرس 1 تحذف القيمة 2 منطقياً ويبقى آخر عنصر مكرراً."
  },
  {
    "id": "java-07-001",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما معنى أن String غير قابلة للتغيير (immutable)؟",
    "options": [
      "لا يمكن تعديل محتواها بعد إنشائها؛ العمليات تنشئ String جديدة",
      "لا يمكن قراءتها بعد إنشائها",
      "طولها ثابت عند 16 حرفاً",
      "لا يمكن مقارنتها بغيرها"
    ],
    "answer": 0,
    "explanation": "كل عملية تبدو معدِّلة مثل toUpperCase تُعيد كائناً جديداً وتترك الأصل كما هو."
  },
  {
    "id": "java-07-002",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Java\".length());\n  }\n}",
    "options": [
      "3",
      "5",
      "4",
      "خطأ تجميع (compile error)"
    ],
    "answer": 2,
    "explanation": "length() في String method تُعيد عدد الأحرف وهو 4."
  },
  {
    "id": "java-07-003",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello\".charAt(1));\n  }\n}",
    "options": [
      "H",
      "l",
      "e",
      "o"
    ],
    "answer": 2,
    "explanation": "الفهرسة تبدأ من 0، فالحرف ذو الفهرس 1 هو e."
  },
  {
    "id": "java-07-004",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    String s = \"Ja\" + \"va\";\n    System.out.println(s + \" \" + s.length());\n  }\n}",
    "options": [
      "Ja va 5",
      "Java 4",
      "Java 2",
      "vaJa 4"
    ],
    "answer": 1,
    "explanation": "عامل + يدمج السلسلتين في Java وطولها 4."
  },
  {
    "id": "java-07-005",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "لماذا تُفضَّل equals على == لمقارنة محتوى String؟",
    "options": [
      "لأن == لا تعمل مع String إطلاقاً",
      "لأن equals تقارن الأحرف، بينما == تقارن المرجعين",
      "لأن equals أسرع دائماً",
      "لأن == تقارن الطول فقط"
    ],
    "answer": 1,
    "explanation": "قد تتساوى سلسلتان في المحتوى وتختلفا في المرجع، فتكون == خاطئة و equals صحيحة."
  },
  {
    "id": "java-07-006",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"programming\".substring(3));\n  }\n}",
    "options": [
      "rogramming",
      "gramming",
      "programming",
      "pro"
    ],
    "answer": 1,
    "explanation": "substring(3) تبدأ من الفهرس 3 (الحرف g) حتى النهاية."
  },
  {
    "id": "java-07-007",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"banana\".indexOf(\"z\"));\n  }\n}",
    "options": [
      "0",
      "-1",
      "6",
      "يحدث استثناء وقت التشغيل"
    ],
    "answer": 1,
    "explanation": "indexOf تُعيد -1 عندما لا تجد القيمة المطلوبة."
  },
  {
    "id": "java-07-008",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    String s = \"java\";\n    s.toUpperCase();\n    System.out.println(s);\n  }\n}",
    "options": [
      "java",
      "JAVA",
      "Java",
      "خطأ تجميع (compile error)"
    ],
    "answer": 0,
    "explanation": "toUpperCase تُعيد String جديدة أُهملت هنا، وتبقى s الأصلية دون تغيير."
  },
  {
    "id": "java-07-009",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"[\" + \"  hi  \".strip() + \"]\");\n  }\n}",
    "options": [
      "[hi]",
      "[  hi  ]",
      "[hi  ]",
      "[  hi]"
    ],
    "answer": 0,
    "explanation": "strip تزيل المسافات البيضاء من الطرفين."
  },
  {
    "id": "java-07-010",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما الفرق بين isEmpty و isBlank في String؟",
    "options": [
      "هما متطابقتان تماماً",
      "isEmpty تتحقق أن الطول 0، و isBlank تتحقق أن السلسلة فارغة أو كلها مسافات",
      "isBlank تتحقق أن الطول 0 فقط",
      "isEmpty تزيل المسافات من السلسلة"
    ],
    "answer": 1,
    "explanation": "سلسلة من المسافات ليست empty لكنها blank."
  },
  {
    "id": "java-07-011",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما الميزة الأساسية لـ StringBuilder مقارنة بـ String؟",
    "options": [
      "يخزن أرقاماً فقط",
      "محتواه قابل للتعديل في مكانه دون إنشاء كائن جديد كل مرة",
      "لا يمكن طباعته",
      "طوله ثابت دائماً"
    ],
    "answer": 1,
    "explanation": "StringBuilder مصمم لبناء النصوص وتعديلها بكفاءة عبر append وغيرها."
  },
  {
    "id": "java-07-012",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    StringBuilder sb = new StringBuilder(\"Ja\");\n    sb.append(\"va\").append('!');\n    System.out.println(sb);\n  }\n}",
    "options": [
      "Ja",
      "va!",
      "Java!",
      "Java"
    ],
    "answer": 2,
    "explanation": "append تُعيد الـ StringBuilder نفسه، فيمكن تسلسل الاستدعاءات (chaining)."
  },
  {
    "id": "java-07-013",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"cat\".replace('c', 'b'));\n  }\n}",
    "options": [
      "cat",
      "bct",
      "bat",
      "cab"
    ],
    "answer": 2,
    "explanation": "replace تستبدل كل ظهور للحرف c بالحرف b في سلسلة جديدة."
  },
  {
    "id": "java-07-014",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    String s = \"file.txt\";\n    System.out.println(s.startsWith(\"file\") + \" \" + s.endsWith(\".txt\"));\n  }\n}",
    "options": [
      "true false",
      "false true",
      "false false",
      "true true"
    ],
    "answer": 3,
    "explanation": "السلسلة تبدأ بـ file وتنتهي بـ .txt فتكون النتيجتان true."
  },
  {
    "id": "java-07-015",
    "topic": "Strings and StringBuilder",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Java\".equalsIgnoreCase(\"JAVA\"));\n  }\n}",
    "options": [
      "false",
      "خطأ تجميع (compile error)",
      "يحدث استثناء وقت التشغيل",
      "true"
    ],
    "answer": 3,
    "explanation": "equalsIgnoreCase تقارن المحتوى متجاهلة حالة الأحرف."
  },
  {
    "id": "java-07-016",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"abcdef\".substring(1, 4));\n  }\n}",
    "options": [
      "bcde",
      "abc",
      "bcd",
      "cde"
    ],
    "answer": 2,
    "explanation": "substring(begin, end) تشمل begin وتستبعد end، فتأخذ الفهارس 1 و2 و3."
  },
  {
    "id": "java-07-017",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    String s = null;\n    System.out.println(\"value=\" + s);\n  }\n}",
    "options": [
      "value=",
      "يحدث NullPointerException",
      "value=null",
      "value=0"
    ],
    "answer": 2,
    "explanation": "دمج null بعامل + يحوّله إلى النص \"null\" دون استثناء."
  },
  {
    "id": "java-07-018",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    String a = \"hi\";\n    String b = new String(\"hi\");\n    System.out.println((a == b) + \" \" + a.equals(b));\n  }\n}",
    "options": [
      "false true",
      "true true",
      "false false",
      "true false"
    ],
    "answer": 0,
    "explanation": "new String تنشئ كائناً جديداً مختلف المرجع، لكن المحتوى متساوٍ."
  },
  {
    "id": "java-07-019",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    StringBuilder sb = new StringBuilder(\"ac\");\n    sb.insert(1, 'b');\n    System.out.println(sb);\n  }\n}",
    "options": [
      "acb",
      "bac",
      "abc",
      "ab"
    ],
    "answer": 2,
    "explanation": "insert(1, 'b') تُدخل الحرف عند الفهرس 1 قبل c."
  },
  {
    "id": "java-07-020",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    StringBuilder sb = new StringBuilder(\"abcdef\");\n    sb.delete(1, 4);\n    System.out.println(sb);\n  }\n}",
    "options": [
      "aef",
      "adef",
      "abef",
      "af"
    ],
    "answer": 0,
    "explanation": "delete(1, 4) تحذف الفهارس 1 و2 و3؛ الحد الأخير مستبعَد."
  },
  {
    "id": "java-07-021",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    StringBuilder sb = new StringBuilder(\"abc\");\n    System.out.println(sb.reverse());\n  }\n}",
    "options": [
      "abc",
      "acb",
      "cba",
      "bac"
    ],
    "answer": 2,
    "explanation": "reverse تعكس ترتيب الأحرف داخل الـ StringBuilder نفسه."
  },
  {
    "id": "java-07-022",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    StringBuilder sb = new StringBuilder();\n    sb.append(\"abc\");\n    System.out.println(sb.length() + \" \" + sb.capacity());\n  }\n}",
    "options": [
      "16 3",
      "3 3",
      "3 16",
      "16 16"
    ],
    "answer": 2,
    "explanation": "الطول هو عدد الأحرف الحالي 3، والسعة الافتراضية الأولية 16."
  },
  {
    "id": "java-07-023",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    StringBuilder sb = new StringBuilder(\"cat\");\n    sb.setCharAt(0, 'b');\n    System.out.println(sb);\n  }\n}",
    "options": [
      "cat",
      "bct",
      "cab",
      "bat"
    ],
    "answer": 3,
    "explanation": "setCharAt تستبدل الحرف عند الفهرس المحدد داخل الـ builder نفسه."
  },
  {
    "id": "java-07-024",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"apple\".compareTo(\"banana\") < 0);\n  }\n}",
    "options": [
      "false",
      "true",
      "خطأ تجميع (compile error)",
      "يحدث استثناء وقت التشغيل"
    ],
    "answer": 1,
    "explanation": "compareTo تُعيد قيمة سالبة عندما تسبق السلسلة الأولى الثانية معجمياً."
  },
  {
    "id": "java-07-025",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    String[] parts = \"a.b.c\".split(\"\\\\.\");\n    System.out.println(parts.length + \" \" + parts[1]);\n  }\n}",
    "options": [
      "1 a.b.c",
      "3 b",
      "3 a",
      "2 b"
    ],
    "answer": 1,
    "explanation": "split تأخذ تعبيراً نمطياً (regex)، فتُهرَّب النقطة بـ \\\\. لتُعامل حرفياً."
  },
  {
    "id": "java-07-026",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما الفرق بين replace و replaceAll في String؟",
    "options": [
      "replaceAll تستبدل أول ظهور فقط",
      "replace تتعامل مع النص حرفياً، و replaceAll تفسّر الوسيط الأول كـ regex",
      "replace تستخدم regex و replaceAll حرفية",
      "لا فرق بينهما"
    ],
    "answer": 1,
    "explanation": "لذلك تحتاج replaceAll إلى تهريب الرموز الخاصة مثل النقطة والدولار."
  },
  {
    "id": "java-07-027",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(String.format(\"%s=%d\", \"score\", 95));\n  }\n}",
    "options": [
      "score=%d",
      "95=score",
      "%s=95",
      "score=95"
    ],
    "answer": 3,
    "explanation": "String.format تستبدل %s بسلسلة و %d بعدد صحيح بالترتيب."
  },
  {
    "id": "java-07-028",
    "topic": "Strings and StringBuilder",
    "difficulty": "medium",
    "question": "ما الفرق بين Integer.parseInt(\"42\") و String.valueOf(42)؟",
    "options": [
      "الأول يُعيد int قيمته 42، والثاني يُعيد String محتواها \"42\"",
      "كلاهما يُعيد int",
      "كلاهما يُعيد String",
      "الأول يُعيد String والثاني int"
    ],
    "answer": 0,
    "explanation": "parseInt تحوّل نصاً إلى عدد، و valueOf تحوّل قيمة إلى تمثيلها النصي."
  },
  {
    "id": "java-07-029",
    "topic": "Strings and StringBuilder",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    String a = \"Ja\" + \"va\";\n    String b = \"Java\";\n    System.out.println(a == b);\n  }\n}",
    "options": [
      "false",
      "true",
      "خطأ تجميع (compile error)",
      "يحدث استثناء وقت التشغيل"
    ],
    "answer": 1,
    "explanation": "دمج الثوابت النصية يتم وقت التجميع، فتُخزَّن النتيجة في مجمّع السلاسل (string pool) كالحرفية نفسها."
  },
  {
    "id": "java-07-030",
    "topic": "Strings and StringBuilder",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    StringBuilder a = new StringBuilder(\"hi\");\n    StringBuilder b = new StringBuilder(\"hi\");\n    System.out.println(a.equals(b));\n  }\n}",
    "options": [
      "true",
      "خطأ تجميع (compile error)",
      "يحدث استثناء وقت التشغيل",
      "false"
    ],
    "answer": 3,
    "explanation": "StringBuilder لا يتجاوز equals، فتبقى مقارنة هوية (identity) بين كائنين مختلفين."
  },
  {
    "id": "java-07-031",
    "topic": "Strings and StringBuilder",
    "difficulty": "hard",
    "question": "ماذا يحدث عند تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"abc\".substring(2, 1));\n  }\n}",
    "options": [
      "يُطبع bc",
      "يُطبع سلسلة فارغة",
      "خطأ تجميع (compile error)",
      "يحدث StringIndexOutOfBoundsException لأن begin أكبر من end"
    ],
    "answer": 3,
    "explanation": "يجب أن يكون begin أصغر من end أو مساوياً له وضمن حدود السلسلة."
  },
  {
    "id": "java-07-032",
    "topic": "Strings and StringBuilder",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"[\" + \"ab\".repeat(0) + \"]\" + \"ab\".repeat(3));\n  }\n}",
    "options": [
      "[ab]ababab",
      "[]ababab",
      "[]ab3",
      "يحدث استثناء وقت التشغيل"
    ],
    "answer": 1,
    "explanation": "repeat(0) تُعيد سلسلة فارغة، و repeat(3) تكرر النص ثلاث مرات."
  },
  {
    "id": "java-07-033",
    "topic": "Strings and StringBuilder",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    System.out.println(String.join(\"-\", \"a\", null, \"c\"));\n  }\n}",
    "options": [
      "a--c",
      "يحدث NullPointerException",
      "a-c",
      "a-null-c"
    ],
    "answer": 3,
    "explanation": "String.join تحوّل العنصر null إلى النص \"null\"؛ الـ NullPointerException يحدث لو كان الفاصل نفسه null."
  },
  {
    "id": "java-07-034",
    "topic": "Strings and StringBuilder",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    String s = \"\"\"\n        line1\n        line2\n        \"\"\";\n    System.out.println(s.lines().count());\n  }\n}",
    "options": [
      "2",
      "1",
      "3",
      "خطأ تجميع (compile error)"
    ],
    "answer": 0,
    "explanation": "الكتلة النصية (text block) تحتوي سطرين منتهيين بسطر جديد، و lines().count() تعدّهما 2."
  },
  {
    "id": "java-07-035",
    "topic": "Strings and StringBuilder",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Main {\n  public static void main(String[] args) {\n    StringBuilder sb = new StringBuilder(\"abc\");\n    sb.ensureCapacity(100);\n    System.out.println(sb.capacity() >= 100 && sb.length() == 3);\n  }\n}",
    "options": [
      "false",
      "true",
      "خطأ تجميع (compile error)",
      "يحدث استثناء وقت التشغيل"
    ],
    "answer": 1,
    "explanation": "ensureCapacity تضمن سعة لا تقل عن المطلوب دون تغيير الطول أو المحتوى."
  },
  {
    "id": "java-08-001",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما العلاقة بين class و object في Java؟",
    "options": [
      "الـ class قالب يعرّف الحقول والسلوك، والـ object نسخة منشأة منه",
      "هما الشيء نفسه تماماً",
      "الـ object قالب والـ class نسخة منه",
      "الـ class لا تُستخدم إلا لتعريف متغيرات"
    ],
    "answer": 0,
    "explanation": "من class واحد يمكن إنشاء objects كثيرة لكل منها حالتها الخاصة."
  },
  {
    "id": "java-08-002",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ماذا تفعل كلمة new عند إنشاء object؟",
    "options": [
      "تخصص ذاكرة للكائن الجديد وتستدعي constructor وتُعيد مرجعاً إليه",
      "تنسخ كائناً موجوداً تلقائياً",
      "تحذف الكائن القديم",
      "تحوّل الكائن إلى نوع بدائي"
    ],
    "answer": 0,
    "explanation": "new تنشئ النسخة وتشغّل الـ constructor لتهيئتها."
  },
  {
    "id": "java-08-003",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما الفرق بين field و local variable؟",
    "options": [
      "لا فرق بينهما",
      "المحلي ينتمي للكائن والـ field للـ method",
      "الـ field لا يمكن تغيير قيمته أبداً",
      "الـ field يُعرَّف داخل الـ class وينتمي للكائن، والمحلي داخل method وينتهي بانتهائها"
    ],
    "answer": 3,
    "explanation": "الـ fields تمثل حالة الكائن وتعيش معه، بينما المحليات مؤقتة داخل التنفيذ."
  },
  {
    "id": "java-08-004",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما شرطا تعريف constructor صحيح؟",
    "options": [
      "اسمه مختلف عن الـ class وله نوع إرجاع",
      "اسمه مطابق لاسم الـ class، ولا نوع إرجاع له",
      "يُعرَّف بكلمة constructor قبل اسمه",
      "يجب أن يكون static"
    ],
    "answer": 1,
    "explanation": "غياب نوع الإرجاع هو ما يميّز الـ constructor عن الـ method العادية."
  },
  {
    "id": "java-08-005",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "متى يوفّر المترجم default constructor تلقائياً؟",
    "options": [
      "دائماً حتى مع وجود constructors أخرى",
      "عندما لا يُعرِّف المبرمج أي constructor في الـ class",
      "عندما يكون الـ class فارغاً فقط",
      "عندما تُستخدم كلمة default صراحة فقط"
    ],
    "answer": 1,
    "explanation": "بمجرد تعريف أي constructor يختفي الافتراضي التلقائي."
  },
  {
    "id": "java-08-006",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Point {\n  int x;\n  Point(int x) { this.x = x; }\n}\nclass Main {\n  public static void main(String[] args) {\n    Point p = new Point(7);\n    System.out.println(p.x);\n  }\n}",
    "options": [
      "0",
      "null",
      "7",
      "خطأ تجميع (compile error)"
    ],
    "answer": 2,
    "explanation": "الـ constructor يستقبل 7 ويخزنها في الحقل x."
  },
  {
    "id": "java-08-007",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "لماذا تُستخدم this.x بدل x داخل constructor له parameter بالاسم نفسه؟",
    "options": [
      "لأن x وحدها خطأ نحوي دائماً",
      "لجعل الحقل static",
      "لاستدعاء constructor آخر",
      "للتمييز بين حقل الكائن والـ parameter الذي يحجبه"
    ],
    "answer": 3,
    "explanation": "this تشير إلى الكائن الحالي، فـ this.x هي الحقل و x هي الـ parameter."
  },
  {
    "id": "java-08-008",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Counter {\n  int n = 0;\n  void inc() { n++; }\n}\nclass Main {\n  public static void main(String[] args) {\n    Counter c = new Counter();\n    c.inc();\n    c.inc();\n    System.out.println(c.n);\n  }\n}",
    "options": [
      "0",
      "1",
      "خطأ تجميع (compile error)",
      "2"
    ],
    "answer": 3,
    "explanation": "كل استدعاء inc يزيد حقل الكائن نفسه بواحد."
  },
  {
    "id": "java-08-009",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ماذا يحدث عند استدعاء method على مرجع قيمته null؟",
    "options": [
      "تُنفَّذ الـ method بقيم افتراضية",
      "يحدث NullPointerException وقت التشغيل",
      "خطأ تجميع دائماً",
      "يُنشأ كائن تلقائياً"
    ],
    "answer": 1,
    "explanation": "لا يوجد كائن فعلي خلف المرجع null، فأي وصول عبره يفشل وقت التشغيل."
  },
  {
    "id": "java-08-010",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Box {\n  int v;\n}\nclass Main {\n  public static void main(String[] args) {\n    Box a = new Box();\n    Box b = new Box();\n    a.v = 5;\n    System.out.println(a.v + \" \" + b.v);\n  }\n}",
    "options": [
      "5 5",
      "0 0",
      "5 0",
      "0 5"
    ],
    "answer": 2,
    "explanation": "لكل كائن حقوله المستقلة، وحقل b بقي بقيمته الافتراضية 0."
  },
  {
    "id": "java-08-011",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "كيف يُستدعى constructor؟",
    "options": [
      "تلقائياً عند إنشاء الكائن بـ new، لا كـ method عادية",
      "باستدعائه على كائن موجود مثل p.Point()",
      "بكلمة call قبل اسمه",
      "لا يُستدعى أبداً"
    ],
    "answer": 0,
    "explanation": "الـ constructor يعمل لحظة الإنشاء لتهيئة حالة الكائن."
  },
  {
    "id": "java-08-012",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما القيم الافتراضية لحقول int و boolean و String في كائن جديد؟",
    "options": [
      "1 و true وسلسلة فارغة",
      "null للجميع",
      "لا قيم افتراضية؛ يجب التهيئة دائماً",
      "0 و false و null"
    ],
    "answer": 3,
    "explanation": "حقول الأنواع البدائية تأخذ صفراً بصوره، والمرجعية تأخذ null."
  },
  {
    "id": "java-08-013",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما الغرض الأساسي من getter و setter مع حقل private؟",
    "options": [
      "تسريع البرنامج دائماً",
      "جعل الحقل مشتركاً بين الكائنات",
      "منع إنشاء كائنات من الـ class",
      "التحكم في الوصول إلى الحقل وحماية حالة الكائن (encapsulation)"
    ],
    "answer": 3,
    "explanation": "التغليف يخفي التمثيل الداخلي ويمرّر الوصول عبر واجهة مضبوطة."
  },
  {
    "id": "java-08-014",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Box {\n  int v = 1;\n}\nclass Main {\n  public static void main(String[] args) {\n    Box a = new Box();\n    Box b = a;\n    b.v = 9;\n    System.out.println(a.v);\n  }\n}",
    "options": [
      "9",
      "1",
      "0",
      "خطأ تجميع (compile error)"
    ],
    "answer": 0,
    "explanation": "b = a ينسخ المرجع، فيشير المتغيران إلى الكائن نفسه."
  },
  {
    "id": "java-08-015",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "أي زوج يمثّل constructor overloading صحيحاً؟",
    "options": [
      "Point() و Point()",
      "void Point() و Point()",
      "Point(int x) و Point(int y)",
      "Point() و Point(int x, int y)"
    ],
    "answer": 3,
    "explanation": "تختلف الـ constructors بعدد الـ parameters أو أنواعها كالـ methods."
  },
  {
    "id": "java-08-016",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Greeter {\n  String name = \"guest\";\n  Greeter() { name = \"Sara\"; }\n}\nclass Main {\n  public static void main(String[] args) {\n    System.out.println(new Greeter().name);\n  }\n}",
    "options": [
      "guest",
      "Sara",
      "null",
      "خطأ تجميع (compile error)"
    ],
    "answer": 1,
    "explanation": "تُهيَّأ الحقول أولاً ثم يعمل جسم الـ constructor فيستبدل القيمة بـ Sara."
  },
  {
    "id": "java-08-017",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Point {\n  int x, y;\n  Point() { this(1, 2); }\n  Point(int x, int y) { this.x = x; this.y = y; }\n}\nclass Main {\n  public static void main(String[] args) {\n    Point p = new Point();\n    System.out.println(p.x + \",\" + p.y);\n  }\n}",
    "options": [
      "0,0",
      "2,1",
      "خطأ تجميع (compile error)",
      "1,2"
    ],
    "answer": 3,
    "explanation": "this(1, 2) تستدعي الـ constructor الآخر من داخل الأول (constructor chaining)."
  },
  {
    "id": "java-08-018",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "سؤال عن خطأ تجميع (compile error): ما الخطأ؟",
    "code": "class Point {\n  int x;\n  Point() {\n    System.out.println(\"start\");\n    this(5);\n  }\n  Point(int x) { this.x = x; }\n}",
    "options": [
      "استدعاء this(...) يجب أن يكون أول عبارة في الـ constructor",
      "لا يمكن طباعة نص داخل constructor",
      "الـ constructor لا يقبل parameter",
      "this لا تُستخدم داخل constructor"
    ],
    "answer": 0,
    "explanation": "تسلسل الـ constructors يبدأ قبل أي عبارة أخرى في الجسم."
  },
  {
    "id": "java-08-019",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Counter {\n  static int total = 0;\n  int mine = 0;\n  Counter() { total++; mine++; }\n}\nclass Main {\n  public static void main(String[] args) {\n    Counter a = new Counter();\n    Counter b = new Counter();\n    System.out.println(Counter.total + \" \" + a.mine + \" \" + b.mine);\n  }\n}",
    "options": [
      "2 1 1",
      "2 2 2",
      "1 1 1",
      "2 1 2"
    ],
    "answer": 0,
    "explanation": "الحقل static مشترك بين كل الكائنات، بينما mine مستقل لكل كائن."
  },
  {
    "id": "java-08-020",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "سؤال عن خطأ تجميع (compile error): ما سبب الخطأ؟",
    "code": "class A {\n  int x = 5;\n  static void show() { System.out.println(x); }\n}",
    "options": [
      "لأن x يجب أن تكون String",
      "لأن show لا تُعيد قيمة",
      "لأن الطباعة ممنوعة في static",
      "الـ method الـ static لا تصل مباشرة إلى حقل instance دون كائن"
    ],
    "answer": 3,
    "explanation": "السياق static لا يملك this، فيلزم مرجع كائن للوصول إلى حقول النسخة."
  },
  {
    "id": "java-08-021",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Account {\n  final int id;\n  Account(int id) { this.id = id; }\n}\nclass Main {\n  public static void main(String[] args) {\n    Account a = new Account(42);\n    System.out.println(a.id);\n  }\n}",
    "options": [
      "0",
      "42",
      "null",
      "خطأ تجميع (compile error)"
    ],
    "answer": 1,
    "explanation": "الحقل final الفارغ (blank final) يُسنَد مرة واحدة داخل الـ constructor."
  },
  {
    "id": "java-08-022",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class A {\n  int x = 1;\n  { x = 2; }\n  A() { x = 3; }\n}\nclass Main {\n  public static void main(String[] args) {\n    System.out.println(new A().x);\n  }\n}",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "answer": 2,
    "explanation": "الترتيب: تهيئة الحقل، ثم كتلة التهيئة (initializer block)، ثم جسم الـ constructor."
  },
  {
    "id": "java-08-023",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class A {\n  int x = 5;\n  int y = x + 1;\n}\nclass Main {\n  public static void main(String[] args) {\n    A a = new A();\n    System.out.println(a.x + \" \" + a.y);\n  }\n}",
    "options": [
      "5 6",
      "5 1",
      "0 6",
      "5 5"
    ],
    "answer": 0,
    "explanation": "تُهيَّأ الحقول بترتيب ظهورها النصي، فتُحسب y بعد x."
  },
  {
    "id": "java-08-024",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Box {\n  int v = 1;\n}\nclass Main {\n  static void change(Box b) { b.v = 8; }\n  public static void main(String[] args) {\n    Box box = new Box();\n    change(box);\n    System.out.println(box.v);\n  }\n}",
    "options": [
      "1",
      "0",
      "خطأ تجميع (compile error)",
      "8"
    ],
    "answer": 3,
    "explanation": "يُمرَّر المرجع بالقيمة فيشير الـ parameter إلى الكائن نفسه ويظهر تعديل حقله."
  },
  {
    "id": "java-08-025",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Point {\n  int x;\n  Point(int x) { this.x = x; }\n}\nclass Main {\n  public static void main(String[] args) {\n    Point a = new Point(3);\n    Point b = new Point(3);\n    System.out.println(a.equals(b));\n  }\n}",
    "options": [
      "false",
      "true",
      "خطأ تجميع (compile error)",
      "يحدث استثناء وقت التشغيل"
    ],
    "answer": 0,
    "explanation": "دون تجاوز equals تبقى مقارنة الهوية الافتراضية، والكائنان مختلفان رغم تساوي الحقل."
  },
  {
    "id": "java-08-026",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class A {\n  void A() { System.out.print(\"method \"); }\n}\nclass Main {\n  public static void main(String[] args) {\n    A a = new A();\n    a.A();\n  }\n}",
    "options": [
      "method ",
      "لا يُطبع شيء",
      "خطأ تجميع (compile error)",
      "A "
    ],
    "answer": 0,
    "explanation": "وجود نوع الإرجاع void يجعل A method عادية لا constructor، ويبقى الـ default constructor متاحاً."
  },
  {
    "id": "java-08-027",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "سؤال عن خطأ تجميع (compile error): ما سبب الخطأ؟",
    "code": "class Account {\n  private int balance = 100;\n}\nclass Main {\n  public static void main(String[] args) {\n    Account a = new Account();\n    System.out.println(a.balance);\n  }\n}",
    "options": [
      "لأن balance يجب أن تكون static",
      "لأن Account بلا constructor معرَّف",
      "لأن الطباعة تحتاج getter حتماً في كل الحالات",
      "الحقل private لا يمكن الوصول إليه من class آخر"
    ],
    "answer": 3,
    "explanation": "private يقصر الوصول على الـ class نفسه، ويلزم getter للقراءة من الخارج."
  },
  {
    "id": "java-08-028",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Point {\n  int x = 1;\n}\nclass Main {\n  public static void main(String[] args) {\n    Point[] pts = new Point[3];\n    System.out.println(pts[0]);\n  }\n}",
    "options": [
      "Point@1",
      "null",
      "0",
      "خطأ تجميع (compile error)"
    ],
    "answer": 1,
    "explanation": "إنشاء مصفوفة كائنات يهيئ عناصرها بـ null؛ كل عنصر يحتاج new مستقلة."
  },
  {
    "id": "java-08-029",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Builder {\n  String text = \"\";\n  Builder add(String s) { text += s; return this; }\n}\nclass Main {\n  public static void main(String[] args) {\n    Builder b = new Builder();\n    b.add(\"a\").add(\"b\");\n    System.out.println(b.text);\n  }\n}",
    "options": [
      "ab",
      "a",
      "b",
      "خطأ تجميع (compile error)"
    ],
    "answer": 0,
    "explanation": "إعادة this تتيح تسلسل الاستدعاءات على الكائن نفسه."
  },
  {
    "id": "java-08-030",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "سؤال عن خطأ تجميع (compile error): لماذا يفشل الإنشاء في Main؟",
    "code": "class Secret {\n  private Secret() {}\n  static Secret create() { return new Secret(); }\n}\nclass Main {\n  public static void main(String[] args) {\n    Secret s = new Secret();\n  }\n}",
    "options": [
      "لأن Secret لا تحتوي حقولاً",
      "لأن create يجب أن تكون private",
      "لأن new لا تعمل مع classes بلا حقول",
      "لأن الـ constructor private فلا يُستدعى من خارج الـ class"
    ],
    "answer": 3,
    "explanation": "الـ constructor الخاص يقيّد الإنشاء، وتُستخدم method مصنع (factory) مثل create بدلاً منه."
  },
  {
    "id": "java-08-031",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class A {\n  static { System.out.print(\"S\"); }\n  { System.out.print(\"I\"); }\n  A() { System.out.print(\"C\"); }\n}\nclass Main {\n  public static void main(String[] args) {\n    new A();\n    new A();\n  }\n}",
    "options": [
      "SICSIC",
      "SICIC",
      "ICICS",
      "SCIIC"
    ],
    "answer": 1,
    "explanation": "كتلة static تعمل مرة واحدة عند تحميل الـ class، وكتلة النسخة والـ constructor مع كل كائن."
  },
  {
    "id": "java-08-032",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "سؤال عن خطأ تجميع (compile error): ما الخطأ؟",
    "code": "class A {\n  final int id;\n  A() { id = 1; }\n  A(int x) { }\n}",
    "options": [
      "الحقل final لا يُسنَد في constructor أبداً",
      "لا يمكن وجود constructorين",
      "الـ constructor الثاني لا يُسنِد قيمة للحقل final الفارغ",
      "id يجب أن تكون static"
    ],
    "answer": 2,
    "explanation": "كل constructor يجب أن يضمن إسناد blank final مرة واحدة بالضبط."
  },
  {
    "id": "java-08-033",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "سؤال عن خطأ تجميع (compile error): ما سبب الرفض؟",
    "code": "class A {\n  A() { this(1); }\n  A(int x) { this(); }\n}",
    "options": [
      "لأن this تحتاج اسم الـ class",
      "لأن الـ constructor لا يقبل int",
      "لأن عدد الـ constructors أكبر من واحد",
      "تسلسل الـ constructors دائري (recursive constructor invocation)"
    ],
    "answer": 3,
    "explanation": "كل constructor يستدعي الآخر فلا توجد نقطة بداية فعلية للتهيئة."
  },
  {
    "id": "java-08-034",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class A {\n  static int a = getB();\n  static int b = 10;\n  static int getB() { return b; }\n}\nclass Main {\n  public static void main(String[] args) {\n    System.out.println(A.a + \" \" + A.b);\n  }\n}",
    "options": [
      "10 10",
      "0 0",
      "0 10",
      "خطأ تجميع (compile error)"
    ],
    "answer": 2,
    "explanation": "عند تهيئة a لم تُهيَّأ b بعد فتُقرأ قيمتها الافتراضية 0 عبر الـ method."
  },
  {
    "id": "java-08-035",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Point {\n  int x;\n  Point(int x) { this.x = x; }\n  public boolean equals(Object o) {\n    return o instanceof Point p && p.x == x;\n  }\n  public int hashCode() { return x; }\n}\nclass Main {\n  public static void main(String[] args) {\n    Point a = new Point(3);\n    Point b = new Point(3);\n    System.out.println((a == b) + \" \" + a.equals(b));\n  }\n}",
    "options": [
      "true true",
      "false true",
      "false false",
      "true false"
    ],
    "answer": 1,
    "explanation": "الكائنان مختلفا الهوية، لكن equals المتجاوَزة تقارن قيمة الحقل فتتساوى."
  },
  {
    "id": "java-08-036",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Team {\n  int[] scores;\n  Team(int[] scores) { this.scores = scores; }\n  Team(Team other) { this.scores = other.scores; }\n}\nclass Main {\n  public static void main(String[] args) {\n    Team a = new Team(new int[] {1, 2});\n    Team b = new Team(a);\n    b.scores[0] = 99;\n    System.out.println(a.scores[0]);\n  }\n}",
    "options": [
      "99",
      "1",
      "2",
      "0"
    ],
    "answer": 0,
    "explanation": "النسخ سطحي: يشترك الكائنان في المصفوفة نفسها فيظهر التعديل في كليهما."
  },
  {
    "id": "java-08-037",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "أي تصميم يجعل class غير قابل للتغيير (immutable) بشكل صحيح؟",
    "options": [
      "حقول public مع setters",
      "حقول private فقط دون final",
      "constructor واحد فقط مهما كانت الحقول",
      "حقول private final، بلا setters، ونسخ دفاعية (defensive copies) للأنواع القابلة للتغيير"
    ],
    "answer": 3,
    "explanation": "دون النسخ الدفاعية يستطيع المستدعي تعديل المصفوفة أو الكائن الممرَّر من الخارج."
  },
  {
    "id": "java-08-038",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class A {\n  int x;\n  { x = 5; }\n  A() { this(10); }\n  A(int v) { x = v; }\n}\nclass Main {\n  public static void main(String[] args) {\n    System.out.println(new A().x);\n  }\n}",
    "options": [
      "10",
      "5",
      "0",
      "15"
    ],
    "answer": 0,
    "explanation": "كتلة التهيئة تعمل داخل الـ constructor المستهدَف بـ this(...) مرة واحدة قبل جسمه، ثم يُسنَد 10."
  },
  {
    "id": "java-08-039",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ البرنامج؟",
    "code": "class Point {\n  int x = 4;\n  Point(int x) { x = x; }\n}\nclass Main {\n  public static void main(String[] args) {\n    System.out.println(new Point(9).x);\n  }\n}",
    "options": [
      "9",
      "0",
      "خطأ تجميع (compile error)",
      "4"
    ],
    "answer": 3,
    "explanation": "الـ parameter يحجب الحقل، فالإسناد x = x يسنِد الـ parameter إلى نفسه ويبقى الحقل بقيمته الأولية 4؛ الحل this.x = x."
  },
  {
    "id": "java-08-040",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "كم كائناً أصبح مؤهلاً لجمع القمامة (garbage collection) بعد السطر الأخير؟",
    "code": "class Box {}\nclass Main {\n  public static void main(String[] args) {\n    Box a = new Box();\n    Box b = new Box();\n    a = b;\n    b = null;\n  }\n}",
    "options": [
      "كائنان",
      "لا شيء",
      "كائن واحد",
      "ثلاثة كائنات"
    ],
    "answer": 2,
    "explanation": "الكائن الأول فقد مرجعه الوحيد عند a = b، بينما الثاني ما زال مرجعياً عبر a رغم تصفير b."
  },
  {
    "id": "java-09-001",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "ما المقصود بـ Encapsulation في Java؟",
    "options": [
      "تجميع البيانات والMethods المرتبطة بها وإخفاء تفاصيل التنفيذ الداخلية",
      "حذف كل الحقول من الكلاس",
      "جعل كل الأعضاء public",
      "نسخ الكلاس داخل كلاس آخر"
    ],
    "answer": 0,
    "explanation": "Encapsulation يجمع الحالة والسلوك ويتحكم بالوصول إليهما."
  },
  {
    "id": "java-09-002",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "لماذا يُفضَّل جعل الحقل private غالباً؟",
    "options": [
      "لجعله أسرع دائماً",
      "لمنع التعديل المباشر غير المنضبط من خارج الكلاس",
      "لمنع إنشاء Objects",
      "لجعله مشتركاً بين كل Objects"
    ],
    "answer": 1,
    "explanation": "private يحمي الحالة الداخلية ويجعل التعديل عبر واجهة مضبوطة."
  },
  {
    "id": "java-09-003",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "من يستطيع الوصول إلى عضو public؟",
    "options": [
      "الكلاس نفسه فقط",
      "نفس Package فقط",
      "أي كلاس يستطيع الوصول إلى الكلاس نفسه",
      "Subclasses فقط"
    ],
    "answer": 2,
    "explanation": "public أوسع مستويات الوصول."
  },
  {
    "id": "java-09-004",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "من يستطيع الوصول إلى عضو private؟",
    "options": [
      "أي كلاس في نفس Package",
      "أي Subclass",
      "أي كلاس يستورد الكلاس",
      "داخل الكلاس المعلن فيه فقط (بما فيه Nested Classes داخله)"
    ],
    "answer": 3,
    "explanation": "private يقصر الوصول على الكلاس نفسه."
  },
  {
    "id": "java-09-005",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "ما نطاق وصول العضو protected؟",
    "options": [
      "نفس Package، وSubclasses في Packages أخرى بشروط",
      "الكلاس نفسه فقط",
      "كل الكلاسات دائماً",
      "نفس الملف فقط"
    ],
    "answer": 0,
    "explanation": "protected يجمع وصول Package مع وراثة مقيدة."
  },
  {
    "id": "java-09-006",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "ما مستوى الوصول عند عدم كتابة أي Access Modifier للعضو؟",
    "options": [
      "public",
      "Package-private: داخل نفس Package فقط",
      "private",
      "protected"
    ],
    "answer": 1,
    "explanation": "غياب المعدّل يعني Package-private."
  },
  {
    "id": "java-09-007",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "ما وظيفة Getter Method عادة؟",
    "options": [
      "تعديل كل الحقول",
      "إنشاء Package جديد",
      "إرجاع قيمة حقل مع إبقاء الحقل نفسه مخفياً",
      "حذف الحقل بعد قراءته"
    ],
    "answer": 2,
    "explanation": "Getter يوفر قراءة مضبوطة دون كشف الحقل مباشرة."
  },
  {
    "id": "java-09-008",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "كيف يساعد Setter على حماية Invariant مثل أن العمر لا يكون سالباً؟",
    "options": [
      "يجعل الحقل public",
      "يمنع قراءة الحقل",
      "يحوّل العمر إلى String",
      "يتحقق من القيمة قبل إسنادها ويرفض غير الصالحة"
    ],
    "answer": 3,
    "explanation": "التحقق داخل Setter يمنع وصول الكائن لحالة غير صالحة."
  },
  {
    "id": "java-09-009",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "أين توضع جملة package في ملف Java؟",
    "options": [
      "في أول الملف قبل import وقبل تعريف الأنواع (بعد التعليقات)",
      "بعد تعريف الكلاس",
      "داخل Method",
      "بعد كل import حتماً"
    ],
    "answer": 0,
    "explanation": "package يجب أن تسبق تعريفات الأنواع وimports."
  },
  {
    "id": "java-09-010",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "ما وظيفة import؟",
    "options": [
      "نسخ كود الكلاس إلى الملف",
      "السماح باستخدام اسم بسيط لكلاس من Package أخرى دون كتابة اسمه الكامل كل مرة",
      "إنشاء Object من الكلاس",
      "جعل الكلاس public"
    ],
    "answer": 1,
    "explanation": "import اختصار اسمي وقت التجميع ولا ينسخ الكود."
  },
  {
    "id": "java-09-011",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "أي Package تُستورد ضمنياً في كل ملف Java؟",
    "options": [
      "java.util",
      "java.io",
      "java.lang",
      "java.sql"
    ],
    "answer": 2,
    "explanation": "java.lang متاحة دون import صريح."
  },
  {
    "id": "java-09-012",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "ما الاسم الأنسب لحقل private يمثل رصيد الحساب وفق Convention؟",
    "options": [
      "Balance",
      "BALANCE",
      "getBalance",
      "balance"
    ],
    "answer": 3,
    "explanation": "أسماء الحقول camelCase تبدأ بحرف صغير."
  },
  {
    "id": "java-09-013",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "أي تصميم يحقق Data Hiding بصورة صحيحة؟",
    "options": [
      "حقل private مع Methods public مضبوطة عند الحاجة",
      "حقل public مع تعليق يطلب عدم تعديله",
      "حقل protected دائماً",
      "حذف كل Methods"
    ],
    "answer": 0,
    "explanation": "الإخفاء يتحقق بتقييد الوصول لا بالتعليقات."
  },
  {
    "id": "java-09-014",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "easy",
    "question": "هل تستطيع Method داخل الكلاس الوصول إلى حقل private لكائن آخر من نفس الكلاس؟",
    "options": [
      "لا، private يعني الكائن نفسه فقط",
      "نعم، لأن private على مستوى الكلاس لا على مستوى الكائن",
      "نعم إذا كان الكائن في Package أخرى فقط",
      "لا إلا عبر Getter"
    ],
    "answer": 1,
    "explanation": "كائنات الكلاس نفسه تستطيع الوصول لحقول private لبعضها."
  },
  {
    "id": "java-09-015",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "medium",
    "question": "كلاس في Package أخرى وليس Subclass: هل يصل إلى عضو protected في كلاس آخر؟",
    "options": [
      "نعم دائماً",
      "نعم إذا استخدم import",
      "لا، protected خارج Package يقتصر على الوراثة بشروطها",
      "نعم إذا كان العضو Method"
    ],
    "answer": 2,
    "explanation": "import لا يمنح حق الوصول؛ الوراثة هي الأساس خارج Package."
  },
  {
    "id": "java-09-016",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "medium",
    "question": "ملف فيه public class Account: ما اسم الملف المطلوب؟",
    "options": [
      "account.java",
      "Main.java",
      "Account.class",
      "Account.java"
    ],
    "answer": 3,
    "explanation": "اسم الملف يجب أن يطابق اسم public top-level class."
  },
  {
    "id": "java-09-017",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "medium",
    "question": "ماذا يستورد import java.util.*; ؟",
    "options": [
      "الأنواع العامة في java.util مباشرة، لا Subpackages مثل java.util.concurrent",
      "كل java.util وSubpackages",
      "كل كلاسات JDK",
      "الحقول private أيضاً"
    ],
    "answer": 0,
    "explanation": "Wildcard import لا يشمل الحزم الفرعية."
  },
  {
    "id": "java-09-018",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "medium",
    "question": "Getter يعيد List داخلية مباشرة؛ ما الخطر على Encapsulation؟",
    "options": [
      "تصبح القائمة static تلقائياً",
      "يستطيع المستدعي تعديل القائمة الداخلية دون المرور بتحقق الكلاس",
      "لا يمكن قراءة القائمة",
      "يُحذف الحقل"
    ],
    "answer": 1,
    "explanation": "إرجاع مرجع قابل للتعديل يسرّب الحالة الداخلية؛ يلزم Defensive Copy أو Unmodifiable View."
  },
  {
    "id": "java-09-019",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "medium",
    "question": "ما فائدة private Constructor؟",
    "options": [
      "منع الوراثة فقط",
      "جعل الكلاس abstract",
      "منع الإنشاء المباشر من الخارج والتحكم بطريقة إنشاء الكائنات",
      "منع استخدام Methods"
    ],
    "answer": 2,
    "explanation": "يُستخدم مثلاً مع Factory Methods أو Singleton."
  },
  {
    "id": "java-09-020",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "medium",
    "question": "لماذا تُسمى Packages عادة بصيغة مثل com.example.bank؟",
    "options": [
      "لجعل الكود أسرع",
      "لأن Java تفرض وجود com",
      "لإخفاء الكلاسات تلقائياً",
      "لتقليل تعارض الأسماء باستخدام نطاق معكوس فريد"
    ],
    "answer": 3,
    "explanation": "Reverse Domain Name Convention يقلل التصادم بين المكتبات."
  },
  {
    "id": "java-09-021",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "medium",
    "question": "أي Access Modifiers مسموحة لـ Top-level Class؟",
    "options": [
      "public أو Package-private فقط",
      "private أو protected فقط",
      "public أو private فقط",
      "الأربعة كلها"
    ],
    "answer": 0,
    "explanation": "لا يُسمح بـ private/protected للكلاس الأعلى مستوى."
  },
  {
    "id": "java-09-022",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "medium",
    "question": "حقل private final String[] tags يُعاد كما هو من Getter؛ هل final وحده يحمي المحتوى؟",
    "options": [
      "نعم، تصبح العناصر ثابتة",
      "لا، final يمنع إعادة إسناد المرجع ولا يمنع تعديل عناصر Array",
      "نعم إذا كان Getter public",
      "لا لأن Array يتحول إلى List"
    ],
    "answer": 1,
    "explanation": "ثبات المرجع لا يعني ثبات الكائن المشار إليه."
  },
  {
    "id": "java-09-023",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "medium",
    "question": "سيناريو: كلاس Temperature يخزن Celsius ويجب ألا يقل عن -273.15. أين يوضع التحقق الأفضل؟",
    "options": [
      "في Getter فقط",
      "في كل كلاس مستدعٍ",
      "في Constructor وSetter معاً أو في Method تحقق داخلية يستدعيها كلاهما",
      "في تعليق فوق الحقل"
    ],
    "answer": 2,
    "explanation": "حماية Invariant يجب أن تغطي كل مسارات الإنشاء والتعديل."
  },
  {
    "id": "java-09-024",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "medium",
    "question": "ما الفرق بين public class وPackage-private class من حيث الاستخدام؟",
    "options": [
      "الأول لا يحتاج Constructor",
      "الثاني لا يمكن إنشاء كائنات منه",
      "لا فرق بعد التجميع",
      "الأول متاح من Packages أخرى والثاني داخل Package فقط"
    ],
    "answer": 3,
    "explanation": "مستوى وصول الكلاس يحدد إمكانية تسميته واستخدامه خارج الحزمة."
  },
  {
    "id": "java-09-025",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "hard",
    "question": "Subclass في Package أخرى ترث عضواً protected. عبر أي مرجع تستطيع الوصول إليه عادة؟",
    "options": [
      "عبر مرجع من نوع Subclass نفسها أو نوع فرعي منها، لا عبر مرجع Superclass",
      "عبر أي مرجع Superclass",
      "عبر مرجع Object",
      "عبر اسم Package فقط"
    ],
    "answer": 0,
    "explanation": "قاعدة protected خارج الحزمة تقيّد نوع المرجع لحماية الوراثة."
  },
  {
    "id": "java-09-026",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "hard",
    "question": "Constructor يستقبل List ويخزنها كما هي، وGetter يعيد نسخة. هل Encapsulation مكتمل؟",
    "options": [
      "نعم لأن Getter يعيد نسخة",
      "لا، لأن المستدعي يحتفظ بمرجع القائمة الأصلية ويستطيع تعديلها بعد الإنشاء",
      "نعم إذا كانت القائمة public",
      "لا لأن List لا تُخزن في حقل"
    ],
    "answer": 1,
    "explanation": "يلزم Defensive Copy عند الاستقبال أيضاً لا عند الإرجاع فقط."
  },
  {
    "id": "java-09-027",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "hard",
    "question": "كلاس Package-private فيه public Method. هل تستطيع Package أخرى استدعاء Method؟",
    "options": [
      "نعم لأن Method public تكفي",
      "نعم مع import",
      "لا، لأن الكلاس نفسه غير متاح خارج Package رغم أن Method public",
      "نعم إذا كان Method static"
    ],
    "answer": 2,
    "explanation": "الوصول للعضو يتطلب أولاً الوصول إلى نوعه المعلن."
  },
  {
    "id": "java-09-028",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "hard",
    "question": "ما ناتج هذا البرنامج الذي يصل فيه Outer إلى حقل private داخل Inner؟",
    "code": "public class Main { static class Inner { private int x = 42; } public static void main(String[] args) { System.out.println(new Inner().x); } }",
    "options": [
      "خطأ تجميع لأن x private",
      "0",
      "لا يمكن التنبؤ",
      "42"
    ],
    "answer": 3,
    "explanation": "Outer يستطيع الوصول إلى private member في Inner المتداخلة داخله."
  },
  {
    "id": "java-09-029",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "hard",
    "question": "تصميم Account: balance private وwithdraw يتحقق من المبلغ والرصيد. ما الثغرة إن أضيف setBalance public دون تحقق؟",
    "options": [
      "يمكن تجاوز قواعد withdraw وتعيين رصيد سالب أو غير مشروع مباشرة",
      "تصبح withdraw غير قابلة للاستدعاء",
      "يتحول balance إلى static",
      "لا ثغرة لأن الحقل private"
    ],
    "answer": 0,
    "explanation": "واجهة عامة غير مضبوطة تلغي حماية الحقل الخاص."
  },
  {
    "id": "java-09-030",
    "topic": "Encapsulation, access modifiers and packages",
    "difficulty": "hard",
    "question": "أي عبارة دقيقة عن protected وPackage-private معاً؟",
    "options": [
      "Package-private أوسع دائماً",
      "protected أوسع: يشمل نفس Package إضافة إلى Subclasses في حزم أخرى بشروط",
      "هما متطابقان",
      "protected لا يشمل نفس Package"
    ],
    "answer": 1,
    "explanation": "protected يتضمن وصول الحزمة ويزيد عليه الوراثة الخارجية."
  },
  {
    "id": "java-10-001",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما الكلمة المفتاحية لوراثة كلاس من كلاس آخر؟",
    "options": [
      "implements",
      "inherits",
      "extends",
      "super"
    ],
    "answer": 2,
    "explanation": "extends تُستخدم لوراثة Class من Class."
  },
  {
    "id": "java-10-002",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما الكلمة المستخدمة لتنفيذ Interface في كلاس؟",
    "options": [
      "extends دائماً",
      "inherits",
      "instanceof",
      "implements"
    ],
    "answer": 3,
    "explanation": "الكلاس يستخدم implements مع Interface."
  },
  {
    "id": "java-10-003",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ماذا تعني كلمة super داخل Subclass؟",
    "options": [
      "مرجع إلى أعضاء Superclass واستدعاء Constructor الخاص بها",
      "إنشاء كلاس جديد",
      "حذف الحقول الموروثة",
      "تحويل الكائن إلى Object"
    ],
    "answer": 0,
    "explanation": "super تصل إلى نسخة الأب من الأعضاء وConstructor."
  },
  {
    "id": "java-10-004",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما المقصود بـ Method Overriding؟",
    "options": [
      "تعريف Methods بنفس الاسم وParameters مختلفة",
      "إعادة تعريف Method موروثة في Subclass بنفس Signature متوافقة",
      "استدعاء Method مرتين",
      "حذف Method من Superclass"
    ],
    "answer": 1,
    "explanation": "Overriding يخصص سلوك الأب في الابن."
  },
  {
    "id": "java-10-005",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين Overloading وOverriding؟",
    "options": [
      "لا فرق",
      "Overloading للوراثة فقط",
      "Overloading اختلاف Parameters، وOverriding إعادة تعريف Method موروثة",
      "Overriding يغير اسم Method"
    ],
    "answer": 2,
    "explanation": "الأول داخل نطاق التعريف والثاني عبر الوراثة."
  },
  {
    "id": "java-10-006",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما Polymorphism؟",
    "options": [
      "نسخ الكود في كل Subclass",
      "منع الوراثة",
      "تحويل كل الأنواع إلى String",
      "معالجة كائنات أنواع فرعية عبر مرجع نوع عام مع تنفيذ سلوك كل نوع فعلي"
    ],
    "answer": 3,
    "explanation": "Polymorphism يتيح سلوكاً مختلفاً عبر واجهة موحدة."
  },
  {
    "id": "java-10-007",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "هل يمكن إنشاء Object مباشرة من Abstract Class؟",
    "options": [
      "لا، يجب إنشاء Subclass ملموسة منه",
      "نعم دائماً",
      "نعم إذا لم يحتوِ حقولاً",
      "نعم باستخدام super"
    ],
    "answer": 0,
    "explanation": "Abstract Class قالب غير مكتمل للإنشاء المباشر."
  },
  {
    "id": "java-10-008",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما صفة Abstract Method؟",
    "options": [
      "لها Body فارغ دائماً",
      "تُعلن دون Body ويجب تنفيذها في Subclass ملموسة",
      "تكون private دائماً",
      "لا يمكن وراثتها"
    ],
    "answer": 1,
    "explanation": "غياب التنفيذ هو جوهر Abstract Method."
  },
  {
    "id": "java-10-009",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "كم Interface يستطيع كلاس Java تنفيذه؟",
    "options": [
      "واحدة فقط",
      "اثنتان كحد أقصى",
      "عدة Interfaces",
      "لا شيء"
    ],
    "answer": 2,
    "explanation": "Java تسمح بتنفيذ Interfaces متعددة رغم وراثة كلاس واحد."
  },
  {
    "id": "java-10-010",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ماذا يفحص instanceof؟",
    "options": [
      "هل الحقل private",
      "هل الكلاس abstract",
      "عدد Methods",
      "هل الكائن من نوع معين أو نوع فرعي منه"
    ],
    "answer": 3,
    "explanation": "instanceof اختبار نوع وقت التشغيل."
  },
  {
    "id": "java-10-011",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما Upcasting؟",
    "options": [
      "إسناد مرجع Subclass إلى متغير من نوع Superclass أو Interface",
      "تحويل String إلى int",
      "إنشاء Superclass من Subclass فعلياً",
      "حذف Methods الابن"
    ],
    "answer": 0,
    "explanation": "Upcasting آمن ضمنياً لأن الابن نوع من الأب."
  },
  {
    "id": "java-10-012",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما خطر Downcasting دون فحص؟",
    "options": [
      "خطأ تجميع دائماً",
      "ClassCastException إذا لم يكن الكائن فعلياً من النوع الهدف",
      "حذف الكائن",
      "تحول تلقائي إلى null"
    ],
    "answer": 1,
    "explanation": "Downcasting يحتاج تحققاً مثل instanceof."
  },
  {
    "id": "java-10-013",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما الجذر الأعلى لهرمية الكلاسات في Java؟",
    "options": [
      "java.lang.Class",
      "java.util.Object",
      "java.lang.Object",
      "Main"
    ],
    "answer": 2,
    "explanation": "كل كلاس يرث Object مباشرة أو غير مباشرة."
  },
  {
    "id": "java-10-014",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ماذا يشير this داخل Instance Method؟",
    "options": [
      "إلى Superclass",
      "إلى الكلاس كله كقيمة",
      "إلى Package",
      "إلى الكائن الحالي الذي استُدعيت Method عليه"
    ],
    "answer": 3,
    "explanation": "this مرجع الكائن الحالي."
  },
  {
    "id": "java-10-015",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما فائدة @Override؟",
    "options": [
      "طلب تحقق المترجم أن Method تُعيد تعريف Method موروثة فعلاً",
      "جعل Method static",
      "منع استدعاء Method",
      "تحويلها إلى Constructor"
    ],
    "answer": 0,
    "explanation": "Annotation تكشف أخطاء Signature مبكراً."
  },
  {
    "id": "java-10-016",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "هل تُورث Constructors من Superclass؟",
    "options": [
      "نعم كأي Method",
      "لا، لكن Subclass تستدعي Constructor الأب عبر super(...)",
      "نعم إذا كانت public فقط",
      "نعم وتُستدعى باسم الابن"
    ],
    "answer": 1,
    "explanation": "Constructors لا تُورث رغم استدعائها في التسلسل."
  },
  {
    "id": "java-10-017",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما ناتج هذا البرنامج عند استدعاء sound() عبر مرجع Animal يشير إلى Dog؟",
    "code": "class Animal { String sound() { return \"Animal sound\"; } } class Dog extends Animal { @Override String sound() { return \"Dog sound\"; } } public class Main { public static void main(String[] args) { Animal a = new Dog(); System.out.println(a.sound()); } }",
    "options": [
      "Animal sound",
      "خطأ تجميع",
      "Dog sound",
      "null"
    ],
    "answer": 2,
    "explanation": "Dynamic Dispatch يختار Override حسب النوع الفعلي للكائن."
  },
  {
    "id": "java-10-018",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "كيف يختلف Field Hiding عن Method Overriding؟",
    "options": [
      "كلاهما حسب النوع الفعلي",
      "كلاهما حسب نوع المرجع",
      "الحقول لا يمكن إخفاؤها",
      "الحقل يُختار حسب نوع المرجع، بينما Instance Method تُختار حسب النوع الفعلي"
    ],
    "answer": 3,
    "explanation": "الحقول لا تخضع لـ Dynamic Dispatch."
  },
  {
    "id": "java-10-019",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ماذا يحدث عند تعريف static Method في Subclass بنفس Signature في Superclass؟",
    "options": [
      "Method Hiding لا Overriding، ويُختار التنفيذ حسب نوع المرجع/الكلاس",
      "Overriding كامل",
      "خطأ تجميع دائماً",
      "تندمج الطريقتان"
    ],
    "answer": 0,
    "explanation": "Static Methods ترتبط بالكلاس لا بالكائن."
  },
  {
    "id": "java-10-020",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما Covariant Return Type في Overriding؟",
    "options": [
      "أن يعيد نوعاً أوسع",
      "أن يعيد Override نوعاً فرعياً من نوع إرجاع Method الأب",
      "أن يغير Parameters",
      "أن يعيد void دائماً"
    ],
    "answer": 1,
    "explanation": "تضييق نوع الإرجاع مسموح لأنه متوافق."
  },
  {
    "id": "java-10-021",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "هل يستطيع Override تقليل Visibility من public إلى protected؟",
    "options": [
      "نعم دائماً",
      "نعم إذا كان الكلاس abstract",
      "لا، لا يجوز تقليل إمكانية الوصول",
      "نعم مع @Override"
    ],
    "answer": 2,
    "explanation": "Override يستطيع التوسيع لا التضييق."
  },
  {
    "id": "java-10-022",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "لماذا قد يحتوي Abstract Class على Constructor رغم عدم إنشاء كائن منه مباشرة؟",
    "options": [
      "لإنشاء كائنات مجردة",
      "لمنع الوراثة",
      "لتحويله إلى Interface",
      "لتهيئة الجزء الموروث عند إنشاء Subclass"
    ],
    "answer": 3,
    "explanation": "Constructor الأب يعمل ضمن إنشاء الابن."
  },
  {
    "id": "java-10-023",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما Default Method في Interface؟",
    "options": [
      "Method لها تنفيذ افتراضي تستطيع الكلاسات المنفذة وراثته أو إعادة تعريفه",
      "Method private حتماً",
      "Constructor للواجهة",
      "حقل ثابت"
    ],
    "answer": 0,
    "explanation": "default أضيفت لتطوير Interfaces دون كسر المنفذين."
  },
  {
    "id": "java-10-024",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "كيف تُستدعى static Method معرفة في Interface؟",
    "options": [
      "عبر أي كائن منفذ فقط",
      "باسم Interface نفسها مثل I.m()",
      "بـ super.m() حتماً",
      "لا يمكن استدعاؤها"
    ],
    "answer": 1,
    "explanation": "Static Interface Methods لا تُورث للكلاسات المنفذة."
  },
  {
    "id": "java-10-025",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما المعدّلات الضمنية لحقول Interface؟",
    "options": [
      "private final",
      "protected static",
      "public static final",
      "public فقط دون final"
    ],
    "answer": 2,
    "explanation": "ثوابت Interface عامة ومشتركة وثابتة ضمنياً."
  },
  {
    "id": "java-10-026",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "كلاس ينفذ واجهتين فيهما default Method بنفس Signature: ما المطلوب؟",
    "options": [
      "يختار المترجم الأولى",
      "يختار وقت التشغيل عشوائياً",
      "يُمنع تنفيذ واجهتين",
      "يجب أن يعيد الكلاس تعريف Method لحل التعارض"
    ],
    "answer": 3,
    "explanation": "التعارض يجب حله صراحة في الكلاس المنفذ."
  },
  {
    "id": "java-10-027",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ماذا يفعل super.method() داخل Override؟",
    "options": [
      "يستدعي تنفيذ Superclass للطريقة بدل تنفيذ الابن الحالي",
      "ينشئ كائناً جديداً",
      "يستدعي Constructor",
      "يحذف Override"
    ],
    "answer": 0,
    "explanation": "super تتيح إعادة استخدام سلوك الأب."
  },
  {
    "id": "java-10-028",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ماذا يعني this(...) داخل Constructor؟",
    "options": [
      "استدعاء Method عادية",
      "استدعاء Constructor آخر في الكلاس نفسه (Constructor Chaining)",
      "إنشاء نسخة ثانية",
      "استدعاء Superclass"
    ],
    "answer": 1,
    "explanation": "this(...) يفوض لConstructor آخر بنفس الكلاس."
  },
  {
    "id": "java-10-029",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "أين يجب أن يظهر استدعاء super(...) الصريح؟",
    "options": [
      "في أي مكان",
      "بعد return",
      "كأول جملة في Constructor الابن",
      "داخل Method عادية"
    ],
    "answer": 2,
    "explanation": "تهيئة الأب تسبق جسم Constructor الابن."
  },
  {
    "id": "java-10-030",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "قائمة List<Shape> تحتوي Circle وSquare وكلاهما ينفذ draw(). ما فائدة Polymorphism هنا؟",
    "options": [
      "تحويل الأشكال إلى نوع واحد فعلياً",
      "منع إضافة أشكال",
      "حذف الحاجة إلى Interfaces",
      "استدعاء draw() موحداً مع تنفيذ مختلف لكل شكل فعلي"
    ],
    "answer": 3,
    "explanation": "الواجهة الموحدة تخفي اختلاف التنفيذات."
  },
  {
    "id": "java-10-031",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "Subclass ترث Abstract Method ولا تنفذها: ما خياراها؟",
    "options": [
      "تنفيذها أو إعلان Subclass نفسها abstract",
      "تجاهلها وتبقى ملموسة",
      "جعلها private",
      "حذفها من الأب"
    ],
    "answer": 0,
    "explanation": "الكلاس الملموس يجب أن يكمل كل التجريدات."
  },
  {
    "id": "java-10-032",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "هل private Method في Superclass تُعد موروثة وقابلة لـ Override؟",
    "options": [
      "نعم دائماً",
      "لا، لا تُورث كعضو قابل للوصول؛ تعريف مثلها في الابن Method جديدة",
      "نعم إذا كان الابن في نفس Package",
      "نعم مع @Override"
    ],
    "answer": 1,
    "explanation": "private يمنع الوراثة الفعالة للطريقة."
  },
  {
    "id": "java-10-033",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما المعدّلات الضمنية لـ Abstract Method في Interface؟",
    "options": [
      "private abstract",
      "protected static",
      "public abstract",
      "package-private final"
    ],
    "answer": 2,
    "explanation": "Methods الواجهة المجردة عامة ضمنياً."
  },
  {
    "id": "java-10-034",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "لماذا استدعاء Overridable Method من Constructor الأب خطير؟",
    "options": [
      "لأنه ممنوع تجميعياً",
      "لأنه يستدعي Object فقط",
      "لأنه يجعل الكلاس final",
      "قد يعمل Override الابن قبل تهيئة حقول الابن فيرى قيماً افتراضية"
    ],
    "answer": 3,
    "explanation": "Dynamic Dispatch يصل لتنفيذ الابن قبل اكتمال إنشائه."
  },
  {
    "id": "java-10-035",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "ما ناتج هذا البرنامج الذي يستخدم Pattern Matching مع instanceof؟",
    "code": "public class Main { public static void main(String[] args) { Object o = \"hello\"; if (o instanceof String s) System.out.println(s.length()); } }",
    "options": [
      "5",
      "خطأ تجميع",
      "ClassCastException",
      "0"
    ],
    "answer": 0,
    "explanation": "Pattern Matching لـ instanceof يعرّف s داخل نطاق الشرط."
  },
  {
    "id": "java-10-036",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "ما فائدة Sealed Class في Java 17؟",
    "options": [
      "منع إنشاء الكائنات",
      "تقييد الكلاسات المسموح لها بالوراثة عبر permits",
      "جعل كل الحقول final",
      "إلغاء Polymorphism"
    ],
    "answer": 1,
    "explanation": "Sealed يضبط هرمية مغلقة معروفة."
  },
  {
    "id": "java-10-037",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "كلاس يرث default Method من Superclass وينفذ Interface فيها نفس Method: أي تنفيذ يفوز؟",
    "options": [
      "تنفيذ Interface دائماً",
      "يحدث تعارض دائماً",
      "تنفيذ Superclass، لأن الكلاس يسبق Interface",
      "يُختار الأحدث تعريفاً"
    ],
    "answer": 2,
    "explanation": "قاعدة Class Wins تحسم تعارض default مع الأب."
  },
  {
    "id": "java-10-038",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "هل تستطيع Interface أن ترث Interface أخرى؟",
    "options": [
      "لا أبداً",
      "نعم بـ implements فقط",
      "واحدة فقط كالكلاسات",
      "نعم باستخدام extends، ويمكنها وراثة عدة واجهات"
    ],
    "answer": 3,
    "explanation": "Interface extends Interface وتعددها مسموح."
  },
  {
    "id": "java-10-039",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "ما ناتج محاولة Downcast كائن Animal فعلي إلى Dog؟",
    "code": "class Animal {} class Dog extends Animal {} public class Main { public static void main(String[] args) { Animal a = new Animal(); Dog d = (Dog) a; System.out.println(d); } }",
    "options": [
      "ClassCastException وقت التشغيل",
      "ينجح ويضيف حقول Dog",
      "خطأ تجميع حتماً",
      "يعيد null"
    ],
    "answer": 0,
    "explanation": "النوع الفعلي لا يطابق الهدف رغم صحة التجميع."
  },
  {
    "id": "java-10-040",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "Abstract Class تنفذ Interface ولا تنفذ كل Methods: هل يجوز؟",
    "options": [
      "لا، يجب تنفيذ الكل فوراً",
      "نعم، وتترك الباقي لـ Subclasses الملموسة",
      "نعم إذا كانت Interface فارغة فقط",
      "لا لأن abstract لا تنفذ Interfaces"
    ],
    "answer": 1,
    "explanation": "التجريد يسمح بتنفيذ جزئي للواجهة."
  },
  {
    "id": "java-10-041",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "Override يعلن Checked Exception أوسع من Method الأب: ما الحكم؟",
    "options": [
      "مسموح دائماً",
      "مسموح مع @Override",
      "غير مسموح؛ يجب أن تكون الاستثناءات المعلنة أضيق أو مساوية",
      "يتحول إلى RuntimeException"
    ],
    "answer": 2,
    "explanation": "توسيع Checked Exceptions يكسر عقد الأب."
  },
  {
    "id": "java-10-042",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "ما أثر final على Instance Method من حيث الوراثة؟",
    "options": [
      "يمنع استدعاءها",
      "يجعلها static",
      "يمنع وراثتها أصلاً",
      "يمنع Override لها في Subclasses"
    ],
    "answer": 3,
    "explanation": "final Method تُورث لكن لا تُعاد كتابتها."
  },
  {
    "id": "java-10-043",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "Superclass ليس فيها No-arg Constructor، وفيها Constructor بوسيط. ما واجب Subclass؟",
    "options": [
      "استدعاء super(arg) صراحة كأول جملة في Constructors الخاصة بها",
      "لا شيء، يُنشأ افتراضي تلقائياً",
      "تعريف Constructor باسم الأب",
      "جعل الابن abstract حتماً"
    ],
    "answer": 0,
    "explanation": "غياب No-arg في الأب يفرض استدعاء صريحاً."
  },
  {
    "id": "java-10-044",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "استدعاء m(x) حيث x من نوع مرجع Animal لكنه يشير إلى Dog، وهناك Overloads لـ Animal وDog: أي Overload يختاره المترجم؟",
    "options": [
      "Overload الخاص بـ Dog دائماً",
      "Overload الخاص بـ Animal لأن الاختيار حسب نوع المرجع المعلن",
      "يُحسم وقت التشغيل",
      "خطأ غموض دائماً"
    ],
    "answer": 1,
    "explanation": "Overload Resolution تجميعي، بينما Override تشغيلي."
  },
  {
    "id": "java-10-045",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "لماذا لا تستطيع Subclass تغيير نوع Parameter في Method وتعدّها Override؟",
    "options": [
      "لأن Parameters دائماً final",
      "لأن الوراثة تمنع Methods جديدة",
      "لأن Signature تختلف فتصبح Overload لا Override",
      "لأن نوع الإرجاع وحده يكفي"
    ],
    "answer": 2,
    "explanation": "Override يتطلب توافق Parameters."
  },
  {
    "id": "java-11-001",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "ماذا يعني static Field؟",
    "options": [
      "حقل لا يمكن تغييره",
      "حقل private حتماً",
      "حقل يُحذف بعد أول كائن",
      "حقل مشترك على مستوى الكلاس لا نسخة لكل كائن"
    ],
    "answer": 3,
    "explanation": "static يرتبط بالكلاس ذاته."
  },
  {
    "id": "java-11-002",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "هل تستطيع static Method استخدام this؟",
    "options": [
      "لا، لأنها لا تعمل على كائن محدد",
      "نعم دائماً",
      "نعم إذا كانت public",
      "نعم داخل main فقط"
    ],
    "answer": 0,
    "explanation": "لا يوجد كائن حالي داخل سياق static."
  },
  {
    "id": "java-11-003",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "ما الطريقة المفضلة لاستدعاء static Method؟",
    "options": [
      "باسم Package",
      "باسم الكلاس مثل Math.max(a,b)",
      "عبر Constructor",
      "باستخدام super فقط"
    ],
    "answer": 1,
    "explanation": "الاستدعاء باسم الكلاس يوضح طبيعتها المشتركة."
  },
  {
    "id": "java-11-004",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "ماذا يمنع final على متغير محلي؟",
    "options": [
      "قراءته",
      "استخدامه في حساب",
      "إعادة إسناد قيمة أخرى له بعد تهيئته",
      "تمريره كوسيط"
    ],
    "answer": 2,
    "explanation": "final يثبت الإسناد لا يمنع الاستخدام."
  },
  {
    "id": "java-11-005",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "ماذا يمنع final Class؟",
    "options": [
      "إنشاء كائنات منها",
      "استدعاء Methods الخاصة بها",
      "وضع حقول فيها",
      "الوراثة منها"
    ],
    "answer": 3,
    "explanation": "final على الكلاس يغلق الوراثة."
  },
  {
    "id": "java-11-006",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "ما Enum في Java؟",
    "options": [
      "نوع يمثل مجموعة ثابتة معروفة من القيم",
      "كلاس بلا Constructors",
      "مصفوفة أعداد فقط",
      "Interface بلا Methods"
    ],
    "answer": 0,
    "explanation": "Enum يقيّد القيم الممكنة بمجموعة محددة."
  },
  {
    "id": "java-11-007",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "ماذا تعيد Enum.values()؟",
    "options": [
      "أول ثابت فقط",
      "Array يحتوي ثوابت Enum بترتيب إعلانها",
      "عدد الثوابت",
      "أسماء الثوابت كنص واحد"
    ],
    "answer": 1,
    "explanation": "values() تعيد كل الثوابت مرتبة كإعلانها."
  },
  {
    "id": "java-11-008",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "ماذا تعيد ordinal() لثابت Enum؟",
    "options": [
      "اسمه النصي",
      "قيمة حقل مخصص",
      "موضعه الصفري في ترتيب الإعلان",
      "عدد مرات استخدامه"
    ],
    "answer": 2,
    "explanation": "ordinal يبدأ من صفر."
  },
  {
    "id": "java-11-009",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "ماذا تعيد name() لثابت Enum؟",
    "options": [
      "قيمة toString مخصصة دائماً",
      "موضعه الرقمي",
      "اسم الكلاس",
      "اسم الثابت كما أُعلن تماماً"
    ],
    "answer": 3,
    "explanation": "name() يعيد الاسم المعلن ولا يُعاد تعريفه."
  },
  {
    "id": "java-11-010",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "ما Record في Java؟",
    "options": [
      "كلاس بيانات مختصر يعلن Components ويولّد أعضاء قياسية تلقائياً",
      "نوع قاعدة بيانات",
      "Interface للملفات",
      "كلاس قابل للوراثة بحرية"
    ],
    "answer": 0,
    "explanation": "Records مصممة لحمل بيانات غير قابلة للتغيير باختصار."
  },
  {
    "id": "java-11-011",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "كيف يُقرأ Component اسمه x في Record point؟",
    "options": [
      "point.x",
      "point.x()",
      "point.getX() حتماً",
      "point[x]"
    ],
    "answer": 1,
    "explanation": "Accessor في Record باسم Component نفسه مع قوسين."
  },
  {
    "id": "java-11-012",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "متى يعمل static Initializer Block؟",
    "options": [
      "عند إنشاء كل كائن",
      "عند حذف الكائن",
      "عند تهيئة الكلاس أول مرة قبل استخدامه الفعلي",
      "بعد انتهاء main"
    ],
    "answer": 2,
    "explanation": "static block لتهيئة حالة الكلاس مرة واحدة."
  },
  {
    "id": "java-11-013",
    "topic": "Static, final, enums and records",
    "difficulty": "easy",
    "question": "ما ناتج هذا البرنامج الذي ينشئ كائنين من Counter ذي حقل static؟",
    "code": "class Counter { static int count; Counter() { count++; } } public class Main { public static void main(String[] args) { new Counter(); new Counter(); System.out.println(Counter.count); } }",
    "options": [
      "1",
      "0",
      "خطأ تجميع",
      "2"
    ],
    "answer": 3,
    "explanation": "count مشترك بين الكائنين فيزداد مرتين."
  },
  {
    "id": "java-11-014",
    "topic": "Static, final, enums and records",
    "difficulty": "medium",
    "question": "ما ترتيب تهيئة static Fields وstatic Blocks؟",
    "options": [
      "بترتيب ظهورها النصي في الكلاس",
      "الحقول كلها بعد Blocks دائماً",
      "Blocks أولاً دائماً",
      "حسب الأبجدية"
    ],
    "answer": 0,
    "explanation": "التهيئة الساكنة تتبع ترتيب النص."
  },
  {
    "id": "java-11-015",
    "topic": "Static, final, enums and records",
    "difficulty": "medium",
    "question": "ما Blank Final Field؟",
    "options": [
      "حقل final قيمته null دائماً",
      "حقل final يُعلن دون قيمة ويجب إسناده مرة واحدة في كل Constructor أو Initializer",
      "حقل static بلا قيمة",
      "متغير محلي غير مهيأ"
    ],
    "answer": 1,
    "explanation": "Blank final يؤجل الإسناد الوحيد للإنشاء."
  },
  {
    "id": "java-11-016",
    "topic": "Static, final, enums and records",
    "difficulty": "medium",
    "question": "ما Effectively Final؟",
    "options": [
      "متغير static نهائي",
      "حقل private",
      "متغير لا يُعاد إسناده بعد تهيئته رغم غياب كلمة final",
      "ثابت Enum"
    ],
    "answer": 2,
    "explanation": "المفهوم مهم خصوصاً مع Lambdas والكلاسات الداخلية."
  },
  {
    "id": "java-11-017",
    "topic": "Static, final, enums and records",
    "difficulty": "medium",
    "question": "ما مستوى وصول Constructor في Enum؟",
    "options": [
      "public دائماً",
      "protected فقط",
      "package-private فقط",
      "private ضمنياً ولا يمكن جعله public"
    ],
    "answer": 3,
    "explanation": "منع الإنشاء الخارجي يحفظ مجموعة الثوابت المغلقة."
  },
  {
    "id": "java-11-018",
    "topic": "Static, final, enums and records",
    "difficulty": "medium",
    "question": "كيف يحمل ثابت Enum بيانات إضافية مثل كود رقمي؟",
    "options": [
      "بتمرير قيمة إلى Enum Constructor وتخزينها في حقل",
      "باستخدام extends",
      "بتعديل ordinal يدوياً",
      "بإنشاء كائنات جديدة وقت التشغيل"
    ],
    "answer": 0,
    "explanation": "Enum Constants تستطيع تمرير وسائط لConstructor الخاص."
  },
  {
    "id": "java-11-019",
    "topic": "Static, final, enums and records",
    "difficulty": "medium",
    "question": "ما ميزة switch على Enum؟",
    "options": [
      "يحوّل Enum إلى int",
      "يمكن كتابة أسماء الثوابت دون تأهيلها باسم النوع داخل case",
      "يسمح بقيم خارج Enum",
      "يلغي الحاجة إلى default دائماً"
    ],
    "answer": 1,
    "explanation": "case MONDAY يكفي داخل switch على نوع Enum."
  },
  {
    "id": "java-11-020",
    "topic": "Static, final, enums and records",
    "difficulty": "medium",
    "question": "ما Canonical Constructor في Record؟",
    "options": [
      "Constructor بلا وسائط دائماً",
      "Method لإنشاء نسخة",
      "Constructor بوسائط تطابق Components كلها بترتيبها وأنواعها",
      "Constructor موروث من Object"
    ],
    "answer": 2,
    "explanation": "Record يولّد Canonical Constructor تلقائياً ما لم يُعرّف."
  },
  {
    "id": "java-11-021",
    "topic": "Static, final, enums and records",
    "difficulty": "medium",
    "question": "أي Methods يولّدها Record تلقائياً؟",
    "options": [
      "setters لكل Component",
      "clone وfinalize",
      "compareTo دائماً",
      "equals وhashCode وtoString وAccessors للComponents"
    ],
    "answer": 3,
    "explanation": "التوليد القياسي لا يشمل Setters لأن الحقول final."
  },
  {
    "id": "java-11-022",
    "topic": "Static, final, enums and records",
    "difficulty": "medium",
    "question": "ما صفة حقول Record المقابلة لـ Components؟",
    "options": [
      "private final",
      "public mutable",
      "static final",
      "protected"
    ],
    "answer": 0,
    "explanation": "Components تُخزن في حقول خاصة ثابتة."
  },
  {
    "id": "java-11-023",
    "topic": "Static, final, enums and records",
    "difficulty": "medium",
    "question": "حقل final List<String> items: ما المسموح؟",
    "options": [
      "إسناد قائمة أخرى",
      "إضافة عناصر للقائمة، دون إسناد قائمة أخرى للحقل",
      "لا تعديل إطلاقاً",
      "حذف الحقل"
    ],
    "answer": 1,
    "explanation": "final يثبت المرجع لا محتوى الكائن."
  },
  {
    "id": "java-11-024",
    "topic": "Static, final, enums and records",
    "difficulty": "hard",
    "question": "عند تهيئة Subclass، ما ترتيب static Initializers؟",
    "options": [
      "Subclass أولاً",
      "حسب اسم الكلاس",
      "Superclass أولاً ثم Subclass",
      "بالتوازي دون ترتيب"
    ],
    "answer": 2,
    "explanation": "تهيئة الأب الساكنة تسبق الابن."
  },
  {
    "id": "java-11-025",
    "topic": "Static, final, enums and records",
    "difficulty": "hard",
    "question": "لماذا مقارنة ثوابت Enum بـ == آمنة ومفضلة غالباً؟",
    "options": [
      "لأن Enum أعداد صحيحة",
      "لأن equals ممنوعة",
      "لأن == تقارن النصوص",
      "لأن كل ثابت نسخة وحيدة، و== تتعامل مع null دون NullPointerException"
    ],
    "answer": 3,
    "explanation": "هوية الثابت وحيدة فتكفي المقارنة المرجعية."
  },
  {
    "id": "java-11-026",
    "topic": "Static, final, enums and records",
    "difficulty": "hard",
    "question": "ما وظيفة Compact Constructor في Record؟",
    "options": [
      "التحقق من Components أو تطبيعها قبل الإسناد التلقائي للحقول",
      "حذف Components",
      "جعل Record قابلاً للتعديل",
      "إضافة وراثة"
    ],
    "answer": 0,
    "explanation": "Compact Constructor يختصر التحقق دون إعادة إسناد يدوية."
  },
  {
    "id": "java-11-027",
    "topic": "Static, final, enums and records",
    "difficulty": "hard",
    "question": "لماذا لا يستطيع Record أن يرث كلاساً آخر؟",
    "options": [
      "لأنه Interface",
      "لأنه يرث ضمنياً java.lang.Record، وJava لا تسمح بوراثة كلاسين",
      "لأن حقوله public",
      "لأنه بلا Constructor"
    ],
    "answer": 1,
    "explanation": "Record يستطيع تنفيذ Interfaces لا وراثة Class."
  },
  {
    "id": "java-11-028",
    "topic": "Static, final, enums and records",
    "difficulty": "hard",
    "question": "هل يمكن تعريف Instance Method في Subclass بنفس Signature لـ static Method في Superclass؟",
    "options": [
      "نعم ويحدث Overriding",
      "نعم إذا اختلف الإرجاع فقط",
      "لا، خطأ تجميع لأن static لا تُعاد كتابتها كـ Instance",
      "نعم مع @Override"
    ],
    "answer": 2,
    "explanation": "تعارض static/instance في نفس Signature ممنوع."
  },
  {
    "id": "java-11-029",
    "topic": "Static, final, enums and records",
    "difficulty": "hard",
    "question": "كيف يعطي Enum سلوكاً مختلفاً لكل ثابت؟",
    "options": [
      "بتغيير ordinal",
      "باستخدام instanceof فقط",
      "بجعل الثوابت public static",
      "بإعلان Abstract Method في Enum وتنفيذها داخل جسم كل ثابت"
    ],
    "answer": 3,
    "explanation": "Constant-specific Class Bodies تخصص السلوك لكل قيمة."
  },
  {
    "id": "java-11-030",
    "topic": "Static, final, enums and records",
    "difficulty": "hard",
    "question": "ما ناتج هذا البرنامج الذي يحتوي static block وmain؟",
    "code": "public class Main { static { System.out.print(\"A\"); } public static void main(String[] args) { System.out.print(\"B\"); } }",
    "options": [
      "AB",
      "BA",
      "A فقط",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "static block يعمل عند تهيئة الكلاس قبل main."
  },
  {
    "id": "java-12-001",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما Exception في Java؟",
    "options": [
      "تعليق في الكود",
      "حدث غير طبيعي أثناء التنفيذ يمثل خطأ أو حالة استثنائية قابلة للمعالجة",
      "نوع بيانات رقمي",
      "اسم Package"
    ],
    "answer": 1,
    "explanation": "الاستثناء كائن يصف مشكلة وقت التشغيل."
  },
  {
    "id": "java-12-002",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما دور try Block؟",
    "options": [
      "تنفيذ الكود مرتين",
      "منع كل الأخطاء",
      "احتواء الكود الذي قد يرمي Exception لمراقبته",
      "حذف الاستثناءات"
    ],
    "answer": 2,
    "explanation": "try يحدد نطاق المعالجة."
  },
  {
    "id": "java-12-003",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما دور catch Block؟",
    "options": [
      "إنشاء Package",
      "إعادة تشغيل البرنامج",
      "تحويل الكود إلى static",
      "معالجة Exception من نوع محدد عند حدوثه"
    ],
    "answer": 3,
    "explanation": "catch يستقبل الاستثناء المطابق ويعالجه."
  },
  {
    "id": "java-12-004",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "متى يعمل finally Block عادة؟",
    "options": [
      "بعد try/catch سواء حدث Exception أم لم يحدث",
      "عند النجاح فقط",
      "عند الفشل فقط",
      "قبل try"
    ],
    "answer": 0,
    "explanation": "finally مناسب للتنظيف المضمون تقريباً."
  },
  {
    "id": "java-12-005",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما الفرق بين throw وthrows؟",
    "options": [
      "هما مترادفان",
      "throw يرمي كائن Exception فعلياً، وthrows يعلن في توقيع Method احتمال رميه",
      "throws يرمي وthrow يعلن",
      "كلاهما للتعليقات"
    ],
    "answer": 1,
    "explanation": "الأول جملة تنفيذ والثاني إعلان في التوقيع."
  },
  {
    "id": "java-12-006",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما Checked Exception؟",
    "options": [
      "استثناء لا يحدث أبداً",
      "خطأ في التعليقات",
      "استثناء يفرض المترجم معالجته أو إعلانه بـ throws",
      "استثناء من Error فقط"
    ],
    "answer": 2,
    "explanation": "Checked Exceptions جزء من عقد Method."
  },
  {
    "id": "java-12-007",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "من أي كلاس ترث Unchecked Exceptions عادة؟",
    "options": [
      "Error فقط",
      "Throwable مباشرة حتماً",
      "Object",
      "RuntimeException"
    ],
    "answer": 3,
    "explanation": "RuntimeException وفروعها لا يفرض المترجم معالجتها."
  },
  {
    "id": "java-12-008",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما Error في Java؟",
    "options": [
      "مشكلة خطيرة على مستوى JVM غالباً لا يُتوقع أن يعالجها التطبيق",
      "أي خطأ إدخال بسيط",
      "Checked Exception",
      "رسالة تحذير"
    ],
    "answer": 0,
    "explanation": "مثل OutOfMemoryError وStackOverflowError."
  },
  {
    "id": "java-12-009",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "متى يحدث NullPointerException؟",
    "options": [
      "عند قسمة عدد صحيح على صفر",
      "عند استخدام مرجع null كأنه كائن، كاستدعاء Method عليه",
      "عند تجاوز حدود Array",
      "عند فشل تحويل نص لرقم"
    ],
    "answer": 1,
    "explanation": "استخدام null في موضع كائن يرمي NPE."
  },
  {
    "id": "java-12-010",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما ناتج قسمة عدد صحيح على صفر في Java؟",
    "options": [
      "Infinity",
      "0",
      "ArithmeticException",
      "NaN"
    ],
    "answer": 2,
    "explanation": "قسمة الأعداد الصحيحة على صفر استثناء، بخلاف floating-point."
  },
  {
    "id": "java-12-011",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "متى يحدث ArrayIndexOutOfBoundsException؟",
    "options": [
      "عند إنشاء Array فارغة",
      "عند قراءة العنصر الأول",
      "عند ترتيب Array",
      "عند الوصول إلى Index خارج حدود Array"
    ],
    "answer": 3,
    "explanation": "Index السالب أو المساوي للطول أو أكبر خارج الحدود."
  },
  {
    "id": "java-12-012",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما ترتيب catch Blocks الصحيح عند وجود أنواع مرتبطة بالوراثة؟",
    "options": [
      "الأخص (Subclass) قبل الأعم (Superclass)",
      "الأعم قبل الأخص",
      "حسب الأبجدية",
      "لا يهم الترتيب"
    ],
    "answer": 0,
    "explanation": "الأعم أولاً يجعل الأخص غير قابل للوصول."
  },
  {
    "id": "java-12-013",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما Multi-catch؟",
    "options": [
      "تكرار try عدة مرات",
      "معالجة عدة أنواع Exception في catch واحد مفصولة بـ |",
      "catch داخل catch حتماً",
      "رمي عدة استثناءات معاً"
    ],
    "answer": 1,
    "explanation": "Multi-catch يقلل تكرار معالجة متماثلة."
  },
  {
    "id": "java-12-014",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ماذا يعرض Stack Trace؟",
    "options": [
      "قيم كل المتغيرات دائماً",
      "كود JVM الداخلي كاملاً",
      "تسلسل استدعاءات Methods التي أدت إلى Exception ومواضعها",
      "أسماء Packages فقط"
    ],
    "answer": 2,
    "explanation": "Stack Trace يساعد على تتبع مصدر الخطأ."
  },
  {
    "id": "java-12-015",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "Method تستدعي كوداً يرمي IOException Checked ولا تعالجه: ما الواجب؟",
    "options": [
      "تجاهله",
      "تحويله إلى تعليق",
      "جعله static",
      "إعلان throws IOException أو نوع أوسع مناسب في توقيعها"
    ],
    "answer": 3,
    "explanation": "Checked Exception يجب أن يُعالج أو يُعلن."
  },
  {
    "id": "java-12-016",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "سؤال عن التجميع: catch(Exception e) قبل catch(IOException e) في نفس try. ما النتيجة؟",
    "options": [
      "خطأ تجميع لأن catch الثاني غير قابل للوصول",
      "يعمل ويختار الثاني",
      "يعمل ويختار الأول دائماً",
      "تحذير فقط"
    ],
    "answer": 0,
    "explanation": "IOException فرع من Exception فيُبتلع قبله."
  },
  {
    "id": "java-12-017",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "هل يعمل finally إذا نفّذ try جملة return؟",
    "options": [
      "لا أبداً",
      "نعم، يعمل قبل إتمام الإرجاع عادة",
      "يعمل بعد عودة المستدعي",
      "يعمل عند حدوث خطأ فقط"
    ],
    "answer": 1,
    "explanation": "finally يسبق خروج Method حتى مع return."
  },
  {
    "id": "java-12-018",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما أثر return داخل finally على قيمة return في try؟",
    "options": [
      "لا أثر",
      "تُجمع القيمتان",
      "قيمة finally تطغى وتلغي قيمة try، وهو أسلوب خطير",
      "خطأ تجميع دائماً"
    ],
    "answer": 2,
    "explanation": "return في finally قد يبتلع أيضاً Exception قيد الانتشار."
  },
  {
    "id": "java-12-019",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما فائدة try-with-resources؟",
    "options": [
      "فتح ملفات أكثر",
      "منع كل الاستثناءات",
      "تحويل المورد إلى static",
      "إغلاق الموارد تلقائياً عند انتهاء try حتى عند حدوث Exception"
    ],
    "answer": 3,
    "explanation": "يضمن close() دون finally يدوي مطول."
  },
  {
    "id": "java-12-020",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما الشرط لاستخدام مورد في try-with-resources؟",
    "options": [
      "أن ينفذ AutoCloseable (أو Closeable الفرعي منه)",
      "أن يكون String",
      "أن يكون final class",
      "أن يرث Exception"
    ],
    "answer": 0,
    "explanation": "المترجم يستدعي close() من AutoCloseable."
  },
  {
    "id": "java-12-021",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "كيف تُعرّف Custom Checked Exception؟",
    "options": [
      "يرث Error",
      "كلاس يرث Exception دون أن يكون فرع RuntimeException",
      "يرث Object فقط",
      "يستخدم throws في اسمه"
    ],
    "answer": 1,
    "explanation": "الوراثة من Exception تجعله Checked غالباً."
  },
  {
    "id": "java-12-022",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "كيف تُعرّف Custom Unchecked Exception؟",
    "options": [
      "يرث IOException",
      "يرث Throwable فقط",
      "كلاس يرث RuntimeException",
      "يعلن throws في Constructor"
    ],
    "answer": 2,
    "explanation": "فرع RuntimeException غير مفروض المعالجة."
  },
  {
    "id": "java-12-023",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما Exception Chaining؟",
    "options": [
      "استدعاء catch عدة مرات",
      "رمي نفس الاستثناء بلا توقف",
      "حذف Stack Trace",
      "ربط Exception جديد بالسبب الأصلي cause للحفاظ على سياق الخطأ"
    ],
    "answer": 3,
    "explanation": "Cause يحفظ الجذر عند ترجمة الاستثناء لطبقة أعلى."
  },
  {
    "id": "java-12-024",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "متى يحدث NumberFormatException؟",
    "options": [
      "عند فشل تحويل نص إلى رقم مثل Integer.parseInt(\"abc\")",
      "عند طباعة رقم",
      "عند جمع عددين",
      "عند إنشاء Array"
    ],
    "answer": 0,
    "explanation": "صيغة النص لا تمثل رقماً صالحاً."
  },
  {
    "id": "java-12-025",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما الفرق الدلالي بين IllegalArgumentException وIllegalStateException؟",
    "options": [
      "لا فرق",
      "الأول وسيط غير صالح، والثاني حالة كائن لا تسمح بالعملية حالياً",
      "الأول Checked والثاني Error",
      "الثاني للوسائط فقط"
    ],
    "answer": 1,
    "explanation": "التمييز يوضح سبب الرفض للمستدعي."
  },
  {
    "id": "java-12-026",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما ناتج هذا البرنامج الذي يرمي RuntimeException داخل try مع catch وfinally؟",
    "code": "public class Main { public static void main(String[] args) { try { throw new RuntimeException(); } catch (RuntimeException e) { System.out.print(\"caught \"); } finally { System.out.print(\"finally\"); } } }",
    "options": [
      "finally caught",
      "caught فقط",
      "caught finally",
      "خطأ تجميع"
    ],
    "answer": 2,
    "explanation": "catch يعمل ثم finally بعده."
  },
  {
    "id": "java-12-027",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "في try-with-resources حدث Exception في الجسم وآخر أثناء close(): ماذا يحدث للثاني؟",
    "options": [
      "يحل محل الأول دائماً",
      "يختفي دون أثر",
      "يوقف JVM",
      "يُرفق كـ Suppressed Exception بالأول بدل أن يطغى عليه"
    ],
    "answer": 3,
    "explanation": "Suppressed يحفظ خطأ الإغلاق مع الاستثناء الرئيسي."
  },
  {
    "id": "java-12-028",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "إذا رمى finally استثناءً بينما Exception آخر قيد الانتشار، ما النتيجة؟",
    "options": [
      "استثناء finally يطغى ويضيع الأصلي ما لم يُحفظ صراحة",
      "يندمجان تلقائياً كـ Suppressed",
      "يُختار الأصلي دائماً",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "لهذا يُتجنب رمي الاستثناءات من finally."
  },
  {
    "id": "java-12-029",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "بأي ترتيب تُغلق موارد try-with-resources المتعددة؟",
    "options": [
      "بترتيب إعلانها",
      "بعكس ترتيب إعلانها",
      "حسب حجم المورد",
      "بالتوازي"
    ],
    "answer": 1,
    "explanation": "الإغلاق العكسي يحترم اعتماد الموارد اللاحقة على السابقة."
  },
  {
    "id": "java-12-030",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "Method الأب تعلن throws IOException. أي إعلان يجوز في Override؟",
    "options": [
      "throws Exception لأنه أوسع",
      "throws SQLException إضافة جديدة",
      "throws FileNotFoundException لأنه أضيق من IOException",
      "أي Checked Exception"
    ],
    "answer": 2,
    "explanation": "Override لا يوسّع Checked Exceptions المعلنة."
  },
  {
    "id": "java-12-031",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "ما Precise Rethrow في Java 7+؟",
    "options": [
      "رمي نسخة جديدة بلا سبب",
      "التقاط كل Throwable",
      "حذف cause",
      "إعادة رمي الاستثناء الملتقط مع إعلان أنواعه الدقيقة الممكنة في throws"
    ],
    "answer": 3,
    "explanation": "المترجم يحلل الأنواع الفعلية التي قد تُعاد رميتها."
  },
  {
    "id": "java-12-032",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "لماذا لا يُنصح عادة بـ catch(Throwable) في كود التطبيق؟",
    "options": [
      "قد يبتلع Errors خطيرة ويخفي مشاكل لا يستطيع التطبيق التعافي منها",
      "لأنه خطأ تجميع دائماً",
      "لأنه يمنع finally",
      "لأنه يحوّل الخطأ إلى null"
    ],
    "answer": 0,
    "explanation": "المعالجة الواسعة تخفي أعطالاً يجب أن تظهر."
  },
  {
    "id": "java-12-033",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "عند التقاط InterruptedException دون إعادة رميه، ما الممارسة الصحيحة غالباً؟",
    "options": [
      "تجاهله دائماً",
      "إعادة ضبط Interrupt Flag باستدعاء Thread.currentThread().interrupt()",
      "تحويله إلى NullPointerException",
      "إيقاف JVM"
    ],
    "answer": 1,
    "explanation": "حفظ إشارة المقاطعة يتيح للطبقات الأعلى الاستجابة."
  },
  {
    "id": "java-12-034",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "سؤال عن التجميع: catch(IOException | FileNotFoundException e) ما حكمه؟",
    "options": [
      "صحيح ومفضل",
      "صحيح إذا كانا في نفس Package",
      "خطأ تجميع لأن النوعين مرتبطان بالوراثة في Multi-catch",
      "تحذير فقط"
    ],
    "answer": 2,
    "explanation": "Multi-catch يمنع الأنواع التي أحدهما فرع الآخر."
  },
  {
    "id": "java-12-035",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "Constructor يفتح مورداً ثم يرمي Exception قبل اكتمال الإنشاء. ما الخطر وكيف يُعالج؟",
    "options": [
      "لا خطر لأن الكائن لم يكتمل",
      "يُغلق تلقائياً دائماً",
      "يتحول المورد إلى static",
      "قد يتسرب المورد؛ يجب إغلاقه في مسار الفشل أو استخدام Factory مع try-with-resources"
    ],
    "answer": 3,
    "explanation": "فشل الإنشاء لا يضمن تنظيف الموارد المفتوحة يدوياً."
  },
  {
    "id": "java-13-001",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "ما الخاصيتان الأساسيتان لواجهة List في Java؟",
    "options": [
      "تحفظ ترتيب الإدخال وتسمح بالعناصر المكررة",
      "لا تسمح بالتكرار وترتب العناصر تلقائياً",
      "تحفظ أزواج مفتاح/قيمة فقط",
      "تخرج العناصر دائماً بترتيب الأولوية"
    ],
    "answer": 0,
    "explanation": "List مجموعة مرتبة بالمواضع (index) وتسمح بتكرار العنصر نفسه أكثر من مرة."
  },
  {
    "id": "java-13-002",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "على ماذا تعتمد ArrayList داخلياً، وما العملية الأسرع فيها عادة؟",
    "options": [
      "عقد مرتبطة، والوصول بالـ index بزمن O(1)",
      "مصفوفة قابلة للنمو، والوصول العشوائي بالـ index بزمن O(1)",
      "جدول تجزئة، والبحث بالمفتاح بزمن O(1)",
      "شجرة متوازنة، والترتيب التلقائي للعناصر"
    ],
    "answer": 1,
    "explanation": "ArrayList تخزن العناصر في مصفوفة داخلية، لذا get(index) عملية مباشرة بزمن ثابت."
  },
  {
    "id": "java-13-003",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "كيف تخزن LinkedList عناصرها؟",
    "options": [
      "في مصفوفة واحدة متصلة في الذاكرة",
      "في جدول تجزئة حسب hashCode",
      "في عقد (nodes) مرتبطة ببعضها، كل عقدة تشير إلى التالية والسابقة",
      "في شجرة بحث ثنائية مرتبة"
    ],
    "answer": 2,
    "explanation": "LinkedList في Java قائمة مزدوجة الارتباط (doubly linked)، وكل عنصر داخل عقدة مستقلة."
  },
  {
    "id": "java-13-004",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "ما القاعدة الأساسية لواجهة Set؟",
    "options": [
      "تحفظ العناصر مرتبة حسب موضع الإدخال دائماً",
      "تسمح بالتكرار لكن تمنع null",
      "تربط كل عنصر بقيمة مقابلة",
      "لا تحتوي عناصر مكررة وفق تعريف المساواة الخاص بتنفيذها"
    ],
    "answer": 3,
    "explanation": "Set تمثل مجموعة رياضية: إضافة عنصر مساوٍ لعنصر موجود لا تضيف نسخة ثانية."
  },
  {
    "id": "java-13-005",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "ماذا يمكن افتراضه عن ترتيب المرور (iteration) على عناصر HashSet؟",
    "options": [
      "لا يوجد أي ترتيب مضمون؛ قد يتغير مع تغير المحتوى أو التنفيذ",
      "ترتيب الإدخال دائماً",
      "الترتيب الأبجدي/الطبيعي دائماً",
      "عكس ترتيب الإدخال دائماً"
    ],
    "answer": 0,
    "explanation": "HashSet تعتمد على التجزئة، وترتيب مرورها غير مضمون في المواصفات ولا يجوز الاعتماد عليه."
  },
  {
    "id": "java-13-006",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "كيف ترتب TreeSet عناصرها افتراضياً؟",
    "options": [
      "بترتيب الإدخال",
      "بالترتيب الطبيعي (natural ordering) عبر Comparable أو Comparator معطى",
      "حسب hashCode",
      "بترتيب عكسي لترتيب الإدخال"
    ],
    "answer": 1,
    "explanation": "TreeSet مجموعة مرتبة: تستخدم compareTo للترتيب الطبيعي أو Comparator يمرر للمنشئ."
  },
  {
    "id": "java-13-007",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "ما قاعدة المفاتيح والقيم في Map؟",
    "options": [
      "المفاتيح والقيم كلاهما فريد",
      "المفاتيح يجوز تكرارها والقيم فريدة",
      "المفاتيح فريدة، أما القيم فيجوز تكرارها لمفاتيح مختلفة",
      "لا يجوز تكرار أي منهما"
    ],
    "answer": 2,
    "explanation": "كل مفتاح يرتبط بقيمة واحدة على الأكثر، لكن القيمة نفسها قد ترتبط بعدة مفاتيح."
  },
  {
    "id": "java-13-008",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "كيف تتعامل HashMap مع القيم null؟",
    "options": [
      "تمنع null مفتاحاً وقيمة",
      "تسمح بعدة مفاتيح null",
      "تسمح بقيمة null واحدة فقط",
      "تسمح بمفتاح null واحد وبعدد غير محدود من القيم null"
    ],
    "answer": 3,
    "explanation": "HashMap تسمح بمفتاح null واحد لأن المفاتيح فريدة، وتسمح بقيم null متعددة."
  },
  {
    "id": "java-13-009",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "ما الفرق الأبرز بين Hashtable وHashMap من حيث null والمزامنة؟",
    "options": [
      "Hashtable قديمة ومتزامنة (synchronized) وتمنع null مفتاحاً وقيمة",
      "Hashtable تسمح بـ null وHashMap تمنعه",
      "HashMap متزامنة افتراضياً وHashtable ليست كذلك",
      "لا فرق بينهما إلا في الاسم"
    ],
    "answer": 0,
    "explanation": "Hashtable من الإصدارات الأولى، طرقها synchronized، وترفض null، بعكس HashMap."
  },
  {
    "id": "java-13-010",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "ما مبدأ عمل Queue الأساسية؟",
    "options": [
      "LIFO: آخر عنصر يدخل يخرج أولاً",
      "FIFO: أول عنصر يدخل هو أول عنصر يخرج من رأس الطابور",
      "يخرج العنصر الأكبر دائماً",
      "يخرج عنصر عشوائي"
    ],
    "answer": 1,
    "explanation": "Queue تمثل طابوراً: الإضافة عند الذيل والإخراج من الرأس بترتيب الوصول."
  },
  {
    "id": "java-13-011",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "كيف تحدد PriorityQueue العنصر الذي يخرج أولاً عند poll؟",
    "options": [
      "أقدم عنصر تم إدخاله دائماً",
      "أحدث عنصر تم إدخاله دائماً",
      "العنصر الأصغر وفق الترتيب الطبيعي أو الـ Comparator، لا الأقدم إدخالاً",
      "أكبر عنصر دائماً مهما كان الـ Comparator"
    ],
    "answer": 2,
    "explanation": "PriorityQueue كومة (heap) رأسها العنصر الأقل وفق ترتيب الأولوية المعرف لها."
  },
  {
    "id": "java-13-012",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "ما ميزتا ArrayDeque الأساسيتان؟",
    "options": [
      "ترتب العناصر وتسمح بـ null",
      "متزامنة وتمنع التكرار",
      "تخزن أزواج مفتاح/قيمة",
      "تعمل كـ Queue وكـ Stack بكفاءة، لكنها تمنع العناصر null"
    ],
    "answer": 3,
    "explanation": "ArrayDeque مصفوفة دائرية سريعة للإضافة/الإزالة من الطرفين، وnull ممنوع لأن poll تستخدمه للدلالة على الفراغ."
  },
  {
    "id": "java-13-013",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "ما طبيعة القائمة الناتجة عن List.of(\"a\", \"b\")؟",
    "options": [
      "غير قابلة للتعديل (immutable) وتمنع العناصر null",
      "قابلة للتعديل وتسمح بـ null",
      "ثابتة الحجم لكن set مسموحة",
      "نسخة مرتبة أبجدياً تلقائياً"
    ],
    "answer": 0,
    "explanation": "طرق المصنع List.of تنتج قائمة immutable؛ أي محاولة تعديل ترمي UnsupportedOperationException، وnull ممنوع."
  },
  {
    "id": "java-13-014",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "ماذا يحدث عند تنفيذ Set.of(\"a\", \"a\")؟",
    "options": [
      "ينتج مجموعة بعنصر واحد بصمت",
      "يرمي IllegalArgumentException لوجود عنصر مكرر",
      "ينتج مجموعة بعنصرين مكررين",
      "يرمي NullPointerException"
    ],
    "answer": 1,
    "explanation": "Set.of تتحقق من عدم التكرار وقت الإنشاء وترفض المكرر باستثناء، بعكس HashSet التي تتجاهله."
  },
  {
    "id": "java-13-015",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "ماذا يحدث عند Map.of(\"k\", 1, \"k\", 2)؟",
    "options": [
      "يحتفظ بالقيمة الأخيرة 2 بصمت",
      "يحتفظ بالقيمة الأولى 1 بصمت",
      "يرمي IllegalArgumentException لتكرار المفتاح نفسه",
      "ينتج خريطة بمفتاحين متطابقين"
    ],
    "answer": 2,
    "explanation": "Map.of ترفض المفاتيح المكررة وقت الإنشاء بدل استبدال القيمة كما تفعل put."
  },
  {
    "id": "java-13-016",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "لماذا لا يكفي فحص get(key) == null لمعرفة غياب المفتاح في HashMap؟",
    "options": [
      "لأن get ترمي استثناء عند غياب المفتاح",
      "لأن get تعيد آخر قيمة أضيفت دائماً",
      "لأن HashMap تمنع القيم null أصلاً",
      "لأن المفتاح قد يكون موجوداً وقيمته null فعلاً؛ الصحيح استخدام containsKey"
    ],
    "answer": 3,
    "explanation": "get تعيد null في حالتين: غياب المفتاح أو وجوده بقيمة null، وcontainsKey تميز بينهما."
  },
  {
    "id": "java-13-017",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "easy",
    "question": "ما الطريقة الصحيحة لحذف عناصر أثناء المرور على مجموعة بـ Iterator؟",
    "options": [
      "استخدام iterator.remove() بدل حذف العنصر من المجموعة مباشرة",
      "استدعاء list.remove() داخل حلقة for-each",
      "تعديل المجموعة من خيط آخر أثناء المرور",
      "استدعاء iterator.next() مرتين قبل الحذف"
    ],
    "answer": 0,
    "explanation": "الحذف المباشر أثناء المرور قد يسبب ConcurrentModificationException، أما iterator.remove() فمصممة لهذا الغرض."
  },
  {
    "id": "java-13-018",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ما تعقيد إضافة عنصر في بداية ArrayList كبيرة بـ add(0, x)؟",
    "options": [
      "O(1) دائماً لأن المصفوفة تنمو تلقائياً",
      "O(n) لأن بقية العناصر تُزاح موضعاً واحداً في المصفوفة الداخلية",
      "O(log n) لأنها شجرة متوازنة",
      "O(1) لأن العناصر عقد مرتبطة"
    ],
    "answer": 1,
    "explanation": "الإدراج في موضع مبكر يتطلب إزاحة كل العناصر التالية، فيكون الزمن خطياً مع الحجم."
  },
  {
    "id": "java-13-019",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ما تعقيد get(index) في LinkedList لموضع في المنتصف؟",
    "options": [
      "O(1) كالمصفوفة تماماً",
      "O(log n) بالبحث الثنائي",
      "O(n) لأن الوصول يتطلب تتبع العقد من أحد الطرفين",
      "O(1) لأن كل عقدة تعرف موضعها"
    ],
    "answer": 2,
    "explanation": "لا يوجد وصول عشوائي حقيقي في القائمة المرتبطة؛ يجب اجتياز العقد حتى الموضع المطلوب."
  },
  {
    "id": "java-13-020",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "أضيف كائنان من كلاس مخصص إلى HashSet وهما متساويان بـ equals لكن الكلاس لم يعرف hashCode. ما النتيجة المحتملة؟",
    "code": "class Point { int x; Point(int x){this.x=x;} public boolean equals(Object o){ return o instanceof Point p && p.x==x; } }",
    "options": [
      "يُرفض الثاني حتماً لأن equals كافية وحدها",
      "يُرمى استثناء وقت الإضافة",
      "يُستبدل الأول بالثاني تلقائياً",
      "قد يدخل الكائنان معاً لأن hashCode الافتراضي مختلف فيقعان في مواضع مختلفة"
    ],
    "answer": 3,
    "explanation": "عقد equals/hashCode يفرض تساوي hashCode للكائنات المتساوية؛ بدونه قد لا تجد HashSet التطابق أصلاً."
  },
  {
    "id": "java-13-021",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "على ماذا تعتمد TreeSet لاعتبار عنصرين مكررين؟",
    "options": [
      "نتيجة المقارنة صفراً (compareTo أو Comparator) لا equals بالضرورة",
      "equals وhashCode معاً دائماً",
      "تطابق المرجع == فقط",
      "hashCode وحده"
    ],
    "answer": 0,
    "explanation": "TreeSet تستخدم المقارنة للترتيب والفرادة معاً، لذا يُنصح بأن تكون المقارنة متسقة مع equals."
  },
  {
    "id": "java-13-022",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ماذا تعيد map.put(key, newValue) إذا كان المفتاح موجوداً مسبقاً؟",
    "options": [
      "القيمة الجديدة دائماً",
      "القيمة السابقة المرتبطة بالمفتاح، وتستبدلها بالقيمة الجديدة",
      "null دائماً",
      "true للدلالة على نجاح الاستبدال"
    ],
    "answer": 1,
    "explanation": "put تعيد القيمة القديمة أو null إن لم يكن للمفتاح قيمة سابقة، وهذا مفيد لاكتشاف الاستبدال."
  },
  {
    "id": "java-13-023",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ما فائدة computeIfAbsent في Map؟",
    "options": [
      "حساب قيمة جديدة واستبدال القديمة دائماً",
      "حذف المفتاح إن غابت قيمته",
      "حساب قيمة وإدخالها فقط إذا غاب المفتاح أو كانت قيمته null، وإعادة القيمة النهائية",
      "إعادة null دائماً دون تعديل الخريطة"
    ],
    "answer": 2,
    "explanation": "computeIfAbsent تختصر نمط: إن غاب المفتاح أنشئ القيمة وخزنها، وهي شائعة مع تجميع القوائم داخل Map."
  },
  {
    "id": "java-13-024",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ كود getOrDefault التالي عند غياب المفتاح؟",
    "code": "Map<String,Integer> m = Map.of(\"a\", 1);\nSystem.out.println(m.getOrDefault(\"b\", 7));",
    "options": [
      "null",
      "1",
      "يرمي NoSuchElementException",
      "7"
    ],
    "answer": 3,
    "explanation": "المفتاح b غائب، فتعيد getOrDefault القيمة الافتراضية المعطاة 7 دون تعديل الخريطة."
  },
  {
    "id": "java-13-025",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "عند المرور على map.entrySet()، ما التعديل المسموح مباشرة؟",
    "options": [
      "تغيير قيمة المدخل الحالي عبر entry.setValue()",
      "إضافة مفاتيح جديدة إلى الخريطة أثناء المرور",
      "حذف مداخل أخرى عبر الخريطة مباشرة",
      "تغيير مفتاح المدخل الحالي"
    ],
    "answer": 0,
    "explanation": "setValue على المدخل أثناء المرور مدعومة في أغلب التنفيذات، أما التعديل البنيوي للخريطة فيسبب ConcurrentModificationException عادة."
  },
  {
    "id": "java-13-026",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ما الفرق بين Collections.unmodifiableList(list) ونسخ القائمة؟",
    "options": [
      "الأولى نسخة عميقة مستقلة تماماً",
      "الأولى عرض (view) يعكس تعديلات القائمة الأصلية ويمنع التعديل عبره فقط",
      "الأولى تمنع تعديل الأصلية أيضاً",
      "لا فرق؛ كلاهما ينسخ العناصر"
    ],
    "answer": 1,
    "explanation": "unmodifiableList تغلف القائمة الأصلية: التعديل عبر الغلاف ممنوع، لكن تعديل الأصلية يظهر من خلاله."
  },
  {
    "id": "java-13-027",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ما سلوك القائمة الناتجة عن Arrays.asList(array)؟",
    "options": [
      "قابلة للنمو بحرية كـ ArrayList",
      "غير قابلة لأي تعديل بما فيه set",
      "ثابتة الحجم ومدعومة بالمصفوفة: set مسموحة وتنعكس على المصفوفة، وadd ممنوعة",
      "نسخة مستقلة لا تؤثر في المصفوفة"
    ],
    "answer": 2,
    "explanation": "Arrays.asList تعيد قائمة بحجم المصفوفة نفسه؛ تغيير عنصر يغير المصفوفة، والإضافة ترمي UnsupportedOperationException."
  },
  {
    "id": "java-13-028",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ماذا يحدث عند تعديل list.subList(1, 3) بإضافة عنصر إليها؟",
    "options": [
      "لا تتأثر القائمة الأصلية إطلاقاً",
      "تُحذف العناصر خارج النطاق من الأصلية",
      "يرمي UnsupportedOperationException دائماً",
      "ينعكس التعديل على القائمة الأصلية لأن subList عرض عليها لا نسخة"
    ],
    "answer": 3,
    "explanation": "subList عرض حي على جزء من القائمة الأصلية، والتعديلات البنيوية عبره تنعكس عليها."
  },
  {
    "id": "java-13-029",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ما الفرق بين طرق Queue: offer/poll/peek وadd/remove/element؟",
    "options": [
      "الأولى تعيد قيمة خاصة عند الفشل (false أو null)، والثانية ترمي استثناء",
      "الأولى للقراءة فقط والثانية للتعديل",
      "لا فرق؛ أسماء بديلة للطرق نفسها",
      "الثانية أسرع دائماً من الأولى"
    ],
    "answer": 0,
    "explanation": "في الطوابير محدودة السعة أو الفارغة: offer/poll/peek تتعامل بقيم إرجاع، بينما add/remove/element ترمي استثناءات."
  },
  {
    "id": "java-13-030",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ماذا تعيد poll() على Queue فارغة، وماذا تفعل remove()؟",
    "options": [
      "كلاهما يعيد null",
      "poll تعيد null، وremove ترمي NoSuchElementException",
      "poll ترمي استثناء وremove تعيد null",
      "كلاهما يرمي IllegalStateException"
    ],
    "answer": 1,
    "explanation": "هذا هو الفرق الجوهري بين عائلتي طرق Queue عند الفراغ."
  },
  {
    "id": "java-13-031",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "لماذا يُفضل استخدام Deque بدل كلاس Stack القديم لتمثيل مكدس؟",
    "options": [
      "لأن Stack لا يدعم push وpop",
      "لأن Deque ترتب العناصر تلقائياً",
      "لأن Stack يرث Vector وطرقه متزامنة بلا داعٍ، بينما ArrayDeque أسرع وأنظف تصميماً",
      "لأن Stack يمنع التكرار"
    ],
    "answer": 2,
    "explanation": "توثيق Java نفسه ينصح بـ Deque (مثل ArrayDeque) بدل Stack الموروث من Vector."
  },
  {
    "id": "java-13-032",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ما خاصية LinkedHashMap الافتراضية، ومتى تفيد؟",
    "options": [
      "ترتب المفاتيح أبجدياً دائماً",
      "تمنع القيم null",
      "متزامنة وآمنة للخيوط",
      "تحفظ ترتيب الإدخال عند المرور، وتفيد عندما يهم ترتيب متوقع للمداخل"
    ],
    "answer": 3,
    "explanation": "LinkedHashMap تضيف قائمة مرتبطة فوق التجزئة فتحفظ ترتيب الإدخال، وبوضع accessOrder تصلح لذاكرة LRU."
  },
  {
    "id": "java-13-033",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ما الفرق العملي بين LinkedHashSet وHashSet؟",
    "options": [
      "LinkedHashSet تحفظ ترتيب الإدخال عند المرور مقابل ذاكرة إضافية بسيطة",
      "LinkedHashSet تسمح بالتكرار",
      "LinkedHashSet ترتب العناصر طبيعياً",
      "HashSet تحفظ ترتيب الإدخال وLinkedHashSet لا"
    ],
    "answer": 0,
    "explanation": "كلاهما يمنع التكرار بالتجزئة، لكن LinkedHashSet تضمن مروراً بترتيب الإدخال."
  },
  {
    "id": "java-13-034",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "medium",
    "question": "ماذا يحدث عند تعديل مجموعة مباشرة أثناء المرور عليها بـ for-each؟",
    "options": [
      "يُتجاهل التعديل بصمت دائماً",
      "غالباً يُرمى ConcurrentModificationException لأن Iterator كاشف للتعديل (fail-fast)",
      "يتوقف المرور دون أي إشارة",
      "تُنسخ المجموعة تلقائياً قبل المرور"
    ],
    "answer": 1,
    "explanation": "أغلب مجموعات java.util تكشف التعديل البنيوي أثناء المرور وترمي الاستثناء؛ الحل iterator.remove() أو removeIf."
  },
  {
    "id": "java-13-035",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "hard",
    "question": "ماذا يحدث داخل HashMap عندما تتصادم مفاتيح كثيرة في الموضع (bucket) نفسه؟",
    "options": [
      "تُحذف المفاتيح الزائدة تلقائياً",
      "تُرفض الإضافات الجديدة باستثناء",
      "قد تتحول سلسلة الموضع إلى شجرة متوازنة (treeification) عند تجاوز عتبة معينة وسعة كافية",
      "تتوقف الخريطة عن قبول مفاتيح جديدة"
    ],
    "answer": 2,
    "explanation": "منذ Java 8 تتحول السلاسل الطويلة في bucket إلى شجرة حمراء-سوداء لتحسين أسوأ حالة من O(n) إلى O(log n)."
  },
  {
    "id": "java-13-036",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "hard",
    "question": "كلاس يعرف equals بحيث يتساوى كائنان، لكن hashCode يعيد قيمة مختلفة لكل كائن. ما أثر ذلك على HashMap؟",
    "options": [
      "لا أثر؛ equals وحدها تحدد البحث",
      "يُرمى استثناء عند الإدخال",
      "تتضاعف سعة الخريطة تلقائياً",
      "قد لا يُعثر على القيمة عند البحث بمفتاح مساوٍ لأن البحث يبدأ من bucket مختلف"
    ],
    "answer": 3,
    "explanation": "البحث بالتجزئة يختار bucket من hashCode أولاً، فإذا اختلف رغم تساوي equals ضاع المدخل عملياً."
  },
  {
    "id": "java-13-037",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "hard",
    "question": "استُخدم كائن قابل للتعديل مفتاحاً في HashMap ثم غُير حقل يدخل في hashCode. ما الخطر؟",
    "options": [
      "قد يصبح المدخل غير قابل للوصول لأن موضعه حُسب بالتجزئة القديمة",
      "تُحدّث الخريطة موضعه تلقائياً",
      "يُحذف المدخل فوراً",
      "لا خطر ما دام equals لم يتغير"
    ],
    "answer": 0,
    "explanation": "المفاتيح يجب أن تكون ثابتة في ما يؤثر على equals/hashCode طوال وجودها في الخريطة أو المجموعة."
  },
  {
    "id": "java-13-038",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "hard",
    "question": "Comparator يقارن الطلاب بالعمر فقط، ووُضع طالبان مختلفان بنفس العمر في TreeSet. ما النتيجة؟",
    "options": [
      "يدخل الاثنان لأن equals مختلفة",
      "يُقبل واحد فقط لأن المقارنة تعيد صفراً فتعتبره TreeSet مكرراً رغم اختلاف equals",
      "يرمي Comparator استثناء",
      "يدخل الاثنان مرتبين بالاسم"
    ],
    "answer": 1,
    "explanation": "فرادة TreeSet مبنية على المقارنة؛ Comparator غير متسق مع equals قد يفقد عناصر متميزة."
  },
  {
    "id": "java-13-039",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "hard",
    "question": "لماذا لا يظهر ترتيب المرور على PriorityQueue مرتباً رغم أن poll يعيد العناصر مرتبة؟",
    "options": [
      "لأن المرور يعيد العناصر بترتيب الإدخال",
      "لأن poll ترتب القائمة كلها عند كل استدعاء",
      "لأن بنيتها كومة (heap) تضمن الأصغر في الرأس فقط، وترتيب بقية العناصر داخلي غير مرتب",
      "لأن العناصر تُخزن في جدول تجزئة"
    ],
    "answer": 2,
    "explanation": "الكومة تضمن خاصية الرأس فقط؛ للحصول على ترتيب كامل يجب إخراج العناصر بـ poll تباعاً أو نسخها وفرزها."
  },
  {
    "id": "java-13-040",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "hard",
    "question": "لماذا إضافة n عنصر إلى ArrayList واحدة تلو الأخرى تعقيدها الكلي O(n) رغم إعادة التخصيص أحياناً؟",
    "options": [
      "لأن المصفوفة لا تنمو أبداً",
      "لأن كل إضافة O(log n) ومجموعها O(n)",
      "لأن العناصر لا تُنسخ عند النمو",
      "لأن كلفة النمو المضاعف موزعة: التعقيد المستهلك (amortized) لكل إضافة O(1)"
    ],
    "answer": 3,
    "explanation": "النمو بنسبة مضاعفة يجعل مجموع كلف النسخ خطياً، فتكون الإضافة الواحدة O(1) بالمعدل المستهلك."
  },
  {
    "id": "java-13-041",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "hard",
    "question": "سيناريو: قائمة ضخمة يُقرأ منها بالـ index عشوائياً باستمرار ونادراً ما تُدرج عناصر في المنتصف. ما الاختيار الأنسب؟",
    "options": [
      "ArrayList لأن الوصول العشوائي O(1) والإدراج النادر كلفته مقبولة",
      "LinkedList لأن وصولها بالـ index أسرع",
      "TreeSet لأنها مرتبة",
      "HashSet لأنها تمنع التكرار"
    ],
    "answer": 0,
    "explanation": "اختيار التنفيذ يتبع نمط الاستخدام: قراءة عشوائية مكثفة تعني مصفوفة، لا عقداً مرتبطة."
  },
  {
    "id": "java-13-042",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "hard",
    "question": "ما فكرة WeakHashMap ومتى تُستخدم؟",
    "options": [
      "خريطة ضعيفة الأداء لكنها متزامنة",
      "مفاتيحها مراجع ضعيفة (weak references) فيزول المدخل عندما يُجمع المفتاح من الذاكرة؛ تفيد للذواكر المرتبطة بحياة الكائن",
      "تمنع حذف المداخل نهائياً",
      "ترتب المفاتيح حسب قوة التجزئة"
    ],
    "answer": 1,
    "explanation": "WeakHashMap تربط عمر المدخل بعمر مفتاحه، وهي مفيدة لبيانات وصفية لا يجب أن تمنع جمع الكائن."
  },
  {
    "id": "java-13-043",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "hard",
    "question": "لماذا تُفضل EnumMap وEnumSet عند العمل مع مفاتيح/عناصر من نوع enum؟",
    "options": [
      "لأنهما تسمحان بمفاتيح من أنواع مختلفة",
      "لأنهما متزامنتان افتراضياً",
      "لأنهما متخصصتان ومدمجتان داخلياً بمصفوفات/بتات، فأسرع وأقل ذاكرة مع أمان نوعي كامل",
      "لأنهما ترتبان العناصر أبجدياً بالاسم"
    ],
    "answer": 2,
    "explanation": "التنفيذات المتخصصة للـ enum تستغل معرفة كل القيم مسبقاً لتحقيق كفاءة عالية."
  },
  {
    "id": "java-13-044",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ كود floorKey وceilingKey التالي؟",
    "code": "NavigableMap<Integer,String> m = new TreeMap<>(Map.of(10,\"a\",20,\"b\",30,\"c\"));\nSystem.out.println(m.floorKey(25) + \" \" + m.ceilingKey(25));",
    "options": [
      "30 20",
      "20 20",
      "null 30",
      "20 30"
    ],
    "answer": 3,
    "explanation": "floorKey يعيد أكبر مفتاح أصغر من أو يساوي 25 وهو 20، وceilingKey أصغر مفتاح أكبر من أو يساوي 25 وهو 30."
  },
  {
    "id": "java-13-045",
    "topic": "Collections: List, Set, Map and Queue",
    "difficulty": "hard",
    "question": "أي وصف أدق لتعقيد عمليات HashMap في الحالة المتوسطة والأسوأ؟",
    "options": [
      "متوسطاً O(1) تقريباً بفضل التجزئة الجيدة، وأسوأ حالة قد تتدهور مع تصادمات كثيرة رغم الشجرة",
      "دائماً O(1) مضموناً في كل الحالات",
      "دائماً O(log n) لأنها شجرة",
      "متوسطاً O(n) وأسوأ حالة O(1)"
    ],
    "answer": 0,
    "explanation": "أداء HashMap احتمالي يعتمد على توزيع التجزئة؛ الشجرة تحسن الأسوأ لكنها لا تجعله ثابتاً مضموناً."
  },
  {
    "id": "java-14-001",
    "topic": "Generics",
    "difficulty": "easy",
    "question": "ما الفائدة الأساسية من Generics في Java؟",
    "options": [
      "تسريع التنفيذ لأن الأنواع تُفحص وقت التشغيل",
      "فحص الأنواع وقت التجميع (compile-time) وتجنب التحويلات اليدوية وأخطاء ClassCastException",
      "السماح بتخزين أي نوع في القائمة نفسها بأمان",
      "إلغاء الحاجة إلى الكلاسات المجردة"
    ],
    "answer": 1,
    "explanation": "Generics تنقل اكتشاف أخطاء النوع من وقت التشغيل إلى وقت التجميع وتجعل الكود أوضح."
  },
  {
    "id": "java-14-002",
    "topic": "Generics",
    "difficulty": "easy",
    "question": "ما نتيجة تجميع كود إضافة عدد إلى List<String> التالي؟",
    "code": "List<String> names = new ArrayList<>();\nnames.add(42);",
    "options": [
      "يعمل ويخزن الرقم كنص \"42\"",
      "يعمل لكن يرمي استثناء وقت التشغيل",
      "خطأ تجميع لأن add تتوقع String لا int",
      "يعمل لأن int يتحول تلقائياً إلى String"
    ],
    "answer": 2,
    "explanation": "المترجم يرفض إضافة Integer إلى List<String>، وهذا هو جوهر أمان الأنواع."
  },
  {
    "id": "java-14-003",
    "topic": "Generics",
    "difficulty": "easy",
    "question": "ماذا يعني رمز الماسة <> في new ArrayList<>()؟",
    "options": [
      "قائمة بلا نوع تقبل أي شيء",
      "قائمة من النوع Object حصراً",
      "إنشاء مصفوفة لا قائمة",
      "استنتاج وسيط النوع من سياق الإسناد بدل كتابته مجدداً"
    ],
    "answer": 3,
    "explanation": "Diamond operator يجعل المترجم يستنتج نوع العنصر من الطرف الأيسر أو سياق الاستدعاء."
  },
  {
    "id": "java-14-004",
    "topic": "Generics",
    "difficulty": "easy",
    "question": "أي توقيع يعرّف طريقة عامة (generic method) تعيد نوعاً يطابق وسيطها؟",
    "options": [
      "<T> T identity(T value)",
      "T identity(T value) دون إعلان سابق دائماً",
      "void <T> identity(T value) كصيغة وحيدة صحيحة",
      "<T> identity(T value) دون نوع إرجاع"
    ],
    "answer": 0,
    "explanation": "إعلان معامل النوع <T> يسبق نوع الإرجاع في تعريف الطريقة العامة."
  },
  {
    "id": "java-14-005",
    "topic": "Generics",
    "difficulty": "easy",
    "question": "ما خطر استخدام النوع الخام (raw type) مثل List دون وسيط نوع؟",
    "options": [
      "يرفض المترجم الكود دائماً",
      "فقدان فحص الأنواع وقت التجميع وظهور تحذيرات unchecked واحتمال أخطاء وقت التشغيل",
      "تصبح القائمة غير قابلة للتعديل",
      "تتحول العناصر كلها إلى String"
    ],
    "answer": 1,
    "explanation": "Raw types موجودة للتوافق مع كود قديم قبل Generics، واستخدامها يلغي حماية المترجم."
  },
  {
    "id": "java-14-006",
    "topic": "Generics",
    "difficulty": "easy",
    "question": "ماذا يعني الرمز <?> في List<?>؟",
    "options": [
      "قائمة تقبل إضافة أي نوع بحرية",
      "قائمة فارغة حتماً",
      "نوع عنصر مجهول (unbounded wildcard): قائمة من نوع ما غير معروف",
      "نوع بدائي مجهول"
    ],
    "answer": 2,
    "explanation": "List<?> تعني قائمة لعنصر من نوع محدد لكن مجهول، فالقراءة تعطي Object والإضافة ممنوعة عدا null."
  },
  {
    "id": "java-14-007",
    "topic": "Generics",
    "difficulty": "easy",
    "question": "ماذا يعني <? extends Number>؟",
    "options": [
      "نوع مجهول هو Number أو نوع أب له",
      "Number نفسه فقط دون فروعه",
      "أي نوع عدا Number",
      "نوع مجهول هو Number أو نوع فرعي منه (حد أعلى upper bound)"
    ],
    "answer": 3,
    "explanation": "extends في wildcard تضع حداً أعلى، فتصلح للقراءة بوصفها Number."
  },
  {
    "id": "java-14-008",
    "topic": "Generics",
    "difficulty": "easy",
    "question": "ماذا يعني <? super Integer>؟",
    "options": [
      "نوع مجهول هو Integer أو نوع أب له (حد أدنى lower bound)",
      "Integer أو نوع فرعي منه فقط",
      "أي نوع عدا Integer",
      "Integer نفسه فقط"
    ],
    "answer": 0,
    "explanation": "super تضع حداً أدنى، فتصلح للإضافة بوصفها مستقبلاً لقيم Integer."
  },
  {
    "id": "java-14-009",
    "topic": "Generics",
    "difficulty": "easy",
    "question": "ماذا يفرض الإعلان class Box<T extends Number>؟",
    "options": [
      "T يمكن أن يكون أي نوع بما فيه String",
      "وسيط النوع عند الاستخدام يجب أن يكون Number أو فرعاً منه",
      "Box ترث Number تلقائياً",
      "T هو Number نفسه حتماً"
    ],
    "answer": 1,
    "explanation": "الحد على معامل النوع يقيد الأنواع المسموحة ويتيح استدعاء طرق Number على قيم T."
  },
  {
    "id": "java-14-010",
    "topic": "Generics",
    "difficulty": "easy",
    "question": "كيف تُكتب حدود متعددة لمعامل نوع واحد؟",
    "options": [
      "<T extends Comparable<T>, Serializable>",
      "<T extends Comparable<T> + Serializable>",
      "<T extends Comparable<T> & Serializable> مع وضع الكلاس أولاً إن وجد",
      "لا يمكن وضع أكثر من حد إطلاقاً"
    ],
    "answer": 2,
    "explanation": "الحدود المتعددة تُفصل بـ &، وإن وجد كلاس فيجب أن يكون الحد الأول."
  },
  {
    "id": "java-14-011",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "ماذا تعني قاعدة PECS في استخدام wildcards؟",
    "options": [
      "Public Extends, Class Super",
      "القراءة بـ super والكتابة بـ extends",
      "استخدام extends دائماً في كل الحالات",
      "Producer Extends, Consumer Super: المنتج للقراءة بـ extends والمستهلك للكتابة بـ super"
    ],
    "answer": 3,
    "explanation": "قاعدة PECS تلخص اختيار wildcard حسب اتجاه تدفق البيانات."
  },
  {
    "id": "java-14-012",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "لماذا يرفض المترجم list.add(5) عندما تكون list من نوع List<? extends Number>؟",
    "options": [
      "لأن نوع العنصر الفعلي مجهول؛ فقد تكون القائمة List<Double> فلا يصح إدخال Integer",
      "لأن Number كلاس مجرد لا يقبل قيماً",
      "لأن القوائم ذات wildcard غير قابلة للتعديل بنيوياً دائماً",
      "لأن الرقم 5 يحتاج تحويلاً صريحاً إلى Number"
    ],
    "answer": 0,
    "explanation": "المترجم لا يعرف النوع الدقيق تحت الحد الأعلى، فيمنع الإضافة حفاظاً على سلامة النوع عدا null."
  },
  {
    "id": "java-14-013",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "ما نوع القيمة المقروءة من List<? super Integer> عبر get(0)؟",
    "options": [
      "Integer دائماً",
      "Object لأن النوع الفعلي قد يكون أي أب لـ Integer",
      "Number دائماً",
      "لا يمكن القراءة منها إطلاقاً"
    ],
    "answer": 1,
    "explanation": "مع super نعرف ما يمكن إدخاله، أما القراءة فلا تضمن إلا Object."
  },
  {
    "id": "java-14-014",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "ماذا يعني محو الأنواع (type erasure)؟",
    "options": [
      "تُحذف القوائم الفارغة وقت التشغيل",
      "تتحول كل الأنواع إلى String وقت التشغيل",
      "معلومات وسيط النوع موجودة وقت التجميع وتُمحى وقت التشغيل، فـ List<String> وList<Integer> الكلاس نفسه",
      "يُمنع استخدام Generics مع الكلاسات"
    ],
    "answer": 2,
    "explanation": "بسبب erasure لا يستطيع وقت التشغيل التمييز بين List<String> وList<Integer>، وكلاهما ArrayList."
  },
  {
    "id": "java-14-015",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "لماذا لا يمكن كتابة new T() داخل كلاس عام؟",
    "options": [
      "لأن T نوع بدائي دائماً",
      "لأن المنشئات ممنوعة في الكلاسات العامة",
      "لأن new تعمل مع المصفوفات فقط",
      "لأن T مجهول وقت التشغيل بعد المحو، فلا يعرف المترجم أي منشئ يستدعي"
    ],
    "answer": 3,
    "explanation": "الحل الشائع تمرير Supplier<T> أو Class<T> لإنشاء النسخ."
  },
  {
    "id": "java-14-016",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "لماذا يُمنع إنشاء مصفوفة عامة مثل new T[10]؟",
    "options": [
      "لأن المصفوفات تعرف نوع عنصرها وقت التشغيل بينما T ممحو، فيُمنع الإنشاء المباشر",
      "لأن حجم 10 غير مسموح للمصفوفات العامة",
      "لأن المصفوفات لا تقبل أنواعاً مرجعية",
      "لأن T يجب أن يكون بدائياً"
    ],
    "answer": 0,
    "explanation": "البدائل: استخدام List<T> أو إنشاء مصفوفة عبر Array.newInstance مع Class<T> وتحويل غير مفحوص."
  },
  {
    "id": "java-14-017",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "لماذا لا تستطيع طريقة static استخدام معامل نوع الكلاس T؟",
    "options": [
      "لأن الطرق الساكنة لا تقبل وسائط",
      "لأن T مرتبط بنسخة الكلاس، والطرق الساكنة لا نسخة لها؛ يجب إعلان معامل نوع خاص بالطريقة",
      "لأن T محجوز للمنشئات فقط",
      "لأن static تلغي Generics من الكلاس كله"
    ],
    "answer": 1,
    "explanation": "يمكن للطريقة الساكنة أن تكون عامة بذاتها: static <T> void m(T t)."
  },
  {
    "id": "java-14-018",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "أي فحص instanceof صحيح تجميعياً؟",
    "options": [
      "obj instanceof List<String>",
      "obj instanceof T",
      "obj instanceof List<?>",
      "obj instanceof List<Integer>"
    ],
    "answer": 2,
    "explanation": "بسبب المحو لا يمكن فحص وسيط النوع وقت التشغيل، فيُسمح فقط بـ wildcard غير المقيد."
  },
  {
    "id": "java-14-019",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "ما وظيفة الطرق الجسرية (bridge methods) التي يولدها المترجم؟",
    "options": [
      "تسريع استدعاء الطرق العامة",
      "تحويل القوائم إلى مصفوفات",
      "منع استخدام raw types",
      "الحفاظ على تعدد الأشكال (polymorphism) بعد محو الأنواع عند تجاوز طرق عامة بأنواع أخص"
    ],
    "answer": 3,
    "explanation": "عندما تتجاوز كلاس فرعية طريقة بنوع أخص، يولد المترجم طريقة جسرية بالتوقيع الممحو تستدعي الأخص."
  },
  {
    "id": "java-14-020",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "هل يمكن أن يكون منشئ كلاس غير عام هو نفسه عاماً (generic constructor)؟",
    "options": [
      "نعم، بإعلان معامل نوع قبل اسم المنشئ مثل <T> MyClass(T value)",
      "لا، المنشئات لا تقبل معاملات نوع أبداً",
      "نعم بشرط أن يرث الكلاس كلاساً عاماً",
      "نعم بشرط أن يكون المنشئ static"
    ],
    "answer": 0,
    "explanation": "المنشئ العام مفيد عندما يحتاج نوعاً مؤقتاً لا يخزنه الكلاس كحقل."
  },
  {
    "id": "java-14-021",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "لماذا تُستخدم طريقة مساعدة خاصة (capture helper) عند التعامل مع List<?>؟",
    "options": [
      "لتحويل القائمة إلى مصفوفة",
      "لالتقاط النوع المجهول في معامل نوع مسمى T فيمكن مثلاً مبادلة عنصرين بأمان",
      "لإلغاء فحص الأنواع نهائياً",
      "لجعل القائمة قابلة للإضافة بأي نوع"
    ],
    "answer": 1,
    "explanation": "الطريقة المساعدة <T> void swap(List<T>...) تلتقط wildcard فتسمح بعمليات تحتاج معرفة تطابق النوع."
  },
  {
    "id": "java-14-022",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "ماذا يستنتج المترجم في List<String> x = Collections.emptyList()؟",
    "options": [
      "يستنتج Object ويرفض الإسناد",
      "يرفض الكود لغياب وسيط صريح",
      "يستنتج وسيط النوع String من سياق الإسناد (target typing)",
      "يستنتج نوعاً بدائياً"
    ],
    "answer": 2,
    "explanation": "استنتاج الأنواع يستخدم النوع الهدف، لذا لا حاجة لكتابة Collections.<String>emptyList() غالباً."
  },
  {
    "id": "java-14-023",
    "topic": "Generics",
    "difficulty": "medium",
    "question": "ما نوع المتغير في var list = new ArrayList<>(); وما خطره؟",
    "options": [
      "يُستنتج ArrayList<String> تلقائياً",
      "يرفض المترجم استخدام var مع الماسة",
      "يُستنتج List<?> ولا يمكن الإضافة إليه",
      "يُستنتج ArrayList<Object> لغياب سياق، فيفقد أمان النوع المقصود"
    ],
    "answer": 3,
    "explanation": "مع var لا يوجد نوع هدف، فيُستنتج Object؛ الأفضل التصريح بالنوع صراحة هنا."
  },
  {
    "id": "java-14-024",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "ما خطر تمرير مصفوفة عامة عبر varargs مثل void m(T... items)؟",
    "options": [
      "قد يحدث تلوث كومة (heap pollution) لأن المصفوفة العامة غير قابلة للإنشاء بأمان، ويظهر تحذير unchecked",
      "لا خطر إطلاقاً في أي حالة",
      "يُمنع varargs مع Generics منعاً باتاً",
      "تتحول العناصر إلى بدائيات"
    ],
    "answer": 0,
    "explanation": "المترجم ينشئ مصفوفة ممحاة النوع؛ @SafeVarargs تُستخدم فقط عندما لا تُخزن المصفوفة ولا تُعدل بطرق غير آمنة."
  },
  {
    "id": "java-14-025",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "حوّل مبرمج List<?> إلى List<String> بتحويل غير مفحوص وكانت القائمة فعلياً List<Integer>. متى يظهر الخطأ؟",
    "options": [
      "فوراً عند تنفيذ التحويل نفسه حتماً",
      "لاحقاً عند قراءة عنصر بوصفه String فيُرمى ClassCastException بعيداً عن موضع التحويل",
      "وقت التجميع",
      "لا يظهر أبداً لأن التحويل يغير العناصر"
    ],
    "answer": 1,
    "explanation": "بسبب المحو ينجح التحويل وقت التشغيل، وينفجر الخطأ عند أول استخدام يفترض String."
  },
  {
    "id": "java-14-026",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "ماذا يعني الحد التكراري <T extends Comparable<T>>؟",
    "options": [
      "T يقارن أي نوع آخر بحرية",
      "T يجب أن يرث Comparable وT معاً ككلاسين",
      "T نوع يقارن نفسه بنوعه نفسه، كما في String وInteger، فيضمن compareTo بوسيط من النوع ذاته",
      "المقارنة تتم وقت التشغيل فقط"
    ],
    "answer": 2,
    "explanation": "هذا النمط شائع في طرق الفرز وإيجاد الأكبر لضمان قابلية المقارنة الذاتية."
  },
  {
    "id": "java-14-027",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "لماذا List<Integer> ليست نوعاً فرعياً من List<Number> رغم أن Integer فرع من Number؟",
    "options": [
      "لأن Integer لا يرث Number فعلياً",
      "لأن القوائم لا تقبل أنواعاً فرعية إطلاقاً",
      "لأن Number واجهة لا كلاس",
      "لأن Generics ثابتة التباين (invariant)؛ لو سُمح لأمكن إدخال Double في قائمة Integer عبر مرجع Number"
    ],
    "answer": 3,
    "explanation": "الثبات يحمي سلامة النوع، وwildcards هي أداة المرونة المضبوطة بدل الوراثة المباشرة."
  },
  {
    "id": "java-14-028",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "ما الفرق بين تباين المصفوفات وGenerics؟",
    "options": [
      "المصفوفات متغايرة (covariant) فيسمح Integer[] كـ Number[] مع فحص وقت تشغيل، بينما Generics ثابتة مع فحص وقت تجميع",
      "كلاهما ثابت التباين",
      "كلاهما متغاير دون أي فحص",
      "المصفوفات ثابتة وGenerics متغايرة"
    ],
    "answer": 0,
    "explanation": "تغاير المصفوفات قد يرمي ArrayStoreException وقت التشغيل، بينما تمنع Generics المشكلة مبكراً."
  },
  {
    "id": "java-14-029",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "لماذا يرفض المترجم وجود طريقتين void m(List<String>) وvoid m(List<Integer>) في الكلاس نفسه؟",
    "options": [
      "لأن أسماء الطرق يجب أن تختلف دائماً",
      "لأن توقيعيهما بعد محو الأنواع يصبحان متماثلين m(List) فيتعارضان (name clash)",
      "لأن List لا تقبل String وInteger معاً",
      "لأن التحميل الزائد ممنوع مع Generics كلياً"
    ],
    "answer": 1,
    "explanation": "التحميل الزائد يعتمد على التوقيع الممحو، فلا يمكن التمييز بينهما وقت التشغيل."
  },
  {
    "id": "java-14-030",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "لماذا يُمنع تعريف كلاس استثناء عام مثل class MyException<T> extends Exception؟",
    "options": [
      "لأن الاستثناءات لا تقبل حقولاً",
      "لأن Exception كلاس نهائي",
      "لأن آلية catch تعتمد على نوع الاستثناء وقت التشغيل، والنوع العام ممحو فلا يمكن التمييز بين نسخه",
      "لأن T يجب أن يكون Throwable"
    ],
    "answer": 2,
    "explanation": "للسبب نفسه لا يجوز استخدام معامل نوع في catch؛ الاستثناءات يجب أن تكون أنواعاً قابلة للتحقق (reifiable)."
  },
  {
    "id": "java-14-031",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "لماذا لا يصح List<int> وما البديل؟",
    "options": [
      "لأن int محجوز للمصفوفات",
      "لأن List تقبل String فقط",
      "يصح List<int> لكنه بطيء",
      "وسائط النوع يجب أن تكون أنواعاً مرجعية؛ البديل List<Integer> مع autoboxing أو تخصصات بدائية كـ IntStream"
    ],
    "answer": 3,
    "explanation": "Generics تعمل مع الأنواع المرجعية فقط، والتغليف التلقائي يربط البدائيات بأغلفتها."
  },
  {
    "id": "java-14-032",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "ما معنى النوع المتداخل Map<String, List<Integer>> عند قراءة قيمة؟",
    "options": [
      "كل مفتاح نصي يقابله قائمة أعداد صحيحة، والمترجم يفحص المستويين معاً",
      "الخريطة تقبل مفاتيح نصية وأعداداً مختلطة",
      "القيمة عدد واحد لا قائمة",
      "النوع الداخلي يُتجاهل وقت التجميع"
    ],
    "answer": 0,
    "explanation": "التداخل يصف بنية بيانات مركبة بدقة ويمنع إدخال أنواع خاطئة في أي مستوى."
  },
  {
    "id": "java-14-033",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "أي توقيع أنسب لطريقة تنسخ عناصر مصدر إلى وجهة بأقصى مرونة آمنة؟",
    "options": [
      "<T> void copy(List<T> dest, List<T> src) فقط ولا بديل",
      "<T> void copy(List<? super T> dest, List<? extends T> src)",
      "void copy(List<?> dest, List<?> src)",
      "<T> void copy(List<? extends T> dest, List<? super T> src)"
    ],
    "answer": 1,
    "explanation": "هذا تطبيق مباشر لقاعدة PECS كما في Collections.copy: الوجهة مستهلكة والمصدر منتج."
  },
  {
    "id": "java-14-034",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "متى يُفضل معامل نوع مسمى T على wildcard في تصميم واجهة طريقة؟",
    "options": [
      "عندما يظهر النوع مرة واحدة فقط دائماً",
      "عندما لا توجد وسائط إطلاقاً",
      "عندما يظهر النوع في أكثر من موضع أو يرتبط نوع الإرجاع بنوع الوسيط فيحتاج اسماً يربطهما",
      "عندما يكون النوع بدائياً"
    ],
    "answer": 2,
    "explanation": "إن ظهر النوع مرة واحدة بلا ارتباط، فالـ wildcard أبسط؛ الارتباط بين المواضع يحتاج T."
  },
  {
    "id": "java-14-035",
    "topic": "Generics",
    "difficulty": "hard",
    "question": "ما نتيجة تجميع كود إضافة null إلى List<? extends Number> التالي؟",
    "code": "List<? extends Number> nums = new ArrayList<>(List.of(1, 2));\nnums.add(null);",
    "options": [
      "خطأ تجميع لأن الإضافة ممنوعة مطلقاً",
      "يتجمع لكن يرمي استثناء وقت التشغيل حتماً",
      "خطأ تجميع لأن List.of لا تقبل أعداداً",
      "يتجمع بنجاح لأن null قيمة صالحة لأي نوع مرجعي رغم منع إضافة الأرقام"
    ],
    "answer": 3,
    "explanation": "منع الإضافة مع extends يستثني null لأنه لا ينتمي لنوع محدد يهدد السلامة."
  },
  {
    "id": "java-15-001",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "ما البنية الأساسية لتعبير lambda في Java؟",
    "options": [
      "وسائط ثم سهم -> ثم جسم: (x, y) -> x + y",
      "اسم طريقة ثم جسم بين قوسين معقوفين فقط",
      "وسائط ثم نقطتان ثم جسم",
      "كلمة lambda ثم وسائط ثم جسم"
    ],
    "answer": 0,
    "explanation": "صيغة lambda هي: قائمة وسائط، سهم، ثم تعبير أو كتلة جسم."
  },
  {
    "id": "java-15-002",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "ما تعريف الواجهة الوظيفية (functional interface)؟",
    "options": [
      "واجهة بلا أي طريقة",
      "واجهة فيها طريقة مجردة واحدة فقط (SAM) فيمكن تنفيذها بـ lambda",
      "واجهة كل طرقها static",
      "كلاس فيه طريقة واحدة فقط"
    ],
    "answer": 1,
    "explanation": "وجود طريقة مجردة وحيدة هو ما يجعل lambda قابلة للتحول إلى تنفيذ لها."
  },
  {
    "id": "java-15-003",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "ما فائدة الوسم @FunctionalInterface؟",
    "options": [
      "إلزامي لاستخدام أي lambda",
      "يحول الواجهة إلى كلاس",
      "اختياري، لكنه يجعل المترجم يتحقق أن الواجهة تحقق شرط الطريقة المجردة الوحيدة",
      "يمنع إضافة طرق default"
    ],
    "answer": 2,
    "explanation": "الوسم توثيقي وفحصي: إن أضيفت طريقة مجردة ثانية ظهر خطأ تجميع فوراً."
  },
  {
    "id": "java-15-004",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "ما توقيع طريقة Predicate<T> الأساسية وماذا تعيد؟",
    "options": [
      "void accept(T t): تستهلك قيمة",
      "T get(): تنتج قيمة",
      "R apply(T t): تحول قيمة",
      "boolean test(T t): تختبر شرطاً على قيمة"
    ],
    "answer": 3,
    "explanation": "Predicate تمثل شرطاً منطقياً، وهي أساس filter في Streams."
  },
  {
    "id": "java-15-005",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "ما وظيفة Function<T, R>؟",
    "options": [
      "تحويل قيمة من نوع T إلى قيمة من نوع R عبر apply",
      "اختبار شرط وإعادة boolean",
      "استهلاك قيمة دون إرجاع",
      "إنتاج قيمة دون وسائط"
    ],
    "answer": 0,
    "explanation": "Function هي واجهة التحويل العامة، وتستخدم في map."
  },
  {
    "id": "java-15-006",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "ما وظيفة Consumer<T>؟",
    "options": [
      "إنتاج قيمة جديدة",
      "استهلاك قيمة من نوع T عبر accept دون إرجاع نتيجة",
      "تحويل قيمة وإعادتها",
      "مقارنة قيمتين"
    ],
    "answer": 1,
    "explanation": "Consumer تمثل عملية ذات أثر جانبي مثل الطباعة أو الحفظ."
  },
  {
    "id": "java-15-007",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "ما وظيفة Supplier<T>؟",
    "options": [
      "استهلاك قيمة وحذفها",
      "اختبار قيمة منطقياً",
      "إنتاج قيمة من نوع T عبر get دون أخذ وسائط",
      "تحويل قيمة إلى نوع آخر"
    ],
    "answer": 2,
    "explanation": "Supplier مفيدة للتقييم الكسول وإنشاء الكائنات عند الحاجة."
  },
  {
    "id": "java-15-008",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "أي واجهة وظيفية تمثل مهمة بلا وسائط وبلا قيمة إرجاع؟",
    "options": [
      "Callable بطريقتها call()",
      "Supplier بطريقتها get()",
      "Comparator بطريقتها compare()",
      "Runnable بطريقتها run()"
    ],
    "answer": 3,
    "explanation": "Runnable أقدم واجهة وظيفية، وlambda مثل () -> doWork() تناسبها."
  },
  {
    "id": "java-15-009",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "ما الذي تعيده طريقة compare في Comparator؟",
    "options": [
      "عدداً سالباً أو صفراً أو موجباً حسب ترتيب العنصرين",
      "boolean فقط",
      "العنصر الأكبر نفسه",
      "قائمة مرتبة من العنصرين"
    ],
    "answer": 0,
    "explanation": "إشارة النتيجة هي المهمة: سالب يعني الأول قبل الثاني، وصفر يعني التساوي في الترتيب."
  },
  {
    "id": "java-15-010",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "ماذا يعني مرجع الطريقة Integer::parseInt؟",
    "options": [
      "إنشاء نسخة من Integer",
      "إشارة مختصرة إلى طريقة static موجودة بدل كتابة lambda تستدعيها",
      "استدعاء فوري للطريقة وقت الكتابة",
      "تحويل Integer إلى نص"
    ],
    "answer": 1,
    "explanation": "Method reference صيغة مختصرة عندما تكتفي lambda بتمرير وسائطها لطريقة موجودة."
  },
  {
    "id": "java-15-011",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "ما شرط effectively final للمتغيرات المحلية الملتقطة داخل lambda؟",
    "options": [
      "أن يكون المتغير static",
      "أن يكون من نوع بدائي",
      "ألا يتغير المتغير بعد تهيئته، وإن لم يُعلن final صراحة",
      "أن يُعلن داخل lambda نفسها"
    ],
    "answer": 2,
    "explanation": "lambda تلتقط قيمة المتغير، لذا يمنع المترجم تغييره لاحقاً تجنباً للالتباس."
  },
  {
    "id": "java-15-012",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "easy",
    "question": "لماذا لا يمكن إسناد lambda إلى متغير من نوع Object مباشرة؟",
    "options": [
      "لأن Object كلاس نهائي",
      "لأن lambda نوع بدائي",
      "لأن الإسناد يحتاج تحويلاً رقمياً",
      "لأن lambda لا نوع لها بذاتها؛ تحتاج سياقاً يحدد واجهة وظيفية هدفاً (target typing)"
    ],
    "answer": 3,
    "explanation": "نوع lambda يُستنتج من السياق: وسيط طريقة أو إسناد لواجهة وظيفية أو تحويل صريح."
  },
  {
    "id": "java-15-013",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "كيف تتصرف Predicate.and عند تقييم الشرطين؟",
    "options": [
      "بتقييم قصير الدارة (short-circuit): إن فشل الأول لا يُقيَّم الثاني، كعملية &&",
      "تقيّم الشرطين دائماً مهما كانت النتيجة",
      "تقيّم الثاني أولاً دائماً",
      "تعيد true إن نجح أي منهما"
    ],
    "answer": 0,
    "explanation": "and تجمع شرطين بـ &&، بينما or تجمعهما بـ ||، وnegate تعكس النتيجة."
  },
  {
    "id": "java-15-014",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "ما الفرق بين f.andThen(g) وf.compose(g) في Function؟",
    "options": [
      "كلاهما يطبق f أولاً دائماً",
      "andThen تطبق f ثم g، بينما compose تطبق g أولاً ثم f",
      "compose تطبق f مرتين",
      "andThen تعيد boolean"
    ],
    "answer": 1,
    "explanation": "ترتيب التركيب مصدر التباس شائع: andThen تقرأ بترتيب التنفيذ، وcompose بترتيب رياضي معكوس."
  },
  {
    "id": "java-15-015",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "ماذا يفعل c1.andThen(c2) في Consumer؟",
    "options": [
      "ينفذ c2 ثم c1",
      "ينفذ واحداً منهما فقط عشوائياً",
      "ينفذ c1 على القيمة ثم c2 على القيمة نفسها بالترتيب",
      "يدمج القيمتين في قيمة جديدة"
    ],
    "answer": 2,
    "explanation": "تسلسل المستهلكين مفيد لخطوات متتابعة مثل التحقق ثم الحفظ ثم الإشعار."
  },
  {
    "id": "java-15-016",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "ما علاقة UnaryOperator<T> بـ Function؟",
    "options": [
      "هي Predicate تعيد T",
      "هي Supplier تأخذ وسيطاً",
      "لا علاقة بينهما",
      "هي Function<T, T>: تحويل من النوع نفسه إلى النوع نفسه"
    ],
    "answer": 3,
    "explanation": "UnaryOperator تختصر حالة التحويل أحادي النوع مثل تحويل نص إلى نص."
  },
  {
    "id": "java-15-017",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "متى تُستخدم BinaryOperator<T>؟",
    "options": [
      "عند دمج قيمتين من النوع T في قيمة من النوع نفسه، كما في reduce",
      "عند اختبار قيمتين منطقياً",
      "عند إنتاج قيمتين دون وسائط",
      "عند مقارنة قيمتين وإعادة boolean"
    ],
    "answer": 0,
    "explanation": "BinaryOperator هي BiFunction<T,T,T> وتظهر في عمليات التجميع والاختزال."
  },
  {
    "id": "java-15-018",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "أي واجهة تناسب دالة تأخذ وسيطين مختلفين وتعيد نتيجة؟",
    "options": [
      "BiConsumer<T, U> لأنها تعيد نتيجة",
      "BiFunction<T, U, R>",
      "BiPredicate<T, U> لأنها تعيد أي نوع",
      "Function<T, R> بوسيطين"
    ],
    "answer": 1,
    "explanation": "عائلة Bi للوسيطين: BiFunction تعيد نتيجة، وBiPredicate تعيد boolean، وBiConsumer لا تعيد شيئاً."
  },
  {
    "id": "java-15-019",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "ماذا يمثل مرجع المنشئ ArrayList::new عند إسناده إلى Supplier<List<String>>؟",
    "options": [
      "قائمة واحدة مشتركة تُعاد كل مرة",
      "استدعاء فوري للمنشئ وقت الإسناد",
      "دالة تنشئ قائمة جديدة عند كل استدعاء get()",
      "تحويل قائمة موجودة إلى ArrayList"
    ],
    "answer": 2,
    "explanation": "Constructor reference يؤجل الإنشاء حتى الاستدعاء، وهو نمط شائع للمصانع."
  },
  {
    "id": "java-15-020",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "ما الفرق بين مرجعي الطريقة text::startsWith وString::length؟",
    "options": [
      "كلاهما طريقة static",
      "الأول static والثاني منشئ",
      "لا فرق وظيفي بينهما",
      "الأول مرتبط بنسخة محددة text، والثاني طريقة نسخة تُستدعى على الوسيط الأول نفسه"
    ],
    "answer": 3,
    "explanation": "في String::length تصبح النسخة وسيطاً ضمنياً، فتناسب Function<String,Integer>."
  },
  {
    "id": "java-15-021",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "ما الفرق بين this داخل lambda وداخل كلاس مجهول (anonymous class)؟",
    "options": [
      "داخل lambda تشير this إلى الكلاس المحيط، وداخل الكلاس المجهول تشير إلى نسخته هو",
      "كلاهما يشير إلى lambda نفسها",
      "this ممنوعة داخل lambda",
      "كلاهما يشير إلى الكلاس المحيط دائماً"
    ],
    "answer": 0,
    "explanation": "lambda لا تنشئ نطاقاً جديداً لـ this، بخلاف الكلاس المجهول الذي له نسخته الخاصة."
  },
  {
    "id": "java-15-022",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "لماذا لا يمكن رمي IOException المفحوصة مباشرة داخل lambda تُسند إلى Function؟",
    "options": [
      "لأن lambda تمنع الاستثناءات كلها",
      "لأن طريقة apply لا تعلن throws، فيجب معالجة الاستثناء داخل lambda أو تغليفه",
      "لأن IOException نوع بدائي",
      "لأن Function تعمل وقت التجميع فقط"
    ],
    "answer": 1,
    "explanation": "الواجهات الوظيفية القياسية لا تعلن استثناءات مفحوصة؛ الحل التغليف أو واجهة وظيفية خاصة تعلن throws."
  },
  {
    "id": "java-15-023",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "لماذا توجد واجهات مثل IntPredicate وToIntFunction؟",
    "options": [
      "لأن Predicate لا تعمل مع الأعداد إطلاقاً",
      "لأنها ترتب النتائج تلقائياً",
      "لتجنب التغليف (boxing) عند العمل مع البدائيات وتحسين الأداء",
      "لأنها تعمل دون lambda"
    ],
    "answer": 2,
    "explanation": "التخصصات البدائية تتجنب تحويل int إلى Integer مراراً في المسارات الحساسة للأداء."
  },
  {
    "id": "java-15-024",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "ماذا يفعل Comparator.comparing(Person::getName)؟",
    "options": [
      "يرتب الأسماء ويعدل القائمة الأصلية فوراً",
      "يقارن شخصاً واحداً بنفسه",
      "ينشئ قائمة أسماء جديدة",
      "ينشئ مقارناً يرتب الأشخاص حسب الاسم المستخرج من كل منهم"
    ],
    "answer": 3,
    "explanation": "comparing تأخذ مستخرج مفتاح (key extractor) وتبني مقارناً على المفتاح بترتيبه الطبيعي."
  },
  {
    "id": "java-15-025",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "medium",
    "question": "كيف يُبنى ترتيب ثانوي عند تساوي المفتاح الأول في Comparator؟",
    "options": [
      "بإضافة thenComparing بمستخرج مفتاح ثانٍ يُستخدم عند التعادل فقط",
      "باستدعاء comparing مرتين على القائمة",
      "بعكس المقارن كله بـ reversed",
      "بفرز القائمة مرتين بترتيب عشوائي"
    ],
    "answer": 0,
    "explanation": "thenComparing تسلسل معايير الفرز: الاسم ثم العمر مثلاً."
  },
  {
    "id": "java-15-026",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "hard",
    "question": "طريقتان محملتان تأخذان Predicate وFunction، واستُدعيت إحداهما بـ lambda غامضة تناسب الاثنتين. ما الحل؟",
    "options": [
      "إعادة تسمية الطريقتين",
      "توضيح النوع بتحويل صريح (cast) إلى الواجهة المقصودة أو تعيين lambda لمتغير محدد النوع أولاً",
      "إضافة وسيط ثانٍ وهمي",
      "استخدام var بدل النوع"
    ],
    "answer": 1,
    "explanation": "عند غموض التحميل الزائد لا يستطيع المترجم اختيار الهدف، فيلزم تحديد الواجهة صراحة."
  },
  {
    "id": "java-15-027",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "hard",
    "question": "لماذا يرفض المترجم تعديل متغير محلي ملتقط داخل lambda، وما الحيلة الشائعة وحدّها؟",
    "options": [
      "لأن lambda تعمل في خيط آخر دائماً",
      "الحيلة جعل المتغير static وهي آمنة دائماً",
      "لأنه يلتقط القيمة لا المتغير؛ الحيلة مصفوفة أو حامل قابل للتعديل لكنها ليست آمنة للخيوط بالضرورة",
      "لا توجد أي حيلة ممكنة"
    ],
    "answer": 2,
    "explanation": "الالتقاط بالقيمة يفرض effectively final؛ الحامل القابل للتعديل يتجاوز القيد لكنه يدخل حالة مشتركة."
  },
  {
    "id": "java-15-028",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "hard",
    "question": "لماذا يُنصح بعدم الاعتماد على تسلسل (serialization) تعبيرات lambda؟",
    "options": [
      "لأن lambda لا يمكن تسلسلها تقنياً أبداً",
      "لأن التسلسل يغير نتيجة lambda",
      "لأنها تحتاج واجهة Serializable حصراً في كلاسها",
      "لأن شكلها المسلسل غير مضمون عبر إصدارات JVM وتنفيذاتها، بخلاف الكلاسات العادية"
    ],
    "answer": 3,
    "explanation": "حتى لو كانت الواجهة Serializable، فالتسلسل هش وغير محمول، ويُتجنب في التصميم."
  },
  {
    "id": "java-15-029",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "hard",
    "question": "ماذا يعني تحويل lambda إلى نوع تقاطعي مثل (Runnable & Serializable) () -> {}؟",
    "options": [
      "إعطاء lambda واجهتين وظيفيتين معاً ما دامت لهما الطريقة المجردة المتوافقة نفسها",
      "دمج طريقتين مجردتين مختلفتين في lambda واحدة",
      "تحويل lambda إلى كلاس مجهول",
      "جعل lambda تعمل في خيطين"
    ],
    "answer": 0,
    "explanation": "التقاطع يضيف واجهة علامة مثل Serializable إلى النوع الهدف دون طريقة مجردة إضافية."
  },
  {
    "id": "java-15-030",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "hard",
    "question": "هل تمنع طرق default وstatic في واجهة كونها وظيفية؟",
    "options": [
      "نعم، أي طريقة إضافية تلغي الوظيفية",
      "لا؛ الشرط يتعلق بالطرق المجردة فقط، فيمكن أن توجد طرق default وstatic كثيرة",
      "طرق default تمنع وstatic لا تمنع",
      "static تمنع وdefault لا تمنع"
    ],
    "answer": 1,
    "explanation": "لهذا تستطيع Predicate تقديم and/or/negate كطرق default وتبقى وظيفية."
  },
  {
    "id": "java-15-031",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "hard",
    "question": "لماذا يُفضل Comparator.comparingInt على comparing مع مفتاح int؟",
    "options": [
      "لأنه يرتب تنازلياً افتراضياً",
      "لأنه يقبل null تلقائياً",
      "لأنه يتجنب تغليف int إلى Integer عند كل مقارنة",
      "لأنه أسرع لأنه يتجاهل التعادل"
    ],
    "answer": 2,
    "explanation": "التخصصات البدائية في المقارنات توفر كلفة التغليف في الفرز الكبير."
  },
  {
    "id": "java-15-032",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "hard",
    "question": "ماذا يفعل Comparator.nullsFirst(Comparator.naturalOrder())؟",
    "options": [
      "يحذف العناصر null من القائمة",
      "يرمي استثناء عند أول null",
      "يستبدل null بصفر",
      "يضع العناصر null قبل غيرها ثم يرتب الباقي بترتيبه الطبيعي دون رمي NullPointerException"
    ],
    "answer": 3,
    "explanation": "nullsFirst/nullsLast تغلف مقارناً آخر بمعالجة آمنة للقيم الفارغة."
  },
  {
    "id": "java-15-033",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "hard",
    "question": "lambda جسمها استدعاء طريقة تعيد قيمة، مثل () -> list.add(x). لماذا قد تكون غامضة عند التحميل الزائد؟",
    "options": [
      "لأنها متوافقة مع واجهة تعيد قيمة (Supplier) وواجهة void (Runnable) معاً، فلا يحسم المترجم الهدف",
      "لأن add طريقة static",
      "لأن list يجب أن تكون final صراحة",
      "لأن جسم lambda يجب أن يكون كتلة دائماً"
    ],
    "answer": 0,
    "explanation": "تعبير الاستدعاء متوافق مع الإرجاع وعدمه معاً، وهذا مصدر غموض معروف في التحميل الزائد."
  },
  {
    "id": "java-15-034",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "hard",
    "question": "واجهة ترث واجهتين وظيفيتين لهما الطريقة المجردة نفسها بالتوقيع نفسه. هل تبقى وظيفية؟",
    "options": [
      "لا، تصبح بطريقتين مجردتين دائماً",
      "نعم، لأن الطريقتين تندمجان في طريقة مجردة واحدة متوافقة",
      "نعم بشرط إضافة @FunctionalInterface فقط",
      "لا إلا إذا كانت إحداهما كلاساً"
    ],
    "answer": 1,
    "explanation": "الاندماج يحدث عند تطابق التوقيع ونوع إرجاع متوافق؛ الاختلاف غير المتوافق يمنع الوظيفية."
  },
  {
    "id": "java-15-035",
    "topic": "Lambdas and functional interfaces",
    "difficulty": "hard",
    "question": "ما فائدة تمرير Predicate كوسيط بدل قيمة boolean جاهزة في تصميم طريقة بحث؟",
    "options": [
      "تسريع البحث دائماً",
      "إلغاء الحاجة إلى الحلقات",
      "تأجيل قرار الشرط لصاحب الاستدعاء (behavior parameterization) فيُعاد استخدام الطريقة لشروط مختلفة",
      "جعل الطريقة static تلقائياً"
    ],
    "answer": 2,
    "explanation": "تمرير السلوك بدل النتيجة يجعل الطريقة عامة: بحث بالاسم أو العمر أو أي شرط دون نسخ الكود."
  },
  {
    "id": "java-16-001",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "ما مكونات خط معالجة Stream النموذجي؟",
    "options": [
      "مصدر ثم عملية نهائية ثم عمليات وسيطة",
      "عمليات وسيطة فقط دون مصدر",
      "مصدران وعملية نهائية لكل منهما",
      "مصدر، ثم عمليات وسيطة (intermediate)، ثم عملية نهائية (terminal) واحدة"
    ],
    "answer": 3,
    "explanation": "العمليات الوسيطة تبني الخط، والنهائية تطلق التنفيذ وتنتج النتيجة أو الأثر."
  },
  {
    "id": "java-16-002",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "ماذا تفعل عملية filter في Stream؟",
    "options": [
      "تبقي العناصر التي يحقق Predicate المعطى لها قيمة true",
      "تحول كل عنصر إلى نوع آخر",
      "ترتب العناصر تصاعدياً",
      "تحذف العناصر المكررة"
    ],
    "answer": 0,
    "explanation": "filter عملية وسيطة للانتقاء بشرط منطقي."
  },
  {
    "id": "java-16-003",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "ماذا تفعل عملية map في Stream؟",
    "options": [
      "تنتقي العناصر المطابقة لشرط",
      "تحول كل عنصر عبر Function إلى قيمة جديدة قد تختلف نوعاً",
      "تجمع العناصر في قائمة",
      "تعد العناصر فقط"
    ],
    "answer": 1,
    "explanation": "map تحويل واحد لواحد: كل عنصر يدخل يخرج مقابله عنصر محول."
  },
  {
    "id": "java-16-004",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "أي عملية من التالية نهائية (terminal)؟",
    "options": [
      "filter",
      "map",
      "forEach",
      "sorted"
    ],
    "answer": 2,
    "explanation": "forEach تستهلك التيار وتنفذ أثراً لكل عنصر، بينما الباقي عمليات وسيطة كسولة."
  },
  {
    "id": "java-16-005",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "ما الفرق بين Collectors.toList() وStream.toList() منذ Java 16؟",
    "options": [
      "الأولى غير قابلة للتعديل والثانية قابلة",
      "كلاهما يعيد مصفوفة",
      "الثانية تعمل على IntStream فقط",
      "الثانية تعيد قائمة غير قابلة للتعديل، والأولى لا تضمن نوع القائمة ولا قابليتها للتعديل رسمياً"
    ],
    "answer": 3,
    "explanation": "Stream.toList() اختصار حديث بقائمة immutable، أما Collectors.toList() فتنفيذها غير مضمون في المواصفات."
  },
  {
    "id": "java-16-006",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "ما نوع القيمة التي تعيدها عملية count()؟",
    "options": [
      "long بعدد عناصر التيار",
      "int بعدد العناصر",
      "Optional يحتوي العدد",
      "قائمة بالعناصر المعدودة"
    ],
    "answer": 0,
    "explanation": "count عملية نهائية تعيد long لأن عدد العناصر قد يتجاوز مدى int نظرياً."
  },
  {
    "id": "java-16-007",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "على ماذا تعتمد distinct لإزالة التكرار؟",
    "options": [
      "ترتيب العناصر الطبيعي",
      "مساواة العناصر بـ equals وhashCode",
      "تطابق المرجع == فقط",
      "موضع العنصر في التيار"
    ],
    "answer": 1,
    "explanation": "distinct تحتفظ بأول ظهور لكل عنصر مساوٍ وفق equals."
  },
  {
    "id": "java-16-008",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "كيف ترتب sorted() دون وسائط العناصر؟",
    "options": [
      "بترتيب الإدخال العكسي",
      "حسب hashCode",
      "بترتيبها الطبيعي عبر Comparable، وترمي ClassCastException إن لم تكن قابلة للمقارنة",
      "لا ترتب شيئاً دون Comparator"
    ],
    "answer": 2,
    "explanation": "sorted() بلا وسيط تفترض أن العناصر Comparable كالنصوص والأعداد."
  },
  {
    "id": "java-16-009",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "ما الفرق بين limit(n) وskip(n)؟",
    "options": [
      "limit تتجاوز وskip تبقي",
      "كلاهما يحذف من النهاية",
      "limit للتيارات المتوازية فقط",
      "limit تبقي أول n عنصر كحد أقصى، وskip تتجاوز أول n عنصر"
    ],
    "answer": 3,
    "explanation": "تُستخدمان معاً غالباً للتصفح (pagination) فوق تيار مرتب."
  },
  {
    "id": "java-16-010",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "لماذا تعد anyMatch عملية قصيرة الدارة (short-circuiting)؟",
    "options": [
      "لأنها تتوقف عند أول عنصر مطابق دون معالجة بقية التيار",
      "لأنها تعالج العناصر بترتيب عكسي",
      "لأنها تعمل على التيارات الفارغة فقط",
      "لأنها لا تحتاج Predicate"
    ],
    "answer": 0,
    "explanation": "anyMatch وallMatch وnoneMatch وfindFirst قد تنهي التيار مبكراً عند حسم النتيجة."
  },
  {
    "id": "java-16-011",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "ما الفرق بين IntStream.range(1, 5) وIntStream.rangeClosed(1, 5)؟",
    "options": [
      "كلاهما ينتج 1..5",
      "الأولى تنتج 1..4 (النهاية مستبعدة)، والثانية تنتج 1..5 (النهاية مشمولة)",
      "الأولى تنازلية والثانية تصاعدية",
      "الثانية تستبعد البداية"
    ],
    "answer": 1,
    "explanation": "range تتبع اتفاق النهاية المستبعدة الشائع، وrangeClosed تشمل الطرفين."
  },
  {
    "id": "java-16-012",
    "topic": "Streams API",
    "difficulty": "easy",
    "question": "لماذا تعيد findFirst قيمة Optional بدل العنصر مباشرة؟",
    "options": [
      "لأن العنصر قد يكون مكرراً",
      "لأن findFirst تعمل بالتوازي دائماً",
      "لأن التيار قد يكون فارغاً، فتمثل Optional غياب النتيجة بأمان دون null",
      "لأن Optional أسرع من العنصر"
    ],
    "answer": 2,
    "explanation": "Optional تجبر المعالج على التفكير في حالة الفراغ عبر orElse أو ifPresent وغيرهما."
  },
  {
    "id": "java-16-013",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ كود Stream بلا عملية نهائية التالي؟",
    "code": "Stream.of(1, 2, 3).map(x -> { System.out.print(x); return x; });",
    "options": [
      "يطبع 123",
      "يطبع 321",
      "يرمي استثناء لغياب العملية النهائية",
      "لا يطبع شيئاً لأن لا توجد عملية نهائية، فالعمليات الوسيطة كسولة"
    ],
    "answer": 3,
    "explanation": "بدون عملية نهائية لا يُنفذ خط المعالجة أصلاً؛ الكسل (laziness) أساس تصميم Streams."
  },
  {
    "id": "java-16-014",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "متى تُستخدم flatMap بدل map؟",
    "options": [
      "عندما ينتج تحويل كل عنصر تياراً أو مجموعة، ونريد تسطيحها في تيار واحد من العناصر",
      "عند تحويل عنصر إلى قيمة واحدة بسيطة",
      "عند فرز العناصر",
      "عند عد العناصر فقط"
    ],
    "answer": 0,
    "explanation": "مثالها: قائمة قوائم تتحول إلى تيار بكل العناصر الداخلية دون تداخل."
  },
  {
    "id": "java-16-015",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ما دور القيمة الابتدائية (identity) في reduce؟",
    "options": [
      "أول عنصر يُحذف من التيار",
      "قيمة البدء للتجميع ونتيجة التيار الفارغ، ويجب أن تكون محايدة لعملية الدمج",
      "عدد العناصر المتوقع",
      "قيمة تُستخدم عند حدوث استثناء فقط"
    ],
    "answer": 1,
    "explanation": "في جمع الأعداد identity هي 0، وفي ضربها 1، لأن الدمج معها لا يغير النتيجة."
  },
  {
    "id": "java-16-016",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ماذا ينتج Collectors.groupingBy(Person::getCity)؟",
    "options": [
      "قائمة مدن بلا تكرار",
      "Map مفتاحها الشخص وقيمتها المدينة",
      "Map مفتاحها المدينة وقيمتها قائمة الأشخاص في تلك المدينة",
      "عدد الأشخاص في كل مدينة مباشرة"
    ],
    "answer": 2,
    "explanation": "groupingBy تصنف العناصر بمفتاح مستخرج وتجمع كل صنف في قائمة افتراضياً."
  },
  {
    "id": "java-16-017",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ما خاصية Collectors.partitioningBy مقارنة بـ groupingBy؟",
    "options": [
      "تقسم التيار إلى عدد غير محدود من الأقسام",
      "لا تنتج مدخلاً للقسم الفارغ",
      "تعمل على الأعداد فقط",
      "مفتاحها boolean فقط، وتنتج دائماً مدخلين true وfalse حتى لو خلا أحدهما"
    ],
    "answer": 3,
    "explanation": "partitioningBy حالة خاصة للتصنيف الثنائي بشرط منطقي."
  },
  {
    "id": "java-16-018",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ماذا ينتج Collectors.joining(\", \", \"[\", \"]\") على تيار نصوص؟",
    "options": [
      "نصاً واحداً يفصل بين عناصره بـ \", \" ويبدأ بـ [ وينتهي بـ ]",
      "قائمة نصوص مفصولة بفواصل",
      "نصاً بلا فواصل بين العناصر",
      "مصفوفة أحرف"
    ],
    "answer": 0,
    "explanation": "joining تجمع النصوص بفاصل وبادئة ولاحقة اختيارية."
  },
  {
    "id": "java-16-019",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ما الاستخدام الصحيح لعملية peek؟",
    "options": [
      "تعديل العناصر في مكانها كبديل عن map",
      "الاطلاع على العناصر أثناء مرورها لأغراض التصحيح (debugging) دون الاعتماد عليها لأثر جانبي أساسي",
      "إنهاء التيار وجمع النتيجة",
      "فرز العناصر جزئياً"
    ],
    "answer": 1,
    "explanation": "peek وسيطة للمراقبة؛ الاعتماد على أثرها الجانبي هش لأن التنفيذ قد يتجاوزها في بعض التحسينات."
  },
  {
    "id": "java-16-020",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ما خطر استخدام forEach مع parallelStream لتجميع نتائج في قائمة عادية؟",
    "options": [
      "لا خطر؛ القوائم آمنة دائماً",
      "يتوقف التيار عند أول عنصر",
      "التنفيذ المتوازي من خيوط متعددة قد يفسد القائمة غير الآمنة للخيوط وترتيب النتائج غير مضمون",
      "تتحول النتائج إلى نصوص"
    ],
    "answer": 2,
    "explanation": "للتجميع المتوازي الآمن يُستخدم collect، وللحفاظ على الترتيب forEachOrdered بكلفة أداء."
  },
  {
    "id": "java-16-021",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ماذا يحدث عند استخدام Stream نفسه بعد عملية نهائية؟",
    "options": [
      "يعاد تشغيله من البداية تلقائياً",
      "يعيد نتيجة فارغة بصمت",
      "يتحول إلى تيار متوازٍ",
      "يُرمى IllegalStateException لأن التيار استُهلك ولا يمكن إعادة استخدامه"
    ],
    "answer": 3,
    "explanation": "Streams أحادية الاستخدام؛ لإعادة المعالجة يجب إنشاء تيار جديد من المصدر."
  },
  {
    "id": "java-16-022",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ كود الفرز العكسي وfindFirst التالي؟",
    "code": "System.out.println(Stream.of(\"b\", \"a\", \"c\").sorted(Comparator.reverseOrder()).findFirst().orElse(\"?\"));",
    "options": [
      "c",
      "a",
      "b",
      "?"
    ],
    "answer": 0,
    "explanation": "الفرز العكسي يضع c أولاً، فتعيدها findFirst."
  },
  {
    "id": "java-16-023",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ماذا تعيد عملية max على تيار فارغ؟",
    "options": [
      "null",
      "Optional فارغة",
      "صفراً",
      "ترمي NoSuchElementException حتماً"
    ],
    "answer": 1,
    "explanation": "min وmax تعيدان Optional لاحتمال فراغ التيار."
  },
  {
    "id": "java-16-024",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "لماذا يُفضل mapToInt(...).sum() على map(...).reduce(0, Integer::sum) غالباً؟",
    "options": [
      "لأنه يرتب الأعداد قبل جمعها",
      "لأنه يعمل على النصوص أيضاً",
      "لأنه يتجنب تغليف كل عدد في Integer ويوفر عمليات عددية جاهزة كـ average",
      "لأن reduce لا تعمل مع الأعداد"
    ],
    "answer": 2,
    "explanation": "التيارات البدائية المتخصصة IntStream وأخواتها مصممة للأداء والعمليات العددية."
  },
  {
    "id": "java-16-025",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ما الفرق بين takeWhile وfilter على تيار مرتب؟",
    "options": [
      "كلاهما يفحص كل العناصر دائماً",
      "takeWhile تحذف العناصر المطابقة",
      "filter تتوقف عند أول مطابقة",
      "takeWhile تتوقف نهائياً عند أول عنصر لا يحقق الشرط، بينما filter تفحص كل العناصر"
    ],
    "answer": 3,
    "explanation": "takeWhile وdropWhile تستغلان ترتيب التيار للتوقف المبكر."
  },
  {
    "id": "java-16-026",
    "topic": "Streams API",
    "difficulty": "medium",
    "question": "ماذا يحدث عند Collectors.toMap بمفاتيح مكررة دون دالة دمج؟",
    "options": [
      "يُرمى IllegalStateException عند اكتشاف المفتاح المكرر",
      "تُستبدل القيمة القديمة بصمت",
      "تُجمع القيم في قائمة تلقائياً",
      "يُحتفظ بالقيمة الأولى بصمت"
    ],
    "answer": 0,
    "explanation": "toMap صارمة مع التكرار؛ تمرير دالة دمج (merge function) يحدد كيفية حل التعارض."
  },
  {
    "id": "java-16-027",
    "topic": "Streams API",
    "difficulty": "hard",
    "question": "ماذا ينتج groupingBy مع مجمع لاحق (downstream) هو Collectors.counting()؟",
    "options": [
      "قائمة بأعداد المجموعات مرتبة",
      "Map من المفتاح إلى عدد عناصر كل مجموعة بدل قائمة العناصر",
      "Map من العدد إلى المفتاح",
      "مجموع العناصر كلها في رقم واحد"
    ],
    "answer": 1,
    "explanation": "المجمعات اللاحقة تخصص ما يُفعل بعناصر كل مجموعة: عدّها أو جمعها أو تحويلها."
  },
  {
    "id": "java-16-028",
    "topic": "Streams API",
    "difficulty": "hard",
    "question": "ما فائدة Collectors.summarizingInt؟",
    "options": [
      "فرز الأعداد وعدّها فقط",
      "تحويل الأعداد إلى نص ملخص",
      "حساب العدد والمجموع والمتوسط والأدنى والأعلى في مرور واحد داخل IntSummaryStatistics",
      "حذف القيم الشاذة من التيار"
    ],
    "answer": 2,
    "explanation": "summarizingInt يجمع إحصاءات متعددة بكفاءة بدل تمريرات منفصلة."
  },
  {
    "id": "java-16-029",
    "topic": "Streams API",
    "difficulty": "hard",
    "question": "كيف تُسطَّح قيم Optional داخل تيار مع تجاهل الفارغة منها؟",
    "options": [
      "بـ map مع Optional::get مباشرة بأمان دائماً",
      "بـ filter دون فحص الحضور",
      "بـ distinct على Optional",
      "بـ flatMap مع Optional::stream فينتج تيار بالقيم الحاضرة فقط"
    ],
    "answer": 3,
    "explanation": "Optional.stream() تحول الحاضر إلى تيار بعنصر والفارغ إلى تيار فارغ، وflatMap يدمجها."
  },
  {
    "id": "java-16-030",
    "topic": "Streams API",
    "difficulty": "hard",
    "question": "كيف يُبنى تيار لا نهائي بأمان لاستخراج أول عناصر منه؟",
    "options": [
      "بـ Stream.iterate أو generate مع عملية قصيرة الدارة مثل limit توقف الإنتاج",
      "بجمع التيار كله في قائمة أولاً",
      "باستخدام parallelStream دون limit",
      "بفرز التيار اللانهائي بـ sorted"
    ],
    "answer": 0,
    "explanation": "التيارات اللانهائية ممكنة بفضل الكسل، لكن عملية نهائية بلا حد مثل collect لن تنتهي."
  },
  {
    "id": "java-16-031",
    "topic": "Streams API",
    "difficulty": "hard",
    "question": "في تيار تسلسلي، لماذا قد لا تُعالج كل العناصر قبل findFirst؟",
    "options": [
      "لأن العناصر تُعالج بترتيب عشوائي",
      "لأن التنفيذ كسول وعنصراً بعنصر عبر الخط، فيتوقف عند أول نتيجة تحسم العملية النهائية",
      "لأن findFirst تتجاهل نصف العناصر دائماً",
      "لأن map تعمل بعد العملية النهائية"
    ],
    "answer": 1,
    "explanation": "الكسل مع قصير الدارة يعني أن العناصر اللاحقة قد لا تدخل الخط أصلاً."
  },
  {
    "id": "java-16-032",
    "topic": "Streams API",
    "difficulty": "hard",
    "question": "ما شرطا صحة reduce عند التنفيذ المتوازي؟",
    "options": [
      "أن يكون التيار مرتباً وأن تكون العناصر نصوصاً",
      "أن تُستخدم قائمة قابلة للتعديل",
      "أن تكون identity محايدة فعلاً وأن تكون عملية الدمج تجميعية (associative)",
      "أن يكون عدد العناصر زوجياً"
    ],
    "answer": 2,
    "explanation": "التوازي يقسم التيار ويدمج نتائج جزئية؛ بلا حيادية وتجميعية تختلف النتيجة عن التسلسلي."
  },
  {
    "id": "java-16-033",
    "topic": "Streams API",
    "difficulty": "hard",
    "question": "ما الفرق الجوهري بين collect وreduce؟",
    "options": [
      "collect للتيارات المتوازية فقط وreduce للتسلسلية فقط",
      "reduce تبني قائمة وcollect تعيد رقماً",
      "لا فرق إلا في الاسم",
      "collect اختزال قابل للتعديل (mutable reduction) يبني حاوية، وreduce يدمج القيم في قيمة جديدة كل مرة"
    ],
    "answer": 3,
    "explanation": "بناء قائمة بـ reduce بنسخها كل مرة غير كفء؛ collect مصممة لهذا بمورد ومراكم ودمج."
  },
  {
    "id": "java-16-034",
    "topic": "Streams API",
    "difficulty": "hard",
    "question": "ماذا يفعل Collectors.teeing منذ Java 12؟",
    "options": [
      "يمرر العناصر إلى مجمعين لاحقين معاً ثم يدمج نتيجتيهما بدالة أخيرة",
      "يقسم التيار إلى تيارين مستقلين للاستخدام اللاحق",
      "يكرر كل عنصر مرتين في النتيجة",
      "يجمع النتائج في Map بمفتاحين"
    ],
    "answer": 0,
    "explanation": "teeing مفيد مثلاً لحساب المتوسط من المجموع والعدد في مرور واحد."
  },
  {
    "id": "java-16-035",
    "topic": "Streams API",
    "difficulty": "hard",
    "question": "كيف تُجمع نتائج groupingBy في TreeMap مرتبة المفاتيح بدل HashMap؟",
    "options": [
      "بفرز التيار قبل التجميع حتماً وحده يكفي لضمان نوع الخريطة",
      "بتمرير مورد خريطة (map supplier) مثل TreeMap::new وسيطاً أوسط في groupingBy",
      "باستخدام partitioningBy بدلاً منها",
      "لا يمكن تغيير نوع الخريطة الناتجة"
    ],
    "answer": 1,
    "explanation": "صيغة groupingBy الكاملة تأخذ مصنفاً ومورد خريطة ومجمعاً لاحقاً، فتتحكم في نوع الخريطة وترتيبها."
  },
  {
    "id": "java-17-001",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "ماذا يمثّل الكائن الناتج عن Path.of(\"data\", \"a.txt\")؟",
    "options": [
      "مساراً (Path) يدل على موقع ملف أو مجلد، دون أن يعني ذلك وجوده فعلياً على القرص",
      "محتوى الملف a.txt مقروءاً بالكامل في الذاكرة",
      "قناة (Channel) مفتوحة جاهزة للكتابة في الملف",
      "ضماناً بأن المجلد data والملف a.txt موجودان"
    ],
    "answer": 0,
    "explanation": "Path مجرد تمثيل لموقع في نظام الملفات؛ إنشاؤه لا يفتح الملف ولا يتحقق من وجوده، وتُستخدم Files للعمليات الفعلية."
  },
  {
    "id": "java-17-002",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "ما وظيفة Files.exists(path)؟",
    "options": [
      "إنشاء الملف إن لم يكن موجوداً ثم إرجاع true",
      "التحقق مما إذا كان الملف أو المجلد الذي يشير إليه المسار موجوداً",
      "التحقق من أن الملف قابل للكتابة فقط",
      "قراءة أول سطر من الملف للتحقق من سلامته"
    ],
    "answer": 1,
    "explanation": "exists تختبر الوجود فقط ولا تنشئ شيئاً؛ وللتحقق من إمكانية الكتابة تُستخدم Files.isWritable."
  },
  {
    "id": "java-17-003",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "ماذا تفعل Files.readString(path)؟",
    "options": [
      "تقرأ أول سطر فقط من الملف",
      "تعيد Stream من الأسطر يُقرأ عند الحاجة",
      "تقرأ محتوى الملف النصي كاملاً وتعيده كـ String واحد (بترميز UTF-8 افتراضياً)",
      "تقرأ الملف كبايتات خام دون أي فك ترميز"
    ],
    "answer": 2,
    "explanation": "readString مناسبة للملفات النصية الصغيرة والمتوسطة لأنها تحمّل المحتوى كله في الذاكرة دفعة واحدة."
  },
  {
    "id": "java-17-004",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "عند استدعاء Files.writeString(path, text) دون خيارات إضافية، ماذا يحدث إن كان الملف موجوداً مسبقاً؟",
    "options": [
      "تُضاف الكتابة في نهاية الملف بعد المحتوى القديم",
      "يُرمى استثناء لأن الملف موجود",
      "يُنشأ ملف جديد باسم مختلف تلقائياً",
      "يُفرَّغ محتواه القديم ويُكتب النص الجديد مكانه (إنشاء إن لم يوجد، واقتطاع إن وجد)"
    ],
    "answer": 3,
    "explanation": "السلوك الافتراضي هو CREATE وTRUNCATE_EXISTING وWRITE؛ وللإضافة في النهاية يلزم StandardOpenOption.APPEND."
  },
  {
    "id": "java-17-005",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "ما الفائدة الأساسية من BufferedReader عند قراءة ملف نصي؟",
    "options": [
      "تقليل عدد عمليات القراءة الفعلية من القرص عبر التخزين المؤقت (Buffering) في الذاكرة",
      "تشفير محتوى الملف أثناء القراءة تلقائياً",
      "تحويل البايتات إلى أحرف دون الحاجة إلى Charset",
      "جعل القراءة آمنة للاستخدام من عدة خيوط دون مزامنة"
    ],
    "answer": 0,
    "explanation": "المخزن المؤقت يقرأ كتلاً أكبر دفعة واحدة، فيقلّ عدد استدعاءات نظام التشغيل المكلفة مقارنة بالقراءة حرفاً حرفاً."
  },
  {
    "id": "java-17-006",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "ما الفرق الجوهري بين InputStream وReader في Java؟",
    "options": [
      "InputStream للملفات فقط وReader للشبكة فقط",
      "InputStream يتعامل مع بايتات خام (byte)، بينما Reader يتعامل مع أحرف (char) بعد فك الترميز",
      "Reader أسرع دائماً لأنه يتجاوز نظام التشغيل",
      "لا فرق؛ هما اسمان لنفس الفئة"
    ],
    "answer": 1,
    "explanation": "لذلك تُستخدم Streams للبيانات الثنائية كالصور، وReaders/Writers للنصوص مع تحديد Charset مناسب."
  },
  {
    "id": "java-17-007",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "لماذا يُفضَّل try-with-resources عند فتح ملف للقراءة؟",
    "options": [
      "لأنه يمنع حدوث أي استثناء أثناء القراءة",
      "لأنه يقرأ الملف كاملاً قبل بدء التنفيذ",
      "لأنه يغلق المورد تلقائياً عند انتهاء الكتلة، حتى لو حدث استثناء أثناء القراءة",
      "لأنه يجعل الملف للقراءة فقط على مستوى نظام التشغيل"
    ],
    "answer": 2,
    "explanation": "أي مورد يطبّق AutoCloseable يُغلق تلقائياً، مما يمنع تسرب مقابض الملفات (File Handles) عند الأخطاء."
  },
  {
    "id": "java-17-008",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "ما الفرق بين Files.createDirectory وFiles.createDirectories؟",
    "options": [
      "الأولى للملفات والثانية للمجلدات",
      "الثانية تحذف المجلدات الموجودة قبل الإنشاء",
      "لا فرق بينهما إلا في الاسم",
      "الأولى تنشئ مجلداً واحداً وتفشل إن غاب الأب، والثانية تنشئ كل المجلدات الأب الغائبة أيضاً"
    ],
    "answer": 3,
    "explanation": "createDirectories مناسبة لبناء مسار متداخل كامل، ولا ترمي استثناء إذا كان المجلد موجوداً أصلاً كمجلد."
  },
  {
    "id": "java-17-009",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود التالي الذي يستخدم resolve؟",
    "code": "Path base = Path.of(\"data\", \"reports\");\nSystem.out.println(base.resolve(\"jan.txt\"));",
    "options": [
      "data/reports/jan.txt (بفاصل المسار الخاص بنظام التشغيل)",
      "jan.txt فقط",
      "data/reports/../jan.txt",
      "يحدث استثناء لأن المسار غير موجود"
    ],
    "answer": 0,
    "explanation": "resolve يضمّ المسار النسبي إلى المسار الأساسي لتكوين مسار جديد، دون الوصول إلى القرص."
  },
  {
    "id": "java-17-010",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "ماذا يعيد path.getFileName() للمسار data/reports/jan.txt؟",
    "options": [
      "المسار الكامل من الجذر",
      "آخر عنصر في المسار، أي jan.txt",
      "المجلد الأب reports",
      "امتداد الملف txt فقط"
    ],
    "answer": 1,
    "explanation": "getFileName يعيد العنصر الأخير (اسم الملف أو المجلد)، ويعيد null إذا كان المسار هو الجذر وحده."
  },
  {
    "id": "java-17-011",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "ماذا يحدث عند استدعاء Files.copy(source, target) دون خيارات وكان target موجوداً مسبقاً؟",
    "options": [
      "يُستبدل الملف الهدف بصمت",
      "تُدمج محتويات الملفين معاً",
      "يُرمى FileAlreadyExistsException ولا يُستبدل الملف",
      "يُحذف الملف المصدر بعد النسخ"
    ],
    "answer": 2,
    "explanation": "الاستبدال يحتاج صراحة إلى StandardCopyOption.REPLACE_EXISTING؛ والنسخ لا يحذف المصدر أبداً."
  },
  {
    "id": "java-17-012",
    "topic": "File I/O and NIO basics",
    "difficulty": "easy",
    "question": "لماذا يُمرَّر StandardCharsets.UTF_8 إلى Files.newBufferedReader(path, charset)؟",
    "options": [
      "لتسريع القراءة عبر ضغط البيانات",
      "لجعل الملف قابلاً للقراءة من عدة عمليات معاً",
      "لتشفير النص المقروء قبل إرجاعه",
      "لتحديد كيفية فك ترميز بايتات الملف إلى أحرف، بدل الاعتماد على ترميز المنصة الافتراضي"
    ],
    "answer": 3,
    "explanation": "تحديد Charset صراحة يجعل السلوك ثابتاً عبر الأنظمة، ويمنع تلف الأحرف العربية عند اختلاف الترميز الافتراضي."
  },
  {
    "id": "java-17-013",
    "topic": "File I/O and NIO basics",
    "difficulty": "medium",
    "question": "متى تكون Files.readAllLines(path) خياراً غير مناسب؟",
    "options": [
      "عند قراءة ملف ضخم جداً، لأنها تحمّل كل الأسطر في الذاكرة دفعة واحدة",
      "عند قراءة ملف نصي صغير من بضعة أسطر",
      "عند الحاجة إلى الوصول العشوائي لأسطر محددة بالفهرس",
      "عندما يكون الملف بترميز UTF-8"
    ],
    "answer": 0,
    "explanation": "للملفات الكبيرة يُفضَّل البث سطراً سطراً عبر BufferedReader أو Files.lines لتجنب استهلاك ذاكرة مفرط."
  },
  {
    "id": "java-17-014",
    "topic": "File I/O and NIO basics",
    "difficulty": "medium",
    "question": "ما الالتزام المهم عند استخدام Files.walk(dir)؟",
    "options": [
      "استدعاء sorted() قبل أي عملية أخرى حتماً",
      "إغلاق الـ Stream الناتج (مثلاً بـ try-with-resources) لأنه يمسك موارد نظام ملفات مفتوحة",
      "تحويل النتيجة إلى List قبل إغلاق المجلد يدوياً",
      "لا التزام؛ الـ Stream يُغلق وحده دائماً فور إنشائه"
    ],
    "answer": 1,
    "explanation": "walk يفتح مقابض مجلدات أثناء التجوال الكسول، فإغلاق الـ Stream يحرّرها؛ وعدم الإغلاق قد يمنع حذف المجلدات لاحقاً."
  },
  {
    "id": "java-17-015",
    "topic": "File I/O and NIO basics",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود التالي الذي يستخدم normalize؟",
    "code": "Path p = Path.of(\"a\", \"b\", \"..\", \"c\");\nSystem.out.println(p.normalize());",
    "options": [
      "a/b/../c كما هو دون تغيير",
      "c فقط",
      "a/c",
      "يحدث استثناء لأن المسار غير موجود على القرص"
    ],
    "answer": 2,
    "explanation": "normalize يزيل عناصر . و.. زائدة معجمياً (Lexically) دون الوصول إلى القرص أو حل الروابط الرمزية."
  },
  {
    "id": "java-17-016",
    "topic": "File I/O and NIO basics",
    "difficulty": "medium",
    "question": "ما شرط عمل a.relativize(b) بنجاح في الحالة العامة؟",
    "options": [
      "أن يكون الملفان موجودين فعلياً على القرص",
      "أن يكون b داخل a حتماً",
      "أن يتساوى عمق المسارين تماماً",
      "أن يكون المساران من النوع نفسه (كلاهما مطلق أو كلاهما نسبي) ولهما الجذر نفسه إن كانا مطلقين"
    ],
    "answer": 3,
    "explanation": "relativize عملية معجمية تبني مساراً نسبياً من a إلى b، وتفشل عند اختلاف النوع أو الجذر (كاختلاف محرك الأقراص في Windows)."
  },
  {
    "id": "java-17-017",
    "topic": "File I/O and NIO basics",
    "difficulty": "medium",
    "question": "ماذا يعني خيار StandardCopyOption.ATOMIC_MOVE عند نقل ملف بـ Files.move؟",
    "options": [
      "يُطلب نقل الملف كعملية ذرّية واحدة، وقد يُرمى AtomicMoveNotSupportedException إن لم يدعمها نظام الملفات",
      "يُنسخ الملف ثم يُحذف الأصل دائماً على خطوتين منفصلتين",
      "يُضغط الملف أثناء النقل لتوفير المساحة",
      "يُمنع أي برنامج آخر من قراءة الملف نهائياً بعد النقل"
    ],
    "answer": 0,
    "explanation": "النقل الذرّي يضمن ألا يرى المراقب حالة وسطى، لكنه غير مضمون عبر أنظمة ملفات مختلفة، ولا يتحول تلقائياً لنقل عادي عند غياب الدعم."
  },
  {
    "id": "java-17-018",
    "topic": "File I/O and NIO basics",
    "difficulty": "medium",
    "question": "لماذا قد لا تصل البيانات المكتوبة عبر BufferedWriter إلى الملف فوراً بعد write()؟",
    "options": [
      "لأن write() تحجز البيانات حتى إعادة تشغيل البرنامج",
      "لأنها قد تبقى في المخزن المؤقت بالذاكرة حتى يمتلئ أو يُستدعى flush() أو close()",
      "لأن نظام التشغيل يؤجل كل كتابة ساعة كاملة",
      "لأن BufferedWriter يكتب في ملف مؤقت آخر دائماً"
    ],
    "answer": 1,
    "explanation": "إغلاق الكاتب يفرّغ المخزن، ولهذا يضمن try-with-resources وصول البيانات؛ أما الاعتماد على write وحدها فقد يفقد البيانات عند تعطل البرنامج."
  },
  {
    "id": "java-17-019",
    "topic": "File I/O and NIO basics",
    "difficulty": "medium",
    "question": "ما طبيعة البيانات التي يكتبها DataOutputStream.writeInt ويقرؤها DataInputStream.readInt؟",
    "options": [
      "نص عشري متبوع بسطر جديد",
      "عدد مكتوب بأحرف UTF-8 دائماً",
      "تمثيل ثنائي (Binary) من 4 بايتات للعدد، لا نص عشري مقروء",
      "قيمة مضغوطة بصيغة ZIP"
    ],
    "answer": 2,
    "explanation": "هذه الفئات لتبادل بيانات ثنائية بصيغة محددة الترتيب (Big-Endian)، ويجب أن تتطابق ترتيبات الكتابة والقراءة تماماً."
  },
  {
    "id": "java-17-020",
    "topic": "File I/O and NIO basics",
    "difficulty": "medium",
    "question": "ما خاصية Files.lines(path) التي تميّزها عن readAllLines؟",
    "options": [
      "تقرأ الملف كله فوراً لكنها تخفي ذلك",
      "تعيد الأسطر مرتبة أبجدياً تلقائياً",
      "تعمل على الملفات الثنائية فقط",
      "تعيد Stream كسولاً (Lazy) يقرأ الأسطر عند الطلب، ويبقى الملف مفتوحاً حتى يُغلق الـ Stream"
    ],
    "answer": 3,
    "explanation": "الكسولية توفّر الذاكرة مع الملفات الكبيرة، لكنها تفرض إغلاق الـ Stream بـ try-with-resources لتحرير مقبض الملف."
  },
  {
    "id": "java-17-021",
    "topic": "File I/O and NIO basics",
    "difficulty": "hard",
    "question": "لدينا مساران مختلفان يشيران عبر رابط رمزي (Symbolic Link) إلى الملف نفسه. ما الفرق بين path1.equals(path2) وFiles.isSameFile(path1, path2)؟",
    "options": [
      "equals تقارن المسارين معجمياً فتعيد false غالباً، بينما isSameFile تتحقق من الهوية الفعلية على القرص فتعيد true",
      "كلاهما يعيد true دائماً لأن الملف واحد",
      "equals تصل إلى القرص وisSameFile معجمية فقط",
      "isSameFile تقارن محتوى الملفين بايتاً ببايت"
    ],
    "answer": 0,
    "explanation": "equals عملية على تمثيل المسار فقط، أما isSameFile فتسأل نظام الملفات إن كان المساران يدلان على الملف ذاته، دون مقارنة المحتوى."
  },
  {
    "id": "java-17-022",
    "topic": "File I/O and NIO basics",
    "difficulty": "hard",
    "question": "عند استخدام WatchService لمراقبة مجلد، لماذا لا يكفي حدث ENTRY_MODIFY وحده للجزم بأن كتابة الملف اكتملت؟",
    "options": [
      "لأن WatchService لا يعمل إلا مرة واحدة ثم يتوقف نهائياً",
      "لأن الحدث قد يصل أثناء استمرار الكتابة، وقد تُفقد أحداث عند حدث OVERFLOW، فيلزم التحقق وإعادة المسح",
      "لأن الحدث يعني حذف الملف حتماً لا تعديله",
      "لأن المراقبة تتطلب إعادة تشغيل JVM عند كل حدث"
    ],
    "answer": 1,
    "explanation": "أحداث المراقبة إشعارات تقريبية التوقيت؛ التطبيقات المتينة تنتظر استقرار حجم الملف وتعيد فحص المجلد عند OVERFLOW."
  },
  {
    "id": "java-17-023",
    "topic": "File I/O and NIO basics",
    "difficulty": "hard",
    "question": "بعد كتابة بايتات في ByteBuffer عبر put()، لماذا يُستدعى flip() قبل القراءة منه بـ get()؟",
    "code": "ByteBuffer buf = ByteBuffer.allocate(4);\nbuf.put((byte) 7);\nbuf.put((byte) 9);\nbuf.flip();\nSystem.out.println(buf.get() + \" \" + buf.get());",
    "options": [
      "لأنه يعكس ترتيب البايتات داخل المخزن",
      "لأنه يفرّغ المخزن ويصفّر كل البايتات",
      "لأنه يضبط limit عند موضع الكتابة الحالي ويعيد position إلى الصفر، فيُقرأ ما كُتب فقط من البداية",
      "لأنه يحوّل المخزن إلى مخزن مباشر (Direct)"
    ],
    "answer": 2,
    "explanation": "flip يبدّل المخزن من وضع الكتابة إلى وضع القراءة؛ وبدونه ستبدأ القراءة من نهاية البيانات أو تقرأ ما بعدها."
  },
  {
    "id": "java-17-024",
    "topic": "File I/O and NIO basics",
    "difficulty": "hard",
    "question": "لماذا يُفضَّل Files.createTempFile على اختراع اسم ملف مؤقت يدوياً في مجلد مشترك؟",
    "options": [
      "لأنه يضغط الملف المؤقت تلقائياً",
      "لأنه يجعل الملف المؤقت دائماً لا يُحذف أبداً",
      "لأنه يشفّر محتوى الملف المؤقت بمفتاح عشوائي",
      "لأنه ينشئ الملف ذرّياً باسم غير متوقع، مما يقلل خطر هجمات التنبؤ بالاسم والروابط الرمزية الخبيثة"
    ],
    "answer": 3,
    "explanation": "إنشاء الملف ذرّياً يمنع سباقاً يستغل فيه مهاجم اسماً متوقعاً لزرع رابط رمزي؛ وتبقى صلاحيات الوصول خاضعة لنظام التشغيل."
  },
  {
    "id": "java-17-025",
    "topic": "File I/O and NIO basics",
    "difficulty": "hard",
    "question": "في NIO غير الحاجب (Non-blocking) مع Selector، ماذا يعني أن قناة أصبحت جاهزة للقراءة (OP_READ)؟",
    "options": [
      "أن القراءة لن تحجب الخيط غالباً لوجود بيانات أو نهاية اتصال، لكن رسالة كاملة قد لا تكون وصلت بعد، فيلزم التجميع والتأطير (Framing)",
      "أن رسالة التطبيق الكاملة وصلت حتماً دفعة واحدة",
      "أن الطرف الآخر أغلق الاتصال حتماً",
      "أن القناة أصبحت للكتابة فقط"
    ],
    "answer": 0,
    "explanation": "الجاهزية إشارة على مستوى النقل لا الرسائل؛ يجب القراءة حتى 0 أو -1 وتجميع البايتات حتى اكتمال بروتوكول الرسالة."
  },
  {
    "id": "java-18-001",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين Thread وRunnable؟",
    "options": [
      "Runnable خيط أسرع من Thread",
      "Runnable يعرّف المهمة المراد تنفيذها، وThread هو خيط التنفيذ الذي يشغّلها",
      "Thread مهمة وRunnable نظام تشغيل مصغر",
      "لا فرق؛ كلاهما ينشئ عملية (Process) جديدة"
    ],
    "answer": 1,
    "explanation": "فصل المهمة عن آلية التنفيذ يسمح بتشغيل Runnable نفسه عبر خيط مباشر أو ExecutorService دون تغيير الكود."
  },
  {
    "id": "java-18-002",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "easy",
    "question": "ما الفرق بين استدعاء thread.start() واستدعاء thread.run() مباشرة؟",
    "options": [
      "run() تنشئ خيطين وstart() تنشئ خيطاً واحداً",
      "start() تنفّذ في الخيط الحالي وrun() في خيط جديد",
      "start() تنشئ خيطاً جديداً ينفّذ run() بالتوازي، بينما run() المباشرة تنفّذ كأي دالة عادية في الخيط الحالي",
      "لا فرق عملي بينهما"
    ],
    "answer": 2,
    "explanation": "استدعاء run() مباشرة خطأ شائع لأنه لا يحقق أي توازٍ؛ كما أن start() لا تُستدعى مرتين على الخيط نفسه."
  },
  {
    "id": "java-18-003",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "easy",
    "question": "ما الفرق بين Thread.sleep() وObject.wait()؟",
    "options": [
      "wait توقف كل خيوط البرنامج وsleep توقف خيطاً واحداً",
      "sleep تحرّر كل الأقفال وwait لا تحرّر شيئاً",
      "كلاهما ينهي الخيط نهائياً",
      "sleep توقف الخيط مؤقتاً دون تحرير الأقفال، بينما wait تحرّر قفل المراقب (Monitor) وتنتظر إشعاراً"
    ],
    "answer": 3,
    "explanation": "wait جزء من آلية التنسيق بين الخيوط وتتطلب امتلاك القفل، أما sleep فمجرد تأخير زمني يحتفظ بالأقفال."
  },
  {
    "id": "java-18-004",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "easy",
    "question": "ما الغرض من كلمة synchronized؟",
    "options": [
      "ضمان أن خيطاً واحداً فقط ينفّذ القسم الحرج المحمي بالقفل نفسه في اللحظة ذاتها (Mutual Exclusion)",
      "تسريع التنفيذ عبر تشغيل القسم على عدة أنوية معاً",
      "منع إنشاء خيوط جديدة أثناء التنفيذ",
      "تحويل الدالة إلى دالة ثابتة (static) تلقائياً"
    ],
    "answer": 0,
    "explanation": "synchronized تحمي البيانات المشتركة من التداخلات، وتوفر أيضاً ضمانات رؤية (Visibility) عند الدخول والخروج من القفل."
  },
  {
    "id": "java-18-005",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "easy",
    "question": "ماذا يضمن volatile لمتغير، وماذا لا يضمن؟",
    "options": [
      "يضمن الذرّية والرؤية معاً لكل عملية",
      "يضمن رؤية أحدث قيمة مكتوبة عبر الخيوط، لكنه لا يجعل العمليات المركبة مثل count++ ذرّية",
      "يمنع أي خيط آخر من قراءة المتغير",
      "يخزّن المتغير على القرص بدل الذاكرة"
    ],
    "answer": 1,
    "explanation": "count++ قراءة وتعديل وكتابة، فقد تتداخل الخيوط رغم volatile؛ والحل قفل أو AtomicInteger."
  },
  {
    "id": "java-18-006",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "easy",
    "question": "ما فائدة ExecutorService بدل إنشاء Thread يدوياً لكل مهمة؟",
    "options": [
      "إلغاء الحاجة إلى أي مزامنة بين المهام",
      "تنفيذ كل المهام في خيط واحد دائماً",
      "إدارة مجموعة خيوط (Thread Pool) وإعادة استخدامها وجدولة المهام بدل كلفة إنشاء خيط جديد كل مرة",
      "تحويل المهام إلى عمليات منفصلة في نظام التشغيل"
    ],
    "answer": 2,
    "explanation": "المجمّع يحدّ عدد الخيوط المتزامنة ويعيد استخدامها، مما يضبط استهلاك الموارد ويبسّط إدارة دورة الحياة."
  },
  {
    "id": "java-18-007",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "easy",
    "question": "ما الفرق بين Runnable وCallable؟",
    "options": [
      "Runnable يعيد قيمة وCallable لا يعيد",
      "Callable يعمل في الخيط الرئيسي فقط",
      "لا فرق بينهما في Java الحديثة",
      "Callable يعيد قيمة ويمكنه رمي استثناءات مدققة (Checked)، بينما Runnable لا يعيد قيمة"
    ],
    "answer": 3,
    "explanation": "نتيجة Callable تُستلم عادة عبر Future عند إرساله إلى ExecutorService."
  },
  {
    "id": "java-18-008",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "easy",
    "question": "ماذا تفعل thread.join()؟",
    "options": [
      "تجعل الخيط الحالي ينتظر حتى ينتهي الخيط المستهدَف من التنفيذ",
      "تدمج خيطين في خيط واحد دائماً",
      "تنهي الخيط المستهدَف فوراً بالقوة",
      "ترفع أولوية الخيط إلى الحد الأقصى"
    ],
    "answer": 0,
    "explanation": "join وسيلة بسيطة للمزامنة عند الحاجة إلى نتيجة خيط قبل المتابعة، وهي قابلة للمقاطعة بـ InterruptedException."
  },
  {
    "id": "java-18-009",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "easy",
    "question": "كيف تعمل مقاطعة الخيط (Interrupt) في Java؟",
    "options": [
      "تقتل الخيط فوراً في أي نقطة دون فرصة للتنظيف",
      "هي طلب تعاوني: يُضبط علم المقاطعة أو يُرمى InterruptedException، وعلى الكود الاستجابة وإنهاء عمله بنظافة",
      "تجمّد الخيط نهائياً حتى إعادة تشغيل JVM",
      "تحذف الخيط من الذاكرة مباشرة"
    ],
    "answer": 1,
    "explanation": "لا توجد قتلة قسرية آمنة للخيوط؛ التعاون عبر فحص isInterrupted والتعامل مع الاستثناء هو النمط الصحيح."
  },
  {
    "id": "java-18-010",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "easy",
    "question": "ما الجمود (Deadlock) في البرمجة المتزامنة؟",
    "options": [
      "توقف البرنامج بسبب نفاد الذاكرة",
      "بطء التنفيذ بسبب كثرة الخيوط فقط",
      "حالة ينتظر فيها كل خيط قفلاً يمسكه خيط آخر في دائرة مغلقة، فلا يتقدم أي منها",
      "انتهاء كل الخيوط بنجاح في الوقت نفسه"
    ],
    "answer": 2,
    "explanation": "يحدث غالباً عند الحصول على عدة أقفال بترتيب مختلف؛ والوقاية بتوحيد ترتيب الحصول عليها."
  },
  {
    "id": "java-18-011",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "لماذا قد يعطي عدّاد مشترك count++ من عدة خيوط نتيجة أقل من المتوقع؟",
    "code": "class Counter {\n    int count;\n    void inc() { count++; } // تُستدعى من خيوط كثيرة معاً\n}",
    "options": [
      "لأن int لا يتجاوز 100 في الخيوط",
      "لأن JVM يقرّب النتائج المتزامنة دائماً",
      "لأن الخيوط لا تستطيع تعديل الحقول أصلاً",
      "لأن الزيادة ليست ذرّية: قراءة وتعديل وكتابة قد تتداخل فتضيع بعض الزيادات (Race Condition)"
    ],
    "answer": 3,
    "explanation": "هذا سباق بيانات كلاسيكي؛ يُحل بـ synchronized أو AtomicInteger.incrementAndGet أو LongAdder حسب الحمل."
  },
  {
    "id": "java-18-012",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "ماذا تفعل AtomicInteger.incrementAndGet()؟",
    "options": [
      "تزيد القيمة وتعيدها كعملية ذرّية واحدة آمنة بين الخيوط دون قفل صريح",
      "تزيد القيمة في خيط منفصل جديد",
      "تعيد القيمة دون زيادتها",
      "تقفل كل كائنات AtomicInteger في البرنامج"
    ],
    "answer": 0,
    "explanation": "تعتمد داخلياً على عمليات CAS (Compare-And-Swap) على مستوى المعالج، وهي مناسبة للعدّادات البسيطة."
  },
  {
    "id": "java-18-013",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "ما الفرق بين synchronized على دالة عادية وsynchronized على دالة static؟",
    "options": [
      "الأولى تقفل على كل كائنات البرنامج والثانية على كائن واحد",
      "الأولى تقفل على كائن this، والثانية تقفل على كائن Class الخاص بالفئة",
      "لا فرق؛ القفل واحد في الحالتين",
      "الثانية لا توفر أي استبعاد متبادل"
    ],
    "answer": 1,
    "explanation": "اختلاف القفل يعني أن خيطاً في دالة عادية وآخر في static قد يعملان معاً على بيانات مشتركة إن لم يُنتبه لذلك."
  },
  {
    "id": "java-18-014",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "لماذا يُوضع استدعاء lock.unlock() داخل finally عند استخدام ReentrantLock؟",
    "options": [
      "لأن unlock لا تعمل إلا داخل finally",
      "لجعل القفل أسرع",
      "لضمان تحرير القفل حتى لو رُمي استثناء داخل القسم الحرج، منعاً لبقاء القفل محجوزاً وجمود الآخرين",
      "لتحويل القفل إلى قفل عادل (Fair) تلقائياً"
    ],
    "answer": 2,
    "explanation": "على عكس synchronized التي تحرّر تلقائياً، القفل الصريح مسؤولية المبرمج؛ ونسيان التحرير خطأ خطير."
  },
  {
    "id": "java-18-015",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "لماذا يُكتب انتظار شرط مع wait() داخل حلقة while لا if؟",
    "options": [
      "لأن while أسرع من if في الخيوط",
      "لأن wait لا تعمل داخل if أصلاً وتفشل في التجميع",
      "لمنع الخيط من الاستيقاظ نهائياً",
      "لأن الخيط قد يستيقظ دون إشعار حقيقي (Spurious Wakeup) أو يتغير الشرط قبل إعادة الحصول على القفل، فيجب إعادة فحص الشرط"
    ],
    "answer": 3,
    "explanation": "النمط الصحيح: while (!condition) wait(); مع استدعاء wait وnotify داخل synchronized على القفل نفسه."
  },
  {
    "id": "java-18-016",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "ماذا يحدث عند استدعاء future.get() قبل اكتمال المهمة، وماذا لو رمت المهمة استثناء؟",
    "options": [
      "يحجب الخيط الحالي حتى تكتمل المهمة، وإن فشلت يُرمى ExecutionException يغلّف السبب الأصلي",
      "يعيد null فوراً دون انتظار",
      "ينهي المهمة ويلغيها تلقائياً",
      "يعيد قيمة افتراضية ويتجاهل الاستثناء"
    ],
    "answer": 0,
    "explanation": "get نقطة مزامنة حاجبة؛ وللتحقق دون حجب تُستخدم isDone، وللأسلوب غير الحاجب CompletableFuture."
  },
  {
    "id": "java-18-017",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "ما أثر استخدام Executors.newFixedThreadPool(4) عند إرسال مهام كثيرة؟",
    "options": [
      "تُنشأ خيوط جديدة بلا حد لكل مهمة",
      "تعمل 4 مهام كحد أقصى بالتوازي، وتنتظر البقية في قائمة انتظار حتى يتحرر خيط",
      "تُلغى المهام الزائدة عن 4 تلقائياً",
      "تعمل كل المهام في خيط واحد بالتناوب"
    ],
    "answer": 1,
    "explanation": "تحديد حجم المجمّع يضبط التوازي واستهلاك الموارد؛ ويجب الانتباه لحجم قائمة الانتظار حتى لا تتراكم مهام بلا حد."
  },
  {
    "id": "java-18-018",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "ماذا تعني علاقة Happens-Before بين كتابة volatile وقراءة لاحقة لها؟",
    "options": [
      "أن القراءة تحدث قبل الكتابة زمنياً حتماً",
      "أن الخيطين يعملان على النواة نفسها",
      "أن كل ما كتبه الخيط قبل الكتابة في volatile يصبح مرئياً للخيط الذي قرأ القيمة الجديدة بعدها",
      "أن المتغير يصبح ثابتاً لا يتغير"
    ],
    "answer": 2,
    "explanation": "volatile تنشئ حاجز ذاكرة يرتّب الرؤية، وهذا أساس أنماط نشر الأعلام (Flag) بين الخيوط بأمان."
  },
  {
    "id": "java-18-019",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "هل يجعل ConcurrentHashMap أي عملية مركبة آمنة تلقائياً، مثل: إن لم يوجد المفتاح فأضفه؟",
    "options": [
      "نعم؛ كل تركيب من عملياته يصبح ذرّياً تلقائياً",
      "لا؛ حتى get وput المفردتان غير آمنتين فيه",
      "نعم بشرط استخدام مفاتيح String فقط",
      "لا؛ العمليات المفردة آمنة، لكن التركيب يحتاج عملية ذرّية مثل putIfAbsent أو computeIfAbsent"
    ],
    "answer": 3,
    "explanation": "بين فحص containsKey والإضافة قد يتدخل خيط آخر؛ العمليات الذرّية المدمجة مصممة لهذا الغرض."
  },
  {
    "id": "java-18-020",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "ما وظيفة CountDownLatch؟",
    "options": [
      "جعل خيط أو أكثر ينتظر حتى يصل عدّاد إلى الصفر عبر استدعاءات countDown من خيوط أخرى",
      "عدّ عدد الخيوط المنشأة في البرنامج",
      "إيقاف كل الخيوط عند حدوث خطأ",
      "توزيع المهام على الخيوط بالتساوي"
    ],
    "answer": 0,
    "explanation": "يُستخدم مثلاً لانتظار اكتمال عدة مهام تهيئة قبل بدء العمل، ولا يمكن إعادة ضبطه بعد بلوغ الصفر."
  },
  {
    "id": "java-18-021",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "ما وظيفة Semaphore في التزامن؟",
    "options": [
      "إرسال إشارات شبكية بين العمليات",
      "تحديد عدد الخيوط المسموح لها بدخول قسم أو استخدام مورد في وقت واحد عبر تصاريح (Permits)",
      "تشفير البيانات المتبادلة بين الخيوط",
      "منع إنشاء أكثر من كائن واحد من فئة"
    ],
    "answer": 1,
    "explanation": "acquire تأخذ تصريحاً وقد تحجب عند نفاده، وrelease تعيده؛ ومناسب لمحدودية الاتصالات أو الموارد."
  },
  {
    "id": "java-18-022",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "ما فكرة ThreadLocal؟",
    "options": [
      "تخزين المتغير على القرص المحلي",
      "جعل المتغير مشتركاً بين كل الخيوط بقفل تلقائي",
      "إعطاء كل خيط نسخته الخاصة من المتغير، فلا تتداخل الخيوط على القيمة نفسها",
      "حصر المتغير في الدالة main فقط"
    ],
    "answer": 2,
    "explanation": "مفيد لسياقات مثل تنسيقات التاريخ غير الآمنة خيطياً، مع الحذر من تسرب الذاكرة في مجمّعات الخيوط إن لم يُنظَّف بـ remove."
  },
  {
    "id": "java-18-023",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "medium",
    "question": "ما الفرق بين ExecutorService.shutdown() وshutdownNow()؟",
    "options": [
      "الأولى تقتل JVM والثانية تغلق المجمّع فقط",
      "الثانية تنتظر بهدوء والأولى تقاطع فوراً",
      "لا فرق بينهما إلا في الاسم",
      "الأولى توقف قبول مهام جديدة وتنتظر إكمال المرسلة، والثانية تحاول مقاطعة الجارية وتعيد المهام المنتظرة غير المنفذة"
    ],
    "answer": 3,
    "explanation": "الإغلاق الرشيق يبدأ بـ shutdown مع awaitTermination، ولا يُلجأ إلى shutdownNow إلا عند تجاوز مهلة."
  },
  {
    "id": "java-18-024",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "في نمط Double-Checked Locking لإنشاء Singleton كسول، لماذا يجب أن يكون الحقل volatile؟",
    "options": [
      "لمنع رؤية كائن نصف مهيأ بسبب إعادة ترتيب تعليمات الإنشاء ونشر المرجع قبل اكتمال البنّاء",
      "لجعل الحقل قابلاً للتسلسل (Serialization)",
      "لمنع تغيير الحقل بعد إنشائه من أي كود",
      "لأنه شرط تجميعي في كل Singleton"
    ],
    "answer": 0,
    "explanation": "بدون volatile قد يرى خيط مرجعاً غير null لكائن لم تكتمل تهيئته؛ والبدائل: التهيئة المبكرة أو نمط Holder."
  },
  {
    "id": "java-18-025",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "ما الاستراتيجية الأبسط لمنع Deadlock عند الحاجة إلى قفلين معاً؟",
    "options": [
      "زيادة عدد الخيوط العاملة",
      "فرض ترتيب عالمي ثابت للحصول على الأقفال في كل الخيوط",
      "استخدام sleep عشوائي قبل كل قفل كحل مضمون",
      "جعل كل الدوال static"
    ],
    "answer": 1,
    "explanation": "كسر شرط الانتظار الدائري بترتيب ثابت يمنع الدائرة المغلقة من الأساس، بخلاف التأخيرات العشوائية غير المضمونة."
  },
  {
    "id": "java-18-026",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "ما الفرق بين thenApply وthenCompose في CompletableFuture؟",
    "options": [
      "thenCompose تعمل على خيط جديد دائماً وthenApply على الخيط الحالي حتماً",
      "thenApply للاستثناءات فقط وthenCompose للنجاح فقط",
      "thenApply تحوّل النتيجة إلى قيمة، بينما thenCompose تسطّح نتيجة هي نفسها CompletableFuture فتتجنب مستقبلاً داخل مستقبل",
      "لا فرق وظيفي بينهما"
    ],
    "answer": 2,
    "explanation": "thenCompose نظير flatMap للعمليات غير المتزامنة المتسلسلة، كطلب يعتمد على نتيجة طلب سابق."
  },
  {
    "id": "java-18-027",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "ما مبدأ Work Stealing في ForkJoinPool؟",
    "options": [
      "كل خيط ينفّذ المهمة نفسها احتياطياً",
      "المهام تُسرق من عمليات أخرى في نظام التشغيل",
      "خيط واحد ينفّذ كل شيء والبقية تراقب",
      "الخيط الخامل يسرق مهام من قوائم الخيوط المشغولة، فيتوازن الحمل عند تقسيم العمل إلى مهام فرعية صغيرة"
    ],
    "answer": 3,
    "explanation": "يناسب خوارزميات Divide and Conquer حيث تتفرع المهام بشكل غير متساوٍ، فيُستغل التوازي بكفاءة."
  },
  {
    "id": "java-18-028",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "كيف يختلف ReentrantReadWriteLock عن قفل عادي؟",
    "options": [
      "يسمح لعدة قارئين بالدخول معاً ما لم يمسك كاتبٌ قفلَ الكتابة، بينما الكاتب يستبعد الجميع",
      "يسمح لعدة كاتبين معاً ويمنع القارئين",
      "يلغي الحاجة إلى تحرير القفل",
      "يعمل فقط مع الملفات لا مع الذاكرة"
    ],
    "answer": 0,
    "explanation": "يفيد عندما تطغى القراءات على الكتابات، مع الانتباه لخطر تجويع الكاتب (Writer Starvation) في بعض السياسات."
  },
  {
    "id": "java-18-029",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "ما مشكلة ABA مع عمليات CAS، وما أداة مواجهتها؟",
    "options": [
      "أن CAS لا تعمل مع الأعداد السالبة؛ والحل Math.abs",
      "قد تعود القيمة إلى ما كانت عليه بعد تغييرين فتظن CAS أن شيئاً لم يتغير؛ وتواجهها AtomicStampedReference بختم إصدار متغير",
      "أن الخيوط تتجمد عند أول مقارنة؛ والحل sleep",
      "لا توجد مشكلة؛ CAS تكشف كل تغيير حتماً"
    ],
    "answer": 1,
    "explanation": "المشكلة مهمة في هياكل بلا أقفال تعيد استخدام العقد، والختم المتزايد يميّز كل نسخة من القيمة."
  },
  {
    "id": "java-18-030",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود التالي، ولماذا لا يجمّد الخيط نفسه؟",
    "code": "Object lock = new Object();\nsynchronized (lock) {\n    synchronized (lock) {\n        System.out.println(\"ok\");\n    }\n}",
    "options": [
      "يجمّد الخيط نفسه ولا يُطبع شيء",
      "يُرمى IllegalMonitorStateException",
      "يُطبع ok؛ لأن قفل synchronized قابل لإعادة الدخول من الخيط المالك نفسه",
      "يُطبع ok مرتين لأن الكتلة الداخلية تُنفذ مرتين"
    ],
    "answer": 2,
    "explanation": "يحتفظ القفل بعدّاد احتجاز للخيط المالك، ولا يتحرر إلا بعد خروج الخيط من كل المستويات المتداخلة."
  },
  {
    "id": "java-18-031",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "عند التقاط InterruptedException داخل كود لا يستطيع إنهاء العمل فوراً، ما الممارسة الصحيحة؟",
    "options": [
      "تجاهل الاستثناء بصمت دائماً",
      "استدعاء System.exit فوراً",
      "إعادة النوم مدة أطول تعويضاً",
      "إعادة ضبط علم المقاطعة بـ Thread.currentThread().interrupt() حتى يعلم المستدعي الأعلى بطلب الإيقاف"
    ],
    "answer": 3,
    "explanation": "رمي InterruptedException يمسح علم المقاطعة؛ وابتلاعه دون إعادة ضبط يخفي طلب الإيقاف عن بقية السلسلة."
  },
  {
    "id": "java-18-032",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "ما الفرق بين exceptionally وhandle في CompletableFuture؟",
    "options": [
      "exceptionally تعمل عند الفشل فقط وتعيد قيمة بديلة، بينما handle تعمل في حالتي النجاح والفشل وتستلم النتيجة والاستثناء معاً",
      "handle للنجاح فقط وexceptionally للحالتين",
      "exceptionally تلغي المستقبل وhandle تنفّذه",
      "لا فرق بينهما إلا في نوع الإرجاع الاسمي"
    ],
    "answer": 0,
    "explanation": "اختيار الأداة بحسب الحاجة: استرداد عند الخطأ فقط، أو منطق ختامي موحد للحالتين."
  },
  {
    "id": "java-18-033",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "ما الفرق بين حالتي الخيط BLOCKED وWAITING؟",
    "options": [
      "BLOCKED انتهى تنفيذه وWAITING لم يبدأ بعد",
      "BLOCKED ينتظر قفل مراقب يمسكه غيره، بينما WAITING ينتظر إشعاراً أو اكتمال خيط آخر دون مهلة محددة",
      "WAITING تعني أنه يعمل على المعالج الآن",
      "لا فرق؛ هما اسمان لحالة واحدة"
    ],
    "answer": 1,
    "explanation": "التمييز يساعد في تشخيص Thread Dump: ازدحام أقفال مقابل انتظار تنسيق مقصود."
  },
  {
    "id": "java-18-034",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "ما ضمان النشر الآمن (Safe Publication) المرتبط بالحقول final؟",
    "options": [
      "أن الحقول final تتحدث تلقائياً عند تغير مصدرها",
      "أن الكائن يصبح غير قابل لأي تعديل داخلي مهما احتوى",
      "إذا لم يهرب مرجع الكائن أثناء البنّاء، ترى الخيوط الأخرى قيم الحقول final مهيأة بشكل صحيح عند رؤية المرجع",
      "أن الحقل final يُخزَّن خارج الكومة دائماً"
    ],
    "answer": 2,
    "explanation": "هذا ضمان من نموذج ذاكرة Java يجعل الكائنات الثابتة (Immutable) آمنة للمشاركة دون مزامنة إضافية."
  },
  {
    "id": "java-18-035",
    "topic": "Multithreading and concurrency basics",
    "difficulty": "hard",
    "question": "ما الفرق بين Livelock وDeadlock؟",
    "options": [
      "Livelock تعني نجاح كل الخيوط بسرعة",
      "Deadlock تحدث في خيط واحد فقط دائماً",
      "لا فرق عملي بينهما في التشخيص",
      "في Livelock الخيوط نشطة وتستجيب لبعضها لكنها لا تتقدم فعلياً، بينما في Deadlock هي متوقفة تنتظر أقفالاً في دائرة"
    ],
    "answer": 3,
    "explanation": "مثال Livelock: خيطان يتنازل كل منهما للآخر مراراً؛ وعلاجه كسر التماثل بعشوائية أو أولويات."
  },
  {
    "id": "java-19-001",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "easy",
    "question": "أين تُخزَّن الكائنات المنشأة بـ new عادة، وأين تُخزَّن المتغيرات المحلية؟",
    "options": [
      "الكائنات في الكومة (Heap)، والمتغيرات المحلية ومراجعها في إطار الاستدعاء على المكدس (Stack)",
      "الكائنات على المكدس والمتغيرات المحلية في الكومة",
      "كلاهما في سجلات المعالج فقط",
      "الكائنات على القرص والمتغيرات في الكومة"
    ],
    "answer": 0,
    "explanation": "المرجع المحلي يشير إلى كائن في الكومة؛ وعند انتهاء الدالة يزول الإطار، لكن الكائن يبقى ما دام قابلاً للوصول."
  },
  {
    "id": "java-19-002",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "easy",
    "question": "متى يصبح الكائن مؤهلاً لجمع القمامة (Garbage Collection)؟",
    "options": [
      "فور انتهاء الدالة التي أنشأته حتماً",
      "عندما لا يعود قابلاً للوصول من أي مرجع حي (Unreachable)، لا بالضرورة فور زوال آخر مرجع لحظياً",
      "عند استدعاء System.gc() فقط ولا قبل ذلك أبداً",
      "عندما يتجاوز عمره ثانية واحدة"
    ],
    "answer": 1,
    "explanation": "الأهلية شيء وتوقيت الجمع الفعلي شيء آخر تحدده JVM؛ ولا يمكن الاعتماد على توقيت محدد للجمع."
  },
  {
    "id": "java-19-003",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "easy",
    "question": "ما سلوك equals الافتراضي الموروث من Object؟",
    "options": [
      "يقارن كل الحقول تلقائياً",
      "يقارن أسماء الفئات فقط",
      "يقارن الهوية: يعيد true فقط إن كان المرجعان يشيران إلى الكائن نفسه، كعمل == تماماً",
      "يعيد true دائماً لأي كائنين من الفئة نفسها"
    ],
    "answer": 2,
    "explanation": "لهذا تُعاد كتابة equals في الفئات ذات القيمة (Value Classes) كـ String لمقارنة المحتوى لا الهوية."
  },
  {
    "id": "java-19-004",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "easy",
    "question": "ما قاعدة العقد بين equals وhashCode؟",
    "options": [
      "إذا تساوى hashCode وجب تساوي equals",
      "يجب أن يختلف hashCode لكل كائنين مختلفين حتماً",
      "لا علاقة بينهما إطلاقاً",
      "إذا تساوى كائنان بـ equals وجب أن يتساوى hashCode لهما، أما تساوي hashCode فلا يعني التساوي"
    ],
    "answer": 3,
    "explanation": "الهياكل المعتمدة على التجزئة كـ HashMap تستخدم hashCode لتحديد الموضع ثم equals للمقارنة الدقيقة."
  },
  {
    "id": "java-19-005",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "easy",
    "question": "ماذا يعيد toString الافتراضي من Object تقريباً؟",
    "options": [
      "اسم الفئة متبوعاً بـ @ وتمثيل سداسي عشري لرمز التجزئة، لا وصفاً مفيداً لحقول الكائن",
      "قيم كل الحقول مرتبة أبجدياً",
      "اسم الفئة فقط دون أي إضافة",
      "سلسلة فارغة دائماً"
    ],
    "answer": 0,
    "explanation": "إعادة كتابة toString بوصف مقروء تيسّر التصحيح والسجلات، مع تجنب كشف بيانات حساسة فيها."
  },
  {
    "id": "java-19-006",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود التالي؟",
    "code": "String a = new String(\"Java\");\nString b = new String(\"Java\");\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));",
    "options": [
      "true ثم true في سطرين",
      "false ثم true في سطرين",
      "false ثم false في سطرين",
      "يحدث خطأ تجميع لأن == لا تعمل مع String"
    ],
    "answer": 1,
    "explanation": "== تختبر الهوية فالكائنان مختلفان، بينما equals في String تقارن تسلسل الأحرف فتتساوى السلسلتان في المحتوى."
  },
  {
    "id": "java-19-007",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "easy",
    "question": "ماذا تعني ثباتية (Immutability) String؟",
    "options": [
      "لا يمكن إنشاء أكثر من String واحد في البرنامج",
      "تُخزَّن كل السلاسل على القرص",
      "لا يمكن تغيير محتوى كائن String بعد إنشائه؛ وعمليات كالدمج تنتج كائناً جديداً",
      "لا يمكن مقارنة السلاسل بـ equals"
    ],
    "answer": 2,
    "explanation": "الثباتية تجعل String آمنة للمشاركة بين الخيوط وصالحة كمفتاح في HashMap دون قلق من تغير تجزئتها."
  },
  {
    "id": "java-19-008",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "easy",
    "question": "ماذا يمثل المرجع null؟",
    "options": [
      "كائناً فارغاً من فئة Object",
      "العدد صفر في صورة مرجع",
      "سلسلة فارغة \"\" دائماً",
      "مرجعاً لا يشير إلى أي كائن، واستدعاء دالة عبره يرمي NullPointerException"
    ],
    "answer": 3,
    "explanation": "null غياب الكائن لا كائن خاص؛ والتعامل الوقائي معه أو تجنبه بـ Optional يقلل الأخطاء."
  },
  {
    "id": "java-19-009",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "easy",
    "question": "ماذا تولّد Java تلقائياً لفئة record؟",
    "options": [
      "بنّاءً ودوال وصول للمكونات وequals وhashCode وtoString مبنية على كل المكونات",
      "دوال Setter لكل مكوّن",
      "بنّاءً افتراضياً بلا وسائط دائماً",
      "جدولاً في قاعدة بيانات"
    ],
    "answer": 0,
    "explanation": "record مصممة لحمل بيانات ثابتة؛ مكوناتها final ضمناً ولا توجد Setters مولّدة."
  },
  {
    "id": "java-19-010",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "easy",
    "question": "إذا كان مرجع final يشير إلى قائمة، فما الذي يمنعه final بالضبط؟",
    "options": [
      "يمنع أي تعديل على محتوى القائمة",
      "يمنع إعادة إسناد المرجع إلى قائمة أخرى، لكنه لا يمنع تعديل محتوى القائمة نفسها",
      "يجعل القائمة غير قابلة للقراءة",
      "يمنع تمرير القائمة إلى الدوال"
    ],
    "answer": 1,
    "explanation": "ثبات المرجع غير ثبات الكائن؛ ولقائمة غير قابلة للتعديل تُستخدم List.copyOf أو List.of."
  },
  {
    "id": "java-19-011",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "easy",
    "question": "ما الفرق بين انتهاء نطاق متغير محلي (Scope) وبقاء الكائن الذي كان يشير إليه؟",
    "options": [
      "يُحذف الكائن حتماً لحظة انتهاء النطاق",
      "يبقى المتغير نفسه متاحاً بعد النطاق",
      "قد يبقى الكائن حياً بعد انتهاء النطاق إن وُجد مرجع آخر إليه، ولا يُجمع إلا عند انقطاع الوصول إليه",
      "يتحول الكائن إلى static تلقائياً"
    ],
    "answer": 2,
    "explanation": "عمر الكائن تحدده قابلية الوصول لا نطاق متغير بعينه؛ فإرجاع المرجع من الدالة يبقي الكائن حياً."
  },
  {
    "id": "java-19-012",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "medium",
    "question": "ما المشكلة العملية عند إعادة كتابة equals دون hashCode؟",
    "options": [
      "يفشل تجميع البرنامج حتماً",
      "تصبح equals بطيئة جداً دائماً",
      "لا مشكلة؛ الهياكل لا تستخدم hashCode",
      "قد يقع كائنان متساويان في موضعي تجزئة مختلفين، فلا يجدهما HashSet أو HashMap رغم تساويهما"
    ],
    "answer": 3,
    "explanation": "خرق العقد يكسر الهياكل المعتمدة على التجزئة بصمت؛ لذلك يُعاد كتابتهما معاً دائماً."
  },
  {
    "id": "java-19-013",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "medium",
    "question": "لماذا يُعد استخدام كائن قابل للتعديل مفتاحاً في HashMap ثم تعديل حقوله المؤثرة في hashCode خطيراً؟",
    "options": [
      "لأن تجزئته تتغير بعد إدخاله، فيبحث عنه HashMap في موضع مختلف ولا يجده رغم وجوده",
      "لأن HashMap يحذف المفاتيح المعدّلة فوراً",
      "لأن التعديل يحوّل المفتاح إلى null",
      "لا خطر؛ HashMap يعيد فهرسة المفاتيح تلقائياً عند كل بحث"
    ],
    "answer": 0,
    "explanation": "المفاتيح المثالية ثابتة (Immutable) كـ String وrecord؛ وثبات التجزئة شرط لسلامة البحث."
  },
  {
    "id": "java-19-014",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "medium",
    "question": "أي خاصية ليست من خصائص عقد equals المطلوبة؟",
    "options": [
      "الانعكاسية: x.equals(x) تعيد true",
      "أن يعيد true لكل كائنين من الفئة نفسها مهما اختلفت قيمهما",
      "التماثل: تساوي x مع y يعني تساوي y مع x",
      "التعدي: تساوي x مع y وy مع z يعني تساوي x مع z"
    ],
    "answer": 1,
    "explanation": "العقد يطلب الانعكاسية والتماثل والتعدي والاتساق ومعالجة null، لا المساواة العمياء داخل الفئة."
  },
  {
    "id": "java-19-015",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "medium",
    "question": "ما مجمع السلاسل (String Pool) وما أثر intern()؟",
    "options": [
      "قاعدة بيانات خارجية للسلاسل",
      "طريقة لتشفير السلاسل في الذاكرة",
      "منطقة تحفظ نسخة موحدة من السلاسل الحرفية، وintern() تعيد النسخة الموحدة المساوية في المحتوى إن وجدت",
      "مجموعة خيوط لمعالجة النصوص"
    ],
    "answer": 2,
    "explanation": "السلاسل الحرفية موحدة تلقائياً، لكن الاعتماد على == بدل equals يظل خطأ لأن السلاسل المنشأة ديناميكياً قد لا تكون موحدة."
  },
  {
    "id": "java-19-016",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "medium",
    "question": "ما سلوك WeakReference تجاه جامع القمامة؟",
    "options": [
      "يمنع جمع الكائن نهائياً",
      "يحذف الكائن فور إنشاء المرجع الضعيف",
      "ينقل الكائن إلى القرص عند ضغط الذاكرة",
      "لا يمنع جمع الكائن؛ فإذا لم يبق إلا مراجع ضعيفة إليه جُمع وأصبح get() يعيد null"
    ],
    "answer": 3,
    "explanation": "يفيد في ذواكر مؤقتة (Caches) لا تريد إبقاء الكائنات حية، كـ WeakHashMap لمفاتيح تختفي باختفاء مراجعها القوية."
  },
  {
    "id": "java-19-017",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "medium",
    "question": "كيف تختلف SoftReference عن WeakReference عملياً؟",
    "options": [
      "الكائن ذو المرجع اللين يبقى غالباً حتى يشتد ضغط الذاكرة، بينما الضعيف يُجمع عند أول جمع بعد انقطاع المراجع القوية",
      "اللين يمنع الجمع نهائياً والضعيف يسمح به",
      "لا فرق بينهما في أي JVM",
      "الضعيف أقوى احتفاظاً من اللين"
    ],
    "answer": 0,
    "explanation": "المراجع اللينة مناسبة لذاكرة مؤقتة حساسة للذاكرة، لكن توقيت تحريرها غير مضمون بدقة."
  },
  {
    "id": "java-19-018",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "medium",
    "question": "كيف يحدث تسرب ذاكرة (Memory Leak) في Java رغم وجود جامع قمامة؟",
    "options": [
      "لأن جامع القمامة يحذف الكائنات الحية عشوائياً",
      "بقاء مراجع حية لكائنات لم تعد لازمة، كقائمة static تنمو بلا حذف، فيظل الكائن قابلاً للوصول ولا يُجمع",
      "لأن كل كائن يبقى في الذاكرة للأبد حتماً",
      "بسبب استخدام final على الحقول"
    ],
    "answer": 1,
    "explanation": "الجامع يحرر غير القابل للوصول فقط؛ والاحتفاظ غير المقصود بالمراجع هو التسرب النموذجي في Java."
  },
  {
    "id": "java-19-019",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "medium",
    "question": "لماذا يُتجنب الاعتماد على finalize() لتنظيف الموارد؟",
    "options": [
      "لأنه ينفذ فوراً عند زوال المرجع دائماً فيسبب بطئاً فقط",
      "لأنه يعمل على الملفات فقط",
      "لأنه مهجور (Deprecated) وتوقيت تنفيذه غير مضمون وقد لا يُنفذ أصلاً قبل إيقاف JVM",
      "لأنه يمنع جمع الكائن نهائياً في كل الحالات"
    ],
    "answer": 2,
    "explanation": "البديل الصحيح إغلاق صريح بـ try-with-resources، وعند الضرورة القصوى Cleaner بلا ضمانات توقيت أيضاً."
  },
  {
    "id": "java-19-020",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "medium",
    "question": "ما النسخ السطحي (Shallow Copy) عند clone() الافتراضي؟",
    "options": [
      "تُنسخ كل الكائنات الداخلية بعمق تلقائياً",
      "تُنسخ أسماء الحقول فقط دون قيمها",
      "يُنشأ مرجع جديد للكائن نفسه دون نسخ",
      "تُنسخ الحقول كما هي، فتظل الحقول المرجعية مشيرة إلى الكائنات الداخلية نفسها مشتركة بين الأصل والنسخة"
    ],
    "answer": 3,
    "explanation": "تعديل كائن داخلي مشترك يظهر في الطرفين؛ والنسخ العميق يحتاج تنفيذاً يدوياً واعياً."
  },
  {
    "id": "java-19-021",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "medium",
    "question": "ما الفرضية الجيلية (Generational Hypothesis) التي تبني عليها كثير من جامعات القمامة؟",
    "options": [
      "أن معظم الكائنات تموت صغيرة العمر، فيُركَّز الجمع المتكرر على منطقة الكائنات الحديثة (Young Generation)",
      "أن الكائنات القديمة تُحذف أولاً دائماً",
      "أن الذاكرة لا تحتاج جمعاً بعد امتلائها مرة",
      "أن كل الكائنات تعيش حتى نهاية البرنامج"
    ],
    "answer": 0,
    "explanation": "تقسيم الكومة أجيالاً يجعل الجمع الشائع رخيصاً، وتبقى التفاصيل الدقيقة خاصة بكل تنفيذ JVM وغير مضمونة برمجياً."
  },
  {
    "id": "java-19-022",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "hard",
    "question": "لماذا يصعب تحقيق عقد equals عند مقارنة فئة أب بفئة ابن تضيف حقلاً جديداً مؤثراً في المساواة؟",
    "options": [
      "لأن equals لا تعمل مع الوراثة نهائياً",
      "لأن استخدام instanceof قد يكسر التماثل أو التعدي، بينما getClass يمنع مساواة الابن بالأب أصلاً؛ فيلزم قرار تصميمي واعٍ",
      "لأن الحقول الجديدة تُحذف عند المقارنة تلقائياً",
      "لا صعوبة؛ أي تنفيذ يحقق العقد تلقائياً"
    ],
    "answer": 1,
    "explanation": "هذه معضلة معروفة: لا يمكن إضافة مكوّن مساواة في ابن مع الحفاظ على كل خصائص العقد ومساواة الأب معاً."
  },
  {
    "id": "java-19-023",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "hard",
    "question": "ماذا يحدث عند كثرة تصادمات hashCode (قيم متساوية لكائنات مختلفة)؟",
    "options": [
      "تُعتبر الكائنات متساوية تلقائياً وتضيع البيانات",
      "يرمي HashMap استثناء عند أول تصادم",
      "تبقى النتائج صحيحة لأن equals تحسم، لكن الأداء يتدهور لتكدس العناصر في مواضع قليلة",
      "يتحسن الأداء دائماً مع التصادمات"
    ],
    "answer": 2,
    "explanation": "hashCode جيد التوزيع شرط أداء لا شرط صحة؛ والتصادم الشديد قد يحول البحث السريع إلى بحث خطي تقريباً."
  },
  {
    "id": "java-19-024",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "hard",
    "question": "ما دور Cleaner وPhantomReference مقارنة بـ finalize؟",
    "options": [
      "إحياء الكائن وإعادته للاستخدام",
      "ضمان تنفيذ التنظيف فور زوال المرجع",
      "منع جمع الكائن ما دام المرجع موجوداً",
      "إشعار بأن الكائن أصبح غير قابل للوصول لتنفيذ تنظيف أخير، دون إحياء الكائن ودون ضمان توقيت"
    ],
    "answer": 3,
    "explanation": "هما أداة أخيرة لموارد خارج الكومة، ولا تغنيان عن الإغلاق الصريح الحتمي للموارد."
  },
  {
    "id": "java-19-025",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "hard",
    "question": "ما جذور جامع القمامة (GC Roots)؟",
    "options": [
      "نقاط بداية الوصول كالمتغيرات المحلية في الخيوط الحية والحقول static، وما لا يُوصل إليه منها يُعد قمامة",
      "مجلدات تخزين الكائنات على القرص",
      "أول كائن أُنشئ في البرنامج فقط",
      "فئات مكتبة Java القياسية فقط"
    ],
    "answer": 0,
    "explanation": "الوصول يُتتبع من الجذور عبر المراجع؛ فدائرة مراجع مغلقة بلا جذر تُجمع رغم إشارة عناصرها لبعضها."
  },
  {
    "id": "java-19-026",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "hard",
    "question": "ما الفرق بين StackOverflowError وOutOfMemoryError في سببهما النموذجي؟",
    "options": [
      "الأول من نفاد القرص والثاني من نفاد الشبكة",
      "الأول من عمق استدعاءات مفرط كتكرار ذاتي بلا نهاية، والثاني من استنفاد الكومة أو موارد ذاكرة أخرى",
      "كلاهما يعني الخطأ نفسه تماماً",
      "الأول يحدث عند إنشاء كائنات كثيرة والثاني عند عمق الاستدعاء"
    ],
    "answer": 1,
    "explanation": "التشخيص مختلف: إصلاح شرط توقف التكرار الذاتي للأول، وفحص الاحتفاظ بالذاكرة وحجم الكومة للثاني."
  },
  {
    "id": "java-19-027",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "hard",
    "question": "ما الذي تخزّنه منطقة Metaspace في JVM الحديثة؟",
    "options": [
      "قيم المتغيرات المحلية",
      "محتوى الملفات المفتوحة",
      "بيانات وصفية عن الفئات المحمّلة (Class Metadata) خارج كومة الكائنات العادية",
      "نتائج استعلامات قواعد البيانات"
    ],
    "answer": 2,
    "explanation": "تسرب محمّلات فئات (ClassLoaders) قد يستنفد Metaspace حتى مع كومة سليمة، وهو خطأ مختلف عن امتلاء الكومة."
  },
  {
    "id": "java-19-028",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "hard",
    "question": "متى تُستخدم IdentityHashMap بدل HashMap؟",
    "options": [
      "عندما تكون المفاتيح أعداداً كبيرة فقط",
      "عند الحاجة إلى ترتيب المفاتيح أبجدياً",
      "عندما تكون المفاتيح null حتماً",
      "عندما تكون الهوية المرجعية (==) هي معيار المفتاح قصداً، متجاهلة equals وhashCode المعاد كتابتهما"
    ],
    "answer": 3,
    "explanation": "تفيد في تتبع كائنات بعينها كخريطة زيارة في اجتياز رسم كائنات، حيث التساوي بالقيمة غير مرغوب."
  },
  {
    "id": "java-19-029",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "hard",
    "question": "هل يجعل record الكائن ثابتاً بعمق (Deeply Immutable) دائماً؟",
    "options": [
      "لا؛ مكوناته final لكن مكوّناً من نوع قابل للتعديل كقائمة يظل محتواه قابلاً للتغيير إن لم يُنسخ دفاعياً",
      "نعم؛ يجمّد كل الكائنات الداخلية تلقائياً",
      "لا؛ لأن مكونات record قابلة لإعادة الإسناد",
      "نعم بشرط أن يكون الاسم بحرف كبير"
    ],
    "answer": 0,
    "explanation": "الثبات العميق مسؤولية المصمم: نسخ المجموعات بـ List.copyOf في البنّاء المدمج (Compact Constructor) مثلاً."
  },
  {
    "id": "java-19-030",
    "topic": "Memory, GC, equals, hashCode and toString",
    "difficulty": "hard",
    "question": "لماذا قد تختلف مساواة Double.NaN و-0.0 بين == وDouble.equals؟",
    "options": [
      "لأن equals للأعداد الصحيحة فقط",
      "لأن == تعامل NaN غير مساوية لنفسها وتساوي 0.0 مع -0.0، بينما equals تعامل NaN مساوية لنفسها وتميّز إشارة الصفر",
      "لا اختلاف بينهما أبداً",
      "لأن NaN تُحوَّل إلى صفر عند التخزين"
    ],
    "answer": 1,
    "explanation": "هذا التمييز مقصود ليصلح Double مفتاحاً متسقاً في الهياكل، ويجب الانتباه له عند المقارنات العددية."
  },
  {
    "id": "java-20-001",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "ماذا يحدث عند تجميع الكود التالي؟",
    "code": "var count = 10;\ncount = \"ten\";\nSystem.out.println(count);",
    "options": [
      "يعمل ويطبع ten لأن var نوع ديناميكي",
      "يعمل ويحوّل ten إلى العدد 0",
      "خطأ تجميع؛ لأن نوع count استُنتج int من التهيئة فلا يقبل إسناد String لاحقاً",
      "يعمل لكن count تصبح null"
    ],
    "answer": 2,
    "explanation": "var اختصار كتابي يستنتج به المترجم النوع من التهيئة ويبقى ثابتاً؛ فهو لا يغيّر طبيعة Java ذات الأنواع الثابتة."
  },
  {
    "id": "java-20-002",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "ما ميزة Switch Expression بأسهم (->) مقارنة بـ switch التقليدية؟",
    "options": [
      "تعمل مع الأعداد العشرية فقط",
      "تلغي الحاجة إلى أي حالات افتراضية في كل المواقف",
      "تنفّذ كل الحالات معاً دائماً",
      "تعيد قيمة، ولا يحدث فيها سقوط (Fall-through) بين الحالات، فتقل أخطاء نسيان break"
    ],
    "answer": 3,
    "explanation": "الصيغة الحديثة أوضح وأكثر أماناً، ويتحقق المترجم من شمول الحالات في مواقف كثيرة."
  },
  {
    "id": "java-20-003",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "ما فائدة Text Blocks المحددة بثلاث علامات اقتباس؟",
    "options": [
      "كتابة نصوص متعددة الأسطر كـ JSON أو SQL بصورة مقروءة دون تسلسلات هروب كثيرة ودمج متكرر",
      "تشفير النص داخل الكود المصدري",
      "جعل النص قابلاً للتعديل وقت التشغيل من ملف خارجي",
      "تحويل النص إلى تعليق لا يُنفذ"
    ],
    "answer": 0,
    "explanation": "تُحسب المسافة البادئة المشتركة تلقائياً، فيبقى النص منسقاً في الكود وصحيحاً في القيمة."
  },
  {
    "id": "java-20-004",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "متى تكون record خياراً مناسباً؟",
    "options": [
      "عند الحاجة إلى وراثة متعددة من فئات",
      "عند تمثيل بيانات ثابتة بسيطة كإحداثيات أو نتيجة، دون سلوك معقد أو حالة قابلة للتعديل",
      "عند تمثيل كيان تتغير حالته باستمرار عبر Setters",
      "بديلاً عن قاعدة البيانات في التخزين الدائم"
    ],
    "answer": 1,
    "explanation": "record تولّد البنّاء ودوال الوصول والمساواة، وتختصر كوداً نمطياً كثيراً بأمان."
  },
  {
    "id": "java-20-005",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "ما فكرة Sealed Classes في Java؟",
    "options": [
      "منع إنشاء أي كائن من الفئة نهائياً",
      "تشفير كود الفئة المصدري",
      "تقييد الفئات المسموح لها بالوراثة من فئة أو تطبيق واجهة إلى قائمة معروفة عبر permits",
      "جعل كل دوال الفئة static"
    ],
    "answer": 2,
    "explanation": "معرفة كل الأنواع الفرعية مسبقاً تمكّن المترجم من التحقق من شمول switch دون حالة افتراضية."
  },
  {
    "id": "java-20-006",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "ما فائدة Pattern Matching مع instanceof؟",
    "options": [
      "إلغاء الحاجة إلى الفئات أصلاً",
      "تحويل أي كائن إلى String تلقائياً",
      "جعل المقارنة تتم وقت التشغيل على الخادم فقط",
      "اختبار النوع وتحويله إلى متغير مهيأ في خطوة واحدة، دون تحويل صريح (Cast) منفصل معرض للخطأ"
    ],
    "answer": 3,
    "explanation": "مثال: if (obj instanceof String s) فيصبح s متاحاً داخل الكتلة بنوعه الصحيح وبنطاق آمن."
  },
  {
    "id": "java-20-007",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "ماذا يحدث عند تنفيذ الكود التالي؟",
    "code": "var list = List.of(\"a\", \"b\");\nlist.add(\"c\");\nSystem.out.println(list);",
    "options": [
      "يُرمى UnsupportedOperationException لأن قائمة List.of غير قابلة للتعديل",
      "تُضاف c وتصبح القائمة [a, b, c]",
      "تُستبدل a بـ c",
      "يحدث خطأ تجميع لأن add غير موجودة في List"
    ],
    "answer": 0,
    "explanation": "المجموعات الثابتة من مصانع List.of وSet.of وMap.of آمنة للمشاركة وتمنع التعديل العرضي، ولا تقبل null أيضاً."
  },
  {
    "id": "java-20-008",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "لماذا يُفضَّل إرجاع Optional بدل null من دالة قد لا تجد نتيجة؟",
    "options": [
      "لأنه يسرّع البحث في كل الحالات",
      "لأنه يجعل احتمال غياب القيمة صريحاً في التوقيع ويدفع المستدعي لمعالجته بدل NullPointerException مفاجئ",
      "لأنه يخزّن النتيجة في قاعدة بيانات",
      "لأنه يلغي الحاجة إلى أي معالجة أخطاء أخرى"
    ],
    "answer": 1,
    "explanation": "Optional أداة لنتائج الدوال أساساً، لا بديل عام عن كل الحقول والوسائط."
  },
  {
    "id": "java-20-009",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "ما الممارسة الصحيحة لاستعلام SQL يتضمن قيمة يدخلها المستخدم؟",
    "options": [
      "دمج النص بعد حذف المسافات منه فقط",
      "تحويل القيمة إلى أحرف كبيرة قبل الدمج",
      "استخدام PreparedStatement مع معاملات (?) بدل دمج النص مباشرة، لمنع حقن SQL (SQL Injection)",
      "وضع القيمة بين علامتي اقتباس يدوياً دائماً يكفي"
    ],
    "answer": 2,
    "explanation": "المعاملات المربوطة تفصل البيانات عن بنية الاستعلام، فلا تستطيع القيمة تغيير منطق الاستعلام."
  },
  {
    "id": "java-20-010",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "كيف تُخزَّن كلمات المرور بأمان في قاعدة البيانات؟",
    "options": [
      "بنص صريح داخل جدول محمي بكلمة مرور",
      "بتجزئة SHA-256 وحدها دون ملح لأنها قوية",
      "بترميز Base64 لأنه يخفي النص",
      "بتجزئة بطيئة مملّحة مخصصة لكلمات المرور مثل bcrypt أو Argon2، لا بنص صريح ولا بتجزئة سريعة عامة"
    ],
    "answer": 3,
    "explanation": "Base64 ترميز قابل للعكس لا حماية، والتجزئات السريعة تتيح تخميناً جماعياً؛ البطء والملح الفريد أساسيان."
  },
  {
    "id": "java-20-011",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "ما مبدأ التحقق من المدخلات بقائمة سماح (Allowlist)؟",
    "options": [
      "قبول ما يطابق صيغة متوقعة محددة فقط ورفض ما عداه، بدل محاولة حظر أنماط خطيرة معروفة",
      "قبول كل المدخلات ثم تسجيلها في سجل",
      "حظر كلمات معينة وترك الباقي حراً",
      "الوثوق بمدخلات الواجهة الأمامية لأنها تحققت منها"
    ],
    "answer": 0,
    "explanation": "التحقق يجب أن يكون على الخادم أيضاً؛ وقائمة السماح أضيق وأكثر أماناً من قائمة الحظر القابلة للتجاوز."
  },
  {
    "id": "java-20-012",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "أين تُحفظ الأسرار مثل مفاتيح API في مشروع Java؟",
    "options": [
      "في تعليق داخل الكود لسهولة الوصول",
      "في متغيرات بيئة أو مدير أسرار خارج الكود، ولا تُكتب صراحة في المصدر ولا تُرفع إلى Git",
      "في اسم متغير مشفر داخل المستودع العام",
      "في ملف README ليجدها الفريق"
    ],
    "answer": 1,
    "explanation": "سرّ دخل تاريخ Git يبقى مكشوفاً حتى بعد حذفه من أحدث نسخة، فيجب تدويره (Rotation) عند التسرب."
  },
  {
    "id": "java-20-013",
    "topic": "Security, best practices and modern Java",
    "difficulty": "easy",
    "question": "ما مبدأ أقل امتياز (Least Privilege) في تصميم التطبيق؟",
    "options": [
      "منح الجميع صلاحيات مدير لتسهيل التطوير",
      "إخفاء أسماء الجداول عن المطورين",
      "منح كل مكوّن أو حساب الحد الأدنى من الصلاحيات اللازمة لعمله فقط",
      "تشغيل التطبيق دائماً بحساب الجذر لضمان عدم فشل العمليات"
    ],
    "answer": 2,
    "explanation": "تقليل الصلاحيات يحدّ أثر أي اختراق؛ فحساب قاعدة بيانات التطبيق لا يحتاج مثلاً صلاحية حذف الجداول."
  },
  {
    "id": "java-20-014",
    "topic": "Security, best practices and modern Java",
    "difficulty": "medium",
    "question": "ما ميزة Pattern Matching في switch على الأنواع؟",
    "options": [
      "التفرع بحسب اسم المتغير لا قيمته",
      "تنفيذ كل الحالات المطابقة معاً",
      "إلغاء الحاجة إلى default في كل switch بلا استثناء",
      "التفرع بحسب نوع القيمة مع ربطها بمتغير مهيأ داخل كل حالة، وبشمول يتحقق منه المترجم مع الأنواع المختومة"
    ],
    "answer": 3,
    "explanation": "تجمع اختبار النوع والتحويل والتفرع في بنية واحدة واضحة، وتقلل سلاسل if-else الطويلة."
  },
  {
    "id": "java-20-015",
    "topic": "Security, best practices and modern Java",
    "difficulty": "medium",
    "question": "ما طبيعة العمليات الوسيطة في Stream مثل filter وmap؟",
    "options": [
      "كسولة (Lazy): لا تُنفذ فعلياً حتى تأتي عملية نهائية مثل collect أو forEach تسحب العناصر",
      "تُنفذ فوراً وتخزّن قائمة جديدة عند كل خطوة حتماً",
      "تغيّر المجموعة الأصلية في مكانها",
      "تعمل على خيوط متوازية دائماً دون طلب"
    ],
    "answer": 0,
    "explanation": "الكسولية تتيح دمج الخطوات وتجنب عمل غير لازم، كالتوقف المبكر عند findFirst."
  },
  {
    "id": "java-20-016",
    "topic": "Security, best practices and modern Java",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود التالي، وكم مرة يُستدعى المورّد (Supplier)؟",
    "code": "String s = Optional.of(\"Java\")\n        .orElseGet(() -> \"fallback\");\nSystem.out.println(s);",
    "options": [
      "يُطبع Java ويُستدعى المورّد مرة واحدة رغم وجود القيمة",
      "يُطبع Java ولا يُستدعى المورّد أبداً لأن القيمة موجودة",
      "يُطبع fallback لأن orElseGet تتجاهل القيمة الموجودة",
      "يحدث خطأ تجميع لأن orElseGet لا تقبل Lambda"
    ],
    "answer": 1,
    "explanation": "orElseGet كسولة: تستدعي المورّد عند غياب القيمة فقط، بخلاف orElse التي تقيّم وسيطها دائماً حتى لو وُجدت قيمة."
  },
  {
    "id": "java-20-017",
    "topic": "Security, best practices and modern Java",
    "difficulty": "medium",
    "question": "ما النسخ الدفاعي (Defensive Copy) في بنّاء فئة ثابتة تستلم قائمة؟",
    "options": [
      "تشفير القائمة قبل تخزينها",
      "حذف العناصر المكررة من القائمة حتماً",
      "نسخ القائمة المستلمة (مثل List.copyOf) حتى لا يستطيع المستدعي تعديل حالة الكائن لاحقاً عبر مرجعه الأصلي",
      "تخزين مرجع القائمة نفسه توفيراً للذاكرة"
    ],
    "answer": 2,
    "explanation": "وبالمقابل تُعاد نسخة أو عرض غير قابل للتعديل عند الإخراج، فتبقى ثباتية الكائن مضمونة."
  },
  {
    "id": "java-20-018",
    "topic": "Security, best practices and modern Java",
    "difficulty": "medium",
    "question": "لماذا تُفضَّل enum على ثوابت int لتمثيل مجموعة قيم محدودة كحالات الطلب؟",
    "options": [
      "لأنها أسرع من int في كل العمليات الحسابية",
      "لأنها تُخزَّن كنص في قاعدة البيانات تلقائياً",
      "لأنها تلغي الحاجة إلى switch نهائياً",
      "لأنها آمنة نوعياً (Type-Safe) وتمنع تمرير قيم غير صالحة، ويمكنها حمل بيانات وسلوك لكل قيمة"
    ],
    "answer": 3,
    "explanation": "ثوابت int تقبل أي عدد خطأً، بينما enum تحصر القيم المشروعة ويتحقق المترجم من شمول switch عليها."
  },
  {
    "id": "java-20-019",
    "topic": "Security, best practices and modern Java",
    "difficulty": "medium",
    "question": "متى يكون نمط Builder مناسباً لبناء كائن؟",
    "options": [
      "عند كثرة الوسائط الاختيارية، لتجنب بنّاءات طويلة غامضة الترتيب وجعل الإنشاء مقروءاً بأسماء واضحة",
      "عندما يكون للكائن حقل واحد فقط",
      "لإخفاء الكائن عن جامع القمامة",
      "لتحويل الكائن إلى Singleton حتماً"
    ],
    "answer": 0,
    "explanation": "Builder يحسّن المقروئية ويسمح بالتحقق من التركيبات الصالحة عند build() قبل إنشاء الكائن."
  },
  {
    "id": "java-20-020",
    "topic": "Security, best practices and modern Java",
    "difficulty": "medium",
    "question": "ما فائدة حقن التبعيات (Dependency Injection) في قابلية الاختبار؟",
    "options": [
      "يلغي الحاجة إلى كتابة أي اختبارات",
      "استلام المكونات تبعياتها من الخارج يسمح باستبدالها ببدائل وهمية (Mocks) في الاختبارات دون تعديل الكود",
      "يجعل كل الفئات static",
      "يخفي التبعيات داخل الكود فلا تظهر أبداً"
    ],
    "answer": 1,
    "explanation": "فصل إنشاء التبعية عن استخدامها يقلل الاقتران ويسهّل تبديل التنفيذات كقاعدة بيانات حقيقية مقابل ذاكرية."
  },
  {
    "id": "java-20-021",
    "topic": "Security, best practices and modern Java",
    "difficulty": "medium",
    "question": "لماذا يُستخدم SecureRandom بدل Random لتوليد رموز إعادة تعيين كلمة المرور؟",
    "options": [
      "لأن SecureRandom أسرع دائماً",
      "لأن Random لا تعمل إلا مع الأعداد الصحيحة الصغيرة",
      "لأن SecureRandom غير قابل للتنبؤ عملياً، بينما Random قابلة للتنبؤ من مخرجاتها فتُخمَّن الرموز",
      "لأن SecureRandom يخزّن الرموز في قاعدة البيانات تلقائياً"
    ],
    "answer": 2,
    "explanation": "أي قيمة أمنية كالرموز والجلسات تحتاج عشوائية تشفيرية، مع طول كافٍ وانتهاء صلاحية."
  },
  {
    "id": "java-20-022",
    "topic": "Security, best practices and modern Java",
    "difficulty": "medium",
    "question": "كيف يُمنع هجوم اجتياز المسار (Path Traversal) عند فتح ملف باسم يرسله المستخدم؟",
    "options": [
      "بحذف كل النقاط من الاسم فقط واعتبار ذلك كافياً دائماً",
      "بفتح الملف بصلاحيات مدير ليتجاوز القيود",
      "بتغيير امتداد الملف إلى txt",
      "بتطبيع المسار النهائي والتحقق أنه يبدأ بمجلد الأساس المسموح، ورفض ما يخرج عنه مثل ../"
    ],
    "answer": 3,
    "explanation": "التحقق بعد التطبيع (Normalize) على المسار الكامل هو الحاسم، لأن الترميزات والحيل قد تتجاوز الحذف النصي البسيط."
  },
  {
    "id": "java-20-023",
    "topic": "Security, best practices and modern Java",
    "difficulty": "medium",
    "question": "ما خطر XXE عند تحليل XML من مصدر غير موثوق، وكيف يُواجه؟",
    "options": [
      "قد تعرّف الكيانات الخارجية ملفات محلية أو عناوين شبكية فيُسرَّب محتواها؛ ويُواجه بتعطيل DTD والكيانات الخارجية في المحلّل",
      "قد يصبح XML أبطأ فقط دون أي خطر أمني",
      "قد تتغير ألوان العرض في المتصفح",
      "يُواجه بتحويل XML إلى JSON يدوياً دائماً"
    ],
    "answer": 0,
    "explanation": "إعدادات المحلّل الآمنة افتراضياً في بعض المكتبات لا في كلها؛ فيجب تعطيل الميزات الخطيرة صراحة واختبارها."
  },
  {
    "id": "java-20-024",
    "topic": "Security, best practices and modern Java",
    "difficulty": "medium",
    "question": "لماذا يُعد فك تسلسل (Deserialization) بيانات Java من مصدر غير موثوق خطراً؟",
    "options": [
      "لأنه يبطئ بدء التشغيل فقط",
      "لأنه قد يبني كائنات بسلاسل استدعاءات خطيرة (Gadget Chains) تؤدي لتنفيذ كود، فيُفضَّل صيغ بيانات كـ JSON مع تحقق صارم",
      "لأنه يحوّل كل الأعداد إلى نصوص",
      "لأنه لا يعمل إلا على نظام تشغيل واحد"
    ],
    "answer": 1,
    "explanation": "التسلسل الأصلي في Java لا يتحقق من سلامة المصدر؛ والبدائل النصية مع مخطط محدد أضيق سطح هجوم."
  },
  {
    "id": "java-20-025",
    "topic": "Security, best practices and modern Java",
    "difficulty": "hard",
    "question": "كيف يجتمع Sealed مع Pattern Switch لتحقيق شمول بلا default؟",
    "options": [
      "لأن switch تنفّذ default مخفية تلقائياً",
      "لأن الأنواع المختومة لا تحتاج معالجة أصلاً",
      "لأن المترجم يعرف كل الأنواع الفرعية المسموحة من permits، فيتحقق أن الحالات تغطيها كلها وينبّه عند إضافة نوع جديد",
      "لأن المترجم يحذف الحالات الناقصة بصمت"
    ],
    "answer": 2,
    "explanation": "هذا يجعل إضافة نوع فرعي جديد تكسر التجميع في المواضع غير المحدّثة، وهو تنبيه مقصود ومفيد."
  },
  {
    "id": "java-20-026",
    "topic": "Security, best practices and modern Java",
    "difficulty": "hard",
    "question": "أين يُكتب التحقق من صحة مكونات record، كرفض عمر سالب؟",
    "options": [
      "في دالة الوصول عند كل قراءة حتماً",
      "لا يمكن التحقق من مكونات record أصلاً",
      "في ملف إعدادات خارجي فقط",
      "في البنّاء المدمج (Compact Constructor) الذي يتحقق أو يطبّع القيم قبل إسنادها للحقول"
    ],
    "answer": 3,
    "explanation": "البنّاء المدمج يضمن ألا يوجد كائن record بحالة غير صالحة، مع نسخ دفاعي للمكونات القابلة للتعديل."
  },
  {
    "id": "java-20-027",
    "topic": "Security, best practices and modern Java",
    "difficulty": "hard",
    "question": "ما أثر نظام الوحدات JPMS على التغليف (Encapsulation)؟",
    "options": [
      "الحزم غير المصدّرة عبر exports تبقى داخلية فلا تصلها وحدات أخرى، حتى لو كانت فئاتها public",
      "يجعل كل الفئات public تلقائياً",
      "يلغي الحاجة إلى الحزم (Packages)",
      "يحوّل التطبيق إلى ملف تنفيذي أصلي حتماً"
    ],
    "answer": 0,
    "explanation": "JPMS يضيف حدوداً صريحة بين الوحدات فوق معدّلات الوصول، ويقيّد الانعكاس العميق عبر opens."
  },
  {
    "id": "java-20-028",
    "topic": "Security, best practices and modern Java",
    "difficulty": "hard",
    "question": "لماذا تُقارن رموز التحقق السرية بمقارنة ثابتة الزمن مثل MessageDigest.isEqual؟",
    "options": [
      "لأنها أسرع من equals دائماً",
      "لمنع هجوم التوقيت الذي يستنتج الرمز حرفاً حرفاً من فروق زمن المقارنة عند أول اختلاف",
      "لأن equals لا تعمل مع المصفوفات أصلاً بأي صورة",
      "لتشفير الرمز قبل مقارنته"
    ],
    "answer": 1,
    "explanation": "المقارنة المبكرة الخروج تسرّب معلومة عبر الزمن؛ وثبات الزمن يغلق هذا القناة الجانبية."
  },
  {
    "id": "java-20-029",
    "topic": "Security, best practices and modern Java",
    "difficulty": "hard",
    "question": "ما التحققات الضرورية عند قبول JWT في الخادم؟",
    "options": [
      "فك ترميز Base64 وقراءة اسم المستخدم فقط",
      "التحقق من طول الرمز فقط",
      "التحقق من التوقيع بالمفتاح الصحيح وخوارزمية متوقعة، ومن انتهاء الصلاحية والمُصدِر والجمهور، لا مجرد فك ترميز الحمولة",
      "قبول الرمز إن بدأ بـ eyJ"
    ],
    "answer": 2,
    "explanation": "حمولة JWT مقروءة لأي حامل؛ الثقة تأتي من التوقيع والادعاءات (Claims) المتحقق منها خادمياً."
  },
  {
    "id": "java-20-030",
    "topic": "Security, best practices and modern Java",
    "difficulty": "hard",
    "question": "كيف يُواجه هجوم SSRF عند جلب الخادم عنوان URL يحدده المستخدم؟",
    "options": [
      "بجلب العنوان بسرعة قبل أن يتغير",
      "بإخفاء عنوان الخادم عن المستخدم فقط",
      "باستخدام HTTP بدل HTTPS دائماً",
      "بقائمة سماح للمضيفين والمنافذ، وحظر العناوين الداخلية والخاصة، مع الحذر من إعادة التوجيه وإعادة حل DNS"
    ],
    "answer": 3,
    "explanation": "SSRF يجعل الخادم وكيلاً لمهاجمة شبكته الداخلية؛ والتحقق السطحي من النص لا يكفي أمام التوجيهات وتغير DNS."
  },
  {
    "id": "java-20-031",
    "topic": "Security, best practices and modern Java",
    "difficulty": "hard",
    "question": "ما جوهر ثغرة IDOR وكيف تُسد؟",
    "options": [
      "الوصول إلى مورد بمعرّفه دون التحقق أن الطالب مالكه أو مخوّل له؛ وتُسد بفحص التفويض على الخادم لكل طلب",
      "بطء قاعدة البيانات عند كثرة المعرّفات",
      "تخمين كلمات المرور بالقوة الغاشمة فقط",
      "تُسد بجعل المعرّفات أطول فقط دون أي فحص صلاحية"
    ],
    "answer": 0,
    "explanation": "إخفاء المعرّف أو تعقيده ليس تفويضاً؛ فحص الملكية والصلاحية لكل مورد هو الحل."
  },
  {
    "id": "java-20-032",
    "topic": "Security, best practices and modern Java",
    "difficulty": "hard",
    "question": "ما خطر إعادة استخدام nonce نفسه مع المفتاح نفسه في AES-GCM؟",
    "options": [
      "يصبح التشفير أبطأ قليلاً فقط",
      "يفقد التشفير ضماناته: قد يُستنتج نص صريح من مقارنة نصين مشفرين ويُزوَّر وسم المصادقة",
      "يتغير طول المفتاح تلقائياً",
      "لا خطر ما دام المفتاح طويلاً"
    ],
    "answer": 1,
    "explanation": "تفرد nonce لكل رسالة بالمفتاح نفسه شرط أساسي في GCM، ويُفضَّل توليده عشوائياً بطول مناسب أو عدّاداً مضمون التفرد."
  },
  {
    "id": "java-20-033",
    "topic": "Security, best practices and modern Java",
    "difficulty": "hard",
    "question": "ما ممارسة إدارة ثغرات التبعيات في مشروع Java؟",
    "options": [
      "استخدام أحدث إصدار تجريبي فور صدوره دون اختبار دائماً",
      "نسخ كود المكتبات داخل المشروع لإخفائها عن الفحص",
      "تثبيت إصدارات معروفة وفحصها آلياً ضد قواعد الثغرات وتحديثها بانتظام مع اختبار، بدل ترك مكتبات قديمة منسية",
      "تجاهل التبعيات غير المباشرة لأنها لا تصل للتشغيل"
    ],
    "answer": 2,
    "explanation": "التبعيات غير المباشرة جزء من سطح الهجوم؛ والفحص الآلي في CI مع تحديث مدروس يقلل زمن التعرض."
  },
  {
    "id": "java-20-034",
    "topic": "Security, best practices and modern Java",
    "difficulty": "hard",
    "question": "كيف تُوازن حماية تسجيل الدخول من التخمين الغاشم دون تمكين حجب الضحية؟",
    "options": [
      "بقفل الحساب نهائياً بعد محاولة خاطئة واحدة",
      "بإظهار هل الخطأ في الاسم أم كلمة المرور لتسهيل التجربة",
      "بحذف الحساب بعد ثلاث محاولات",
      "بتحديد معدل المحاولات وتأخير تصاعدي ومراقبة، بحذر من قفل حساب دائم يستغله مهاجم لحجب صاحبه"
    ],
    "answer": 3,
    "explanation": "الحماية الفعالة تجمع تحديد المعدل لكل حساب وعنوان، ورسائل خطأ عامة، وتنبيهاً عند النشاط الشاذ."
  },
  {
    "id": "java-20-035",
    "topic": "Security, best practices and modern Java",
    "difficulty": "hard",
    "question": "لماذا قد يرمي setAccessible(true) عبر الانعكاس InaccessibleObjectException في Java الحديثة؟",
    "options": [
      "لأن نظام الوحدات يمنع الوصول العميق إلى حزم داخلية غير مفتوحة بـ opens، حمايةً لتغليف JDK والمكتبات",
      "لأن الانعكاس أُلغي نهائياً من Java",
      "لأن الدالة تعمل في الخيط الرئيسي فقط",
      "لأن الحقل يجب أن يكون static حتماً"
    ],
    "answer": 0,
    "explanation": "هذا قيد مقصود منذ JPMS؛ والحل استخدام واجهات عامة مدعومة لا اختراق داخليات غير مستقرة."
  }
];
