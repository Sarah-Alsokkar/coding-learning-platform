// بنك أسئلة C# — بيانات فقط، منفصلة عن واجهة الاختبار.
// كل سؤال بهدف تعليمي فريد، والإجابة الصحيحة فهرسها في answer قبل أي خلط في الواجهة.

export type CSharpDifficulty = "easy" | "medium" | "hard";

export type CSharpQuestion = {
  id: string;
  topic: string;
  difficulty: CSharpDifficulty;
  question: string;
  code?: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
};

export const csharpQuestions: CSharpQuestion[] = [
  {
    "id": "csharp-01-001",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "إلى ماذا يترجم مترجم C# الكود عادة قبل التنفيذ؟",
    "options": [
      "IL داخل Assembly",
      "كود آلة نهائي دائماً",
      "HTML",
      "SQL"
    ],
    "answer": 0,
    "explanation": "يحوّل المترجم كود C# إلى Intermediate Language مع Metadata داخل Assembly."
  },
  {
    "id": "csharp-01-002",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ما الدور الأساسي لـ CLR في .NET؟",
    "options": [
      "تصميم واجهات المستخدم",
      "تنفيذ الكود المدروس وإدارة الذاكرة والأنواع",
      "إدارة قواعد البيانات فقط",
      "ترجمة CSS"
    ],
    "answer": 1,
    "explanation": "الـ Common Language Runtime ينفذ IL ويدير الذاكرة والأمان والأنواع."
  },
  {
    "id": "csharp-01-003",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ما الفرق بين .NET SDK و .NET Runtime؟",
    "options": [
      "Runtime يحتوي أدوات التطوير كاملة",
      "لا فرق بينهما",
      "SDK للبناء والتطوير وRuntime للتشغيل",
      "SDK لتشغيل المتصفح فقط"
    ],
    "answer": 2,
    "explanation": "يحتاج التطوير إلى SDK، بينما يكفي Runtime لتشغيل تطبيق Framework-dependent."
  },
  {
    "id": "csharp-01-004",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ماذا يفعل الأمر dotnet build أساساً؟",
    "options": [
      "يشغّل التطبيق تفاعلياً",
      "ينشر التطبيق على خادم",
      "يحذف ملفات المشروع",
      "يبني المشروع وينتج المخرجات دون تشغيله"
    ],
    "answer": 3,
    "explanation": "يبني dotnet build المشروع ويتحقق من التجميع دون بدء التنفيذ."
  },
  {
    "id": "csharp-01-005",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ما نقطة دخول تطبيق Console تقليدي في C#؟",
    "code": "static void Main() { Console.WriteLine(\"Start\"); }",
    "options": [
      "طريقة Main أو Top-level statements",
      "طريقة Start فقط",
      "ملف HTML",
      "منشئ أي Class"
    ],
    "answer": 0,
    "explanation": "يبدأ التنفيذ من Main أو من Top-level statements التي تولّد نقطة دخول."
  },
  {
    "id": "csharp-01-006",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ما فائدة Namespace؟",
    "code": "namespace School.App;\nclass Student { }",
    "options": [
      "تسريع المعالج مباشرة",
      "تنظيم الأنواع وتقليل تعارض الأسماء",
      "تخزين البيانات في قاعدة بيانات",
      "إخفاء كود المصدر"
    ],
    "answer": 1,
    "explanation": "يجمع Namespace الأنواع منطقياً ويقلل تعارض أسمائها."
  },
  {
    "id": "csharp-01-007",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ماذا تفعل توجيهات using في أعلى الملف؟",
    "code": "using System;\nConsole.WriteLine(\"Hello\");",
    "options": [
      "تنشئ قاعدة بيانات",
      "تستورد ملفات صور",
      "تتيح استخدام أنواع Namespace دون كتابة اسمه الكامل",
      "توقف Garbage Collector"
    ],
    "answer": 2,
    "explanation": "تختصر using أسماء الأنواع المنتمية إلى Namespace محدد."
  },
  {
    "id": "csharp-01-008",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ما الفرق بين Console.WriteLine وConsole.Write؟",
    "code": "Console.Write(\"A\");\nConsole.WriteLine(\"B\");",
    "options": [
      "الثاني يضيف سطرين دائماً",
      "الأول للقراءة فقط",
      "لا فرق",
      "الأول يضيف سطراً جديداً بعد الإخراج"
    ],
    "answer": 3,
    "explanation": "يكتب WriteLine النص ثم ينتقل إلى سطر جديد."
  },
  {
    "id": "csharp-01-009",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "بمَ تنتهي معظم عبارات C# التنفيذية؟",
    "options": [
      "بفاصلة منقوطة ;",
      "بنقطة .",
      "بفاصلة ,",
      "بقوس } دائماً"
    ],
    "answer": 0,
    "explanation": "تنتهي العبارة التنفيذية عادة بفاصلة منقوطة."
  },
  {
    "id": "csharp-01-010",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "أي صيغة تمثل تعليقاً لسطر واحد في C#؟",
    "options": [
      "# تعليق",
      "// تعليق",
      "<!-- تعليق -->",
      "** تعليق"
    ],
    "answer": 1,
    "explanation": "يبدأ تعليق السطر الواحد بـ // ويتجاهله المترجم."
  },
  {
    "id": "csharp-01-011",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ما وظيفة ملف المشروع ذي الامتداد .csproj؟",
    "options": [
      "تخزين بيانات المستخدم",
      "احتواء كود HTML فقط",
      "وصف إعدادات المشروع ومراجعه وهدفه",
      "تشغيل نظام التشغيل"
    ],
    "answer": 2,
    "explanation": "يعرّف .csproj إطار العمل والمخرجات والحزم والمراجع."
  },
  {
    "id": "csharp-01-012",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ما NuGet في منظومة .NET؟",
    "options": [
      "محرر صور",
      "نوع بيانات",
      "خادم ويب",
      "مدير حزم للمكتبات الخارجية"
    ],
    "answer": 3,
    "explanation": "يستخدم NuGet لتنزيل الحزم وإدارة إصداراتها وتبعياتها."
  },
  {
    "id": "csharp-01-013",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ما Assembly في .NET؟",
    "options": [
      "وحدة نشر وتجميع تحتوي IL وMetadata",
      "متغير داخل طريقة",
      "جدول قاعدة بيانات",
      "ملف إعدادات فقط"
    ],
    "answer": 0,
    "explanation": "الـ Assembly وحدة منطقية للتجميع والنشر والتحميل."
  },
  {
    "id": "csharp-01-014",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "متى يحوّل JIT كود IL إلى كود آلة؟",
    "options": [
      "عند كتابة الكود فقط",
      "أثناء التشغيل عند الحاجة عادة",
      "قبل إنشاء المشروع",
      "لا يحوّله أبداً"
    ],
    "answer": 1,
    "explanation": "يترجم Just-In-Time Compiler أجزاء IL عند تنفيذها عادة."
  },
  {
    "id": "csharp-01-015",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ما مهمة Garbage Collector؟",
    "options": [
      "حذف ملفات المشروع",
      "ترجمة C# إلى SQL",
      "استرداد ذاكرة الكائنات غير القابلة للوصول",
      "إغلاق الاتصالات حتماً"
    ],
    "answer": 2,
    "explanation": "يدير GC ذاكرة الكائنات المدروسة غير المستخدمة."
  },
  {
    "id": "csharp-01-016",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ما نوع القيمة التي يعيدها Console.ReadLine عند إدخال نص؟",
    "code": "string? line = Console.ReadLine();",
    "options": [
      "int",
      "char دائماً",
      "bool",
      "string"
    ],
    "answer": 3,
    "explanation": "يعيد ReadLine سطر الإدخال كنص، أو null عند نهاية الإدخال."
  },
  {
    "id": "csharp-01-017",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "ما ناتج الكود؟",
    "code": "string name = \"Sara\";\nConsole.WriteLine($\"Hi {name}\");",
    "options": [
      "Hi Sara",
      "Hi {name}",
      "name",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "تقيّم String Interpolation التعبير داخل القوسين وتدرج قيمته."
  },
  {
    "id": "csharp-01-018",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "easy",
    "question": "هل C# حساسة لحالة الأحرف في المعرفات؟",
    "options": [
      "لا، يعاملان دائماً كمعرف واحد",
      "نعم، Name وname معرفان مختلفان",
      "فقط داخل التعليقات",
      "فقط في أسماء الملفات"
    ],
    "answer": 1,
    "explanation": "لغة C# Case-sensitive، لذا تختلف المعرفات باختلاف حالة الأحرف."
  },
  {
    "id": "csharp-01-019",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "medium",
    "question": "ماذا ينشئ الأمر dotnet new console عادة؟",
    "options": [
      "قاعدة بيانات جديدة",
      "حزمة NuGet منشورة",
      "مشروع Console جديداً بملفاته الأساسية",
      "خادم ويب يعمل"
    ],
    "answer": 2,
    "explanation": "ينشئ القالب مشروع Console مع ملف مشروع وكود بداية."
  },
  {
    "id": "csharp-01-020",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "medium",
    "question": "ماذا يعني TargetFramework بقيمة net8.0؟",
    "options": [
      "إصدار C# هو 8 حتماً",
      "عدد الملفات 8",
      "المنفذ 8.0",
      "المشروع يستهدف .NET 8"
    ],
    "answer": 3,
    "explanation": "يحدد TargetFramework إطار العمل الذي يبنى المشروع له."
  },
  {
    "id": "csharp-01-021",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "medium",
    "question": "ما أثر تفعيل Nullable في ملف المشروع؟",
    "options": [
      "تفعيل تحليلات وتحذيرات المراجع القابلة لـ null",
      "منع null وقت التشغيل نهائياً",
      "تحويل كل الأنواع إلى nullable",
      "إلغاء Garbage Collector"
    ],
    "answer": 0,
    "explanation": "يفعّل Nullable Reference Types تحذيرات وقت التجميع دون فرض وقت تشغيل."
  },
  {
    "id": "csharp-01-022",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "medium",
    "question": "ما فائدة Implicit Usings؟",
    "options": [
      "استيراد كل مكتبات الإنترنت",
      "إضافة using شائعة تلقائياً للمشروع",
      "إخفاء أخطاء التجميع",
      "تشغيل الكود دون Main دائماً"
    ],
    "answer": 1,
    "explanation": "تضيف الميزة توجيهات using شائعة بحسب نوع المشروع."
  },
  {
    "id": "csharp-01-023",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "medium",
    "question": "أين يجب أن تظهر Top-level statements في الملف؟",
    "code": "Console.WriteLine(\"Hi\");\nclass Student { }",
    "options": [
      "بعد كل الأنواع حتماً",
      "داخل Namespace فقط",
      "قبل إعلانات الأنواع في الملف نفسه",
      "في ملف .csproj"
    ],
    "answer": 2,
    "explanation": "يجب أن تسبق العبارات العليا إعلانات الأنواع في ملفها."
  },
  {
    "id": "csharp-01-024",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "medium",
    "question": "ما مستوى الوصول الافتراضي لنوع معلن مباشرة داخل Namespace؟",
    "options": [
      "public",
      "private",
      "protected",
      "internal"
    ],
    "answer": 3,
    "explanation": "الأنواع العليا تكون internal افتراضياً إن لم يحدد مستوى وصول."
  },
  {
    "id": "csharp-01-025",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "medium",
    "question": "ماذا تمثل string[] args في Main؟",
    "code": "static void Main(string[] args) { Console.WriteLine(args.Length); }",
    "options": [
      "وسائط سطر الأوامر الممررة للبرنامج",
      "أسماء ملفات المشروع",
      "متغيرات البيئة كلها",
      "نتائج الاختبارات"
    ],
    "answer": 0,
    "explanation": "تحمل args الوسائط التي تلي اسم البرنامج عند تشغيله."
  },
  {
    "id": "csharp-01-026",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "medium",
    "question": "أي توقيع يصلح لنقطة دخول غير متزامنة تعيد رمز خروج؟",
    "options": [
      "async string Main()",
      "static async Task<int> Main()",
      "static void MainAsync()",
      "public int Start()"
    ],
    "answer": 1,
    "explanation": "يدعم C# نقطة دخول async تعيد Task أو Task<int>."
  },
  {
    "id": "csharp-01-027",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "medium",
    "question": "ما وظيفة ملف Solution ذي الامتداد .sln؟",
    "options": [
      "احتواء كود التطبيق التنفيذي",
      "تخزين كلمات المرور",
      "تنظيم عدة مشاريع وإعدادات بنائها",
      "استبدال .csproj"
    ],
    "answer": 2,
    "explanation": "يجمع ملف الحل مشاريع متعددة وينظم بناءها في أدوات التطوير."
  },
  {
    "id": "csharp-01-028",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "medium",
    "question": "ما الفرق المعتاد بين Debug وRelease؟",
    "options": [
      "Debug أسرع دائماً",
      "Release يمنع الاستثناءات",
      "لا فرق في المخرجات",
      "Release مهيأ أكثر للأداء وDebug أسهل للتنقيح"
    ],
    "answer": 3,
    "explanation": "تفعّل إعدادات Release تحسينات أكثر، بينما يحافظ Debug على معلومات التنقيح."
  },
  {
    "id": "csharp-01-029",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "medium",
    "question": "ما الغرض الأساسي من dotnet publish؟",
    "options": [
      "إنتاج مخرجات جاهزة للنشر والتشغيل",
      "فحص أسلوب الكود فقط",
      "إنشاء مستودع Git",
      "تشغيل الاختبارات فقط"
    ],
    "answer": 0,
    "explanation": "يجمع publish مخرجات التطبيق وتبعياته اللازمة للنشر."
  },
  {
    "id": "csharp-01-030",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "hard",
    "question": "ماذا يحتوي Assembly إلى جانب IL؟",
    "options": [
      "كود مصدر C# دائماً",
      "Metadata تصف الأنواع والأعضاء والمراجع",
      "صور الواجهة فقط",
      "بيانات قاعدة البيانات"
    ],
    "answer": 1,
    "explanation": "تحمل Metadata معلومات الأنواع والأعضاء والمراجع وخصائص التجميع."
  },
  {
    "id": "csharp-01-031",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "hard",
    "question": "ما قيد مهم عند استخدام Native AOT؟",
    "options": [
      "لا يعمل أي كود C#",
      "يمنع استخدام Classes",
      "قد تتأثر الميزات المعتمدة على Reflection الديناميكي",
      "يحتاج متصفحاً"
    ],
    "answer": 2,
    "explanation": "يحد Native AOT من بعض التحميل الديناميكي وReflection غير المعلن."
  },
  {
    "id": "csharp-01-032",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "hard",
    "question": "لماذا قد يسبب Trimming مشكلة في تطبيق؟",
    "options": [
      "يحذف نظام التشغيل",
      "يغير أسماء المتغيرات المحلية",
      "يمنع استخدام NuGet",
      "قد يحذف كوداً يصل إليه Reflection فقط"
    ],
    "answer": 3,
    "explanation": "قد يزيل Trimming كوداً لا يظهر استخدامه ساكناً لكنه يستدعى ديناميكياً."
  },
  {
    "id": "csharp-01-033",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "hard",
    "question": "ماذا يحدد Runtime Identifier مثل win-x64؟",
    "options": [
      "نظام التشغيل والمعمارية المستهدفين",
      "إصدار لغة C#",
      "اسم قاعدة البيانات",
      "لغة واجهة المستخدم"
    ],
    "answer": 0,
    "explanation": "يصف RID منصة النشر من نظام ومعمارية معالج."
  },
  {
    "id": "csharp-01-034",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "hard",
    "question": "ما الفرق بين Self-contained وFramework-dependent؟",
    "options": [
      "الأول أصغر دائماً",
      "الأول يضم Runtime والثاني يعتمد على تثبيته",
      "الثاني لا يحتاج ملفات",
      "لا فرق في النشر"
    ],
    "answer": 1,
    "explanation": "ينشر Self-contained بيئة التشغيل مع التطبيق، بينما يتطلب الآخر وجودها مسبقاً."
  },
  {
    "id": "csharp-01-035",
    "topic": "Fundamentals and .NET basics",
    "difficulty": "hard",
    "question": "ما مقايضة ReadyToRun الأساسية؟",
    "options": [
      "أمان مطلق مقابل بطء",
      "حجم أصغر مقابل حذف IL",
      "بدء تشغيل أسرع مقابل حجم نشر أكبر غالباً",
      "تشغيل دون نظام تشغيل"
    ],
    "answer": 2,
    "explanation": "يضم ReadyToRun كوداً مترجماً مسبقاً لتقليل عمل JIT عند البدء مقابل حجم أكبر."
  },
  {
    "id": "csharp-02-001",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "ما ناتج نسخ متغير int إلى متغير آخر ثم تعديل النسخة؟",
    "code": "int a = 5;\nint b = a;\nb = 9;\nConsole.WriteLine(a);",
    "options": [
      "9",
      "0",
      "خطأ تجميع",
      "5"
    ],
    "answer": 3,
    "explanation": "int نوع قيمة، لذا يحصل b على نسخة مستقلة من القيمة."
  },
  {
    "id": "csharp-02-002",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "ما خاصية string الأساسية عند تعديله بعملية مثل الاستبدال؟",
    "code": "string s = \"cat\";\nstring t = s.Replace(\"c\", \"b\");",
    "options": [
      "ينتج نص جديد لأن string غير قابل للتعديل",
      "يتغير النص الأصلي دائماً",
      "يتحول إلى char",
      "يحذف من الذاكرة فوراً"
    ],
    "answer": 0,
    "explanation": "النصوص Immutable، والعمليات عليها تنتج كائنات جديدة."
  },
  {
    "id": "csharp-02-003",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "أي قيمة صالحة لمتغير bool؟",
    "options": [
      "1",
      "true",
      "\"yes\"",
      "null دائماً"
    ],
    "answer": 1,
    "explanation": "يقبل bool القيمتين true وfalse فقط في C#."
  },
  {
    "id": "csharp-02-004",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "كيف تكتب قيمة char للحرف A؟",
    "code": "char grade = 'A';",
    "options": [
      "\"A\"",
      "A",
      "'A'",
      "#A"
    ],
    "answer": 2,
    "explanation": "توضع قيمة char بين علامتي اقتباس مفردتين."
  },
  {
    "id": "csharp-02-005",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "متى يمكن استخدام var لتعريف متغير محلي؟",
    "code": "var count = 10;",
    "options": [
      "دون مهيئ دائماً",
      "لتعريف حقل Class فقط",
      "لجعل النوع ديناميكياً",
      "عند وجود مهيئ يسمح باستنتاج النوع"
    ],
    "answer": 3,
    "explanation": "يستنتج المترجم نوع var من قيمة التهيئة وقت التجميع."
  },
  {
    "id": "csharp-02-006",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "متى يجب أن تعرف قيمة const؟",
    "code": "const double Pi = 3.14159;",
    "options": [
      "وقت التجميع",
      "بعد إدخال المستخدم",
      "عند إغلاق البرنامج",
      "عند أول استدعاء فقط"
    ],
    "answer": 0,
    "explanation": "تكون const قيمة ثابتة معلومة وقت التجميع."
  },
  {
    "id": "csharp-02-007",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "أين يمكن تعيين حقل readonly؟",
    "code": "class Account { private readonly int id; public Account(int id) => this.id = id; }",
    "options": [
      "في أي طريقة دائماً",
      "عند إعلانه أو في المنشئ",
      "بعد حذف الكائن",
      "داخل حلقة فقط"
    ],
    "answer": 1,
    "explanation": "يقيد readonly التعيين بالإعلان أو المنشئ المناسب."
  },
  {
    "id": "csharp-02-008",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "ما القيمة الافتراضية لـ int؟",
    "options": [
      "1",
      "null",
      "0",
      "غير معرفة"
    ],
    "answer": 2,
    "explanation": "القيمة الافتراضية للأنواع العددية الصحيحة هي صفر."
  },
  {
    "id": "csharp-02-009",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "ما القيمة الافتراضية لـ bool؟",
    "options": [
      "true",
      "0 كنص",
      "null",
      "false"
    ],
    "answer": 3,
    "explanation": "القيمة الافتراضية لـ bool هي false."
  },
  {
    "id": "csharp-02-010",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "ما القيمة الافتراضية لمتغير مرجعي غير مهيأ كحقل؟",
    "options": [
      "null",
      "كائن فارغ تلقائياً",
      "0",
      "سلسلة فارغة دائماً"
    ],
    "answer": 0,
    "explanation": "تكون المراجع غير المهيأة null افتراضياً."
  },
  {
    "id": "csharp-02-011",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "أي معرف صالح في C#؟",
    "options": [
      "2total",
      "_total2",
      "total-price",
      "class"
    ],
    "answer": 1,
    "explanation": "يبدأ المعرف بحرف أو شرطة سفلية، ولا يستخدم كلمة محجوزة دون @."
  },
  {
    "id": "csharp-02-012",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "ما نطاق متغير معلن داخل كتلة if؟",
    "code": "if (true) { int x = 1; Console.WriteLine(x); }",
    "options": [
      "في كل المشروع",
      "في كل الطرق",
      "داخل تلك الكتلة فقط",
      "بعد نهاية البرنامج"
    ],
    "answer": 2,
    "explanation": "ينتهي نطاق المتغير المحلي بنهاية الكتلة التي أعلن فيها."
  },
  {
    "id": "csharp-02-013",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "ما النوع الأنسب غالباً لحسابات مالية عشرية دقيقة؟",
    "options": [
      "float",
      "char",
      "bool",
      "decimal"
    ],
    "answer": 3,
    "explanation": "صمم decimal للحسابات العشرية المالية بدقة مناسبة."
  },
  {
    "id": "csharp-02-014",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "كيف تكتب قيمة float حرفية؟",
    "options": [
      "1.5f",
      "1.5m",
      "1.5L",
      "'1.5'"
    ],
    "answer": 0,
    "explanation": "تستخدم اللاحقة f أو F لقيم float الحرفية."
  },
  {
    "id": "csharp-02-015",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "ماذا تعني اللاحقة L في 100L؟",
    "options": [
      "القيمة نصية",
      "القيمة من نوع long",
      "القيمة decimal",
      "القيمة ثابتة لا تتغير"
    ],
    "answer": 1,
    "explanation": "تحدد L أن العدد الصحيح الحرفي من نوع long."
  },
  {
    "id": "csharp-02-016",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "ما ناتج الكود؟",
    "code": "int x = 3;\nobject o = x;\nx = 7;\nConsole.WriteLine(o);",
    "options": [
      "7",
      "0",
      "3",
      "خطأ تجميع"
    ],
    "answer": 2,
    "explanation": "يؤدي Boxing إلى نسخ قيمة x داخل كائن، فلا يتأثر بتعديل x لاحقاً."
  },
  {
    "id": "csharp-02-017",
    "topic": "Variables and value/reference types",
    "difficulty": "easy",
    "question": "ما الفرق بين إعلان متغير وتهيئته؟",
    "options": [
      "هما الشيء نفسه دائماً",
      "التهيئة تحذف المتغير",
      "الإعلان يشغّل البرنامج",
      "الإعلان يعرّف الاسم والنوع والتهيئة تعطي قيمة أولى"
    ],
    "answer": 3,
    "explanation": "قد يعلن المتغير أولاً ثم تسند إليه قيمة لاحقاً قبل استخدامه."
  },
  {
    "id": "csharp-02-018",
    "topic": "Variables and value/reference types",
    "difficulty": "medium",
    "question": "كيف تتصرف نسخة struct عند تعديل أحد حقولها؟",
    "options": [
      "لا تتأثر النسخة الأصلية عادة",
      "يتغير الأصل دائماً",
      "تتحول إلى Class",
      "تصبح null"
    ],
    "answer": 0,
    "explanation": "ينسخ struct قيم حقوله عند الإسناد، فتستقل النسختان في حقول القيمة."
  },
  {
    "id": "csharp-02-019",
    "topic": "Variables and value/reference types",
    "difficulty": "medium",
    "question": "ما ناتج تعديل كائن Class عبر مرجع آخر؟",
    "code": "class Box { public int Value; }\nvar a = new Box { Value = 1 };\nvar b = a;\nb.Value = 4;\nConsole.WriteLine(a.Value);",
    "options": [
      "1",
      "4",
      "0",
      "خطأ تجميع"
    ],
    "answer": 1,
    "explanation": "يشير a وb إلى الكائن نفسه، لذا يظهر التعديل عبر كليهما."
  },
  {
    "id": "csharp-02-020",
    "topic": "Variables and value/reference types",
    "difficulty": "medium",
    "question": "ماذا يقارن عامل == بين نصين في C# عادة؟",
    "options": [
      "عنوان الذاكرة فقط",
      "طول النصين فقط",
      "محتوى النصين",
      "اسم المتغيرين"
    ],
    "answer": 2,
    "explanation": "عامل المساواة للنصوص يقارن القيم النصية."
  },
  {
    "id": "csharp-02-021",
    "topic": "Variables and value/reference types",
    "difficulty": "medium",
    "question": "ماذا يفحص object.ReferenceEquals؟",
    "code": "bool same = object.ReferenceEquals(a, b);",
    "options": [
      "هل تتساوى كل الحقول",
      "هل النصان متطابقان لغوياً",
      "هل النوعان عدديان",
      "هل يشير المرجعان إلى الكائن نفسه"
    ],
    "answer": 3,
    "explanation": "يفحص ReferenceEquals هوية المرجع لا مساواة المحتوى."
  },
  {
    "id": "csharp-02-022",
    "topic": "Variables and value/reference types",
    "difficulty": "medium",
    "question": "ماذا يحدث عند تمرير int إلى طريقة دون ref؟",
    "options": [
      "تتلقى الطريقة نسخة من القيمة",
      "يتغير المتغير الأصلي دائماً",
      "يمرر عنوان المتغير",
      "يصبح المتغير null"
    ],
    "answer": 0,
    "explanation": "تمرر أنواع القيمة بنسخ قيمتها افتراضياً."
  },
  {
    "id": "csharp-02-023",
    "topic": "Variables and value/reference types",
    "difficulty": "medium",
    "question": "ما أثر ref عند تمرير متغير إلى طريقة؟",
    "options": [
      "تنسخ القيمة وتمنع التعديل",
      "تستطيع الطريقة تعديل متغير المستدعي",
      "تحول المتغير إلى const",
      "تلغي الحاجة لتهيئته قبل الاستدعاء"
    ],
    "answer": 1,
    "explanation": "يمرر ref المتغير بالمرجع، ويجب أن يكون مهيأ قبل الاستدعاء عادة."
  },
  {
    "id": "csharp-02-024",
    "topic": "Variables and value/reference types",
    "difficulty": "medium",
    "question": "ما التزام الطريقة تجاه معامل out؟",
    "options": [
      "قراءته قبل تعيينه دائماً",
      "تجاهله",
      "تعيينه قبل عودتها الطبيعية",
      "تحويله إلى نص"
    ],
    "answer": 2,
    "explanation": "يجب أن تسند الطريقة قيمة إلى out قبل الرجوع."
  },
  {
    "id": "csharp-02-025",
    "topic": "Variables and value/reference types",
    "difficulty": "medium",
    "question": "ما معنى معامل in؟",
    "options": [
      "إدخال من لوحة المفاتيح",
      "معامل اختياري دائماً",
      "نسخ كائن كامل",
      "تمرير بالمرجع للقراءة دون تعديل"
    ],
    "answer": 3,
    "explanation": "يمرر in بالمرجع مع منع الطريقة من تعديله مباشرة."
  },
  {
    "id": "csharp-02-026",
    "topic": "Variables and value/reference types",
    "difficulty": "medium",
    "question": "ما ناتج فك Tuple في الكود؟",
    "code": "var p = (X: 2, Y: 5);\nvar (x, y) = p;\nConsole.WriteLine(x + y);",
    "options": [
      "7",
      "25",
      "0",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "يفك Deconstruction قيم Tuple إلى متغيرين مجموعهما 7."
  },
  {
    "id": "csharp-02-027",
    "topic": "Variables and value/reference types",
    "difficulty": "medium",
    "question": "ما القيمة العددية الافتراضية لأول عضو enum دون تحديد؟",
    "code": "enum Status { New, Done }",
    "options": [
      "1",
      "0",
      "-1",
      "null"
    ],
    "answer": 1,
    "explanation": "يبدأ ترقيم أعضاء enum من صفر افتراضياً."
  },
  {
    "id": "csharp-02-028",
    "topic": "Variables and value/reference types",
    "difficulty": "medium",
    "question": "ما قيمة default لstruct يحتوي int وbool؟",
    "options": [
      "1 وtrue",
      "null وnull",
      "0 وfalse",
      "قيم عشوائية"
    ],
    "answer": 2,
    "explanation": "تأخذ حقول struct قيمها الافتراضية بحسب أنواعها."
  },
  {
    "id": "csharp-02-029",
    "topic": "Variables and value/reference types",
    "difficulty": "hard",
    "question": "لماذا لا يصح القول إن كل Value Type يعيش على Stack دائماً؟",
    "options": [
      "لأن int مرجعي",
      "لأن Stack غير موجود",
      "لأن القيم لا تخزن أبداً",
      "قد يكون حقلاً داخل كائن على Heap"
    ],
    "answer": 3,
    "explanation": "مكان التخزين يعتمد على السياق، فقد يعيش حقل قيمة داخل كائن."
  },
  {
    "id": "csharp-02-030",
    "topic": "Variables and value/reference types",
    "difficulty": "hard",
    "question": "ماذا يحدث عند Unboxing قيمة int مخزنة في object إلى long مباشرة؟",
    "code": "object o = 5;\nlong n = (long)o; Console.WriteLine(n);",
    "options": [
      "يحدث InvalidCastException",
      "يطبع 5",
      "يطبع 0",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "يجب فك Boxing إلى النوع الأصلي int قبل التحويل إلى long."
  },
  {
    "id": "csharp-02-031",
    "topic": "Variables and value/reference types",
    "difficulty": "hard",
    "question": "ما فائدة readonly struct؟",
    "options": [
      "جعلها مرجعية",
      "ضمان عدم تعديل أعضائها بعد الإنشاء",
      "منع نسخها نهائياً",
      "إلغاء المنشئ"
    ],
    "answer": 1,
    "explanation": "تفرض readonly struct ثبات حالة المثيل وتساعد على تجنب نسخ دفاعية."
  },
  {
    "id": "csharp-02-032",
    "topic": "Variables and value/reference types",
    "difficulty": "hard",
    "question": "لماذا يقيد ref struct مثل Span<T>؟",
    "options": [
      "لأنه لا يقبل أي بيانات",
      "لأنه نوع مرجعي بطيء",
      "لأنه مخصص للعيش على Stack فقط",
      "لأنه يعمل في المتصفح فقط"
    ],
    "answer": 2,
    "explanation": "تمنع قيود ref struct تخزينه في Heap أو التقاطه في سياقات غير آمنة."
  },
  {
    "id": "csharp-02-033",
    "topic": "Variables and value/reference types",
    "difficulty": "hard",
    "question": "كيف تقارن مثيلات record class بالمساواة == افتراضياً؟",
    "options": [
      "بحسب المرجع فقط",
      "لا يمكن مقارنتها",
      "بحسب الاسم فقط",
      "بحسب قيم خصائصها"
    ],
    "answer": 3,
    "explanation": "يولد record مساواة قائمة على القيم لأعضائه."
  },
  {
    "id": "csharp-02-034",
    "topic": "Variables and value/reference types",
    "difficulty": "hard",
    "question": "لماذا لا ينبغي الاعتماد على String Interning لمقارنة النصوص؟",
    "code": "record Person(string Name);",
    "options": [
      "قد توجد نصوص متساوية غير مدمجة المرجع",
      "لأن النصوص لا تقارن",
      "لأن == ممنوع للنصوص",
      "لأن Interning يحذف النصوص"
    ],
    "answer": 0,
    "explanation": "المساواة النصية يجب أن تعتمد على المحتوى لا هوية المرجع."
  },
  {
    "id": "csharp-02-035",
    "topic": "Variables and value/reference types",
    "difficulty": "hard",
    "question": "ما نتيجة استخدام متغير محلي قبل تعيينه حتماً؟",
    "code": "int x;\nConsole.WriteLine(x);",
    "options": [
      "يطبع 0",
      "خطأ تجميع",
      "يطبع null",
      "استثناء وقت تشغيل"
    ],
    "answer": 1,
    "explanation": "تفرض قواعد Definite Assignment تعيين المتغير المحلي قبل قراءته."
  },
  {
    "id": "csharp-03-001",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ما ناتج التعبير 2 + 3 * 4؟",
    "code": "int result = 2 + 3 * 4;",
    "options": [
      "20",
      "24",
      "14",
      "9"
    ],
    "answer": 2,
    "explanation": "تسبق عملية الضرب الجمع في أولوية العوامل."
  },
  {
    "id": "csharp-03-002",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ما ناتج قسمة الأعداد الصحيحة 7 / 2؟",
    "options": [
      "3.5",
      "4",
      "2",
      "3"
    ],
    "answer": 3,
    "explanation": "قسمة int على int تنتج int وتقتطع الجزء الكسري."
  },
  {
    "id": "csharp-03-003",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ما ناتج 7 % 3؟",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "answer": 0,
    "explanation": "يعيد عامل الباقي ما يتبقى بعد القسمة الصحيحة."
  },
  {
    "id": "csharp-03-004",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ما ناتج الكود؟",
    "code": "int x = 5;\nConsole.WriteLine(x++);\nConsole.WriteLine(x);",
    "options": [
      "6 ثم 6",
      "5 ثم 6",
      "5 ثم 5",
      "6 ثم 5"
    ],
    "answer": 1,
    "explanation": "يعيد Postfix القيمة القديمة ثم يزيد المتغير."
  },
  {
    "id": "csharp-03-005",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ماذا يعني x += 3؟",
    "code": "int x = 4;\nx += 3;",
    "options": [
      "x == x + 3",
      "x = 3",
      "x = x + 3",
      "x + 3 دون إسناد"
    ],
    "answer": 2,
    "explanation": "عامل الإسناد المركب يجمع ثم يسند الناتج إلى x."
  },
  {
    "id": "csharp-03-006",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ما الفرق بين = و==؟",
    "options": [
      "كلاهما مقارنة",
      "الأول مقارنة والثاني إسناد",
      "لا فرق",
      "الأول إسناد والثاني مقارنة مساواة"
    ],
    "answer": 3,
    "explanation": "يستخدم = للإسناد و== لاختبار المساواة."
  },
  {
    "id": "csharp-03-007",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "متى لا يقيّم الطرف الأيمن في a && b؟",
    "options": [
      "عندما يكون a بقيمة false",
      "عندما يكون a بقيمة true",
      "دائماً",
      "أبداً"
    ],
    "answer": 0,
    "explanation": "يتوقف && مبكراً إذا حسم الطرف الأيسر النتيجة بـ false."
  },
  {
    "id": "csharp-03-008",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "متى لا يقيّم الطرف الأيمن في a || b؟",
    "options": [
      "عندما يكون a بقيمة false",
      "عندما يكون a بقيمة true",
      "عند تساوي الطرفين",
      "أبداً"
    ],
    "answer": 1,
    "explanation": "يتوقف || مبكراً إذا كان الطرف الأيسر true."
  },
  {
    "id": "csharp-03-009",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ما ناتج !true؟",
    "options": [
      "true",
      "null",
      "false",
      "0"
    ],
    "answer": 2,
    "explanation": "ينفي عامل ! القيمة المنطقية."
  },
  {
    "id": "csharp-03-010",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "أي تحويل ضمني آمن عادة؟",
    "code": "int small = 5;\nlong big = small;",
    "options": [
      "long إلى int دائماً",
      "double إلى int دون فقد",
      "string إلى int",
      "int إلى long"
    ],
    "answer": 3,
    "explanation": "يمكن توسيع int إلى long دون فقد قيمة."
  },
  {
    "id": "csharp-03-011",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ما ناتج تحويل (int)3.9؟",
    "code": "int n = (int)3.9;",
    "options": [
      "3",
      "4",
      "3.9",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "يقتطع التحويل الصريح إلى int الجزء الكسري نحو الصفر."
  },
  {
    "id": "csharp-03-012",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ماذا تفعل Convert.ToInt32(\"42\")؟",
    "options": [
      "تعيد النص نفسه",
      "تعيد العدد 42",
      "تعيد char",
      "ترمي استثناء دائماً"
    ],
    "answer": 1,
    "explanation": "تحول Convert النص العددي الصحيح إلى int."
  },
  {
    "id": "csharp-03-013",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ماذا يحدث عند int.Parse(\"abc\")؟",
    "options": [
      "يعيد 0",
      "يعيد null",
      "يرمى FormatException",
      "يعيد -1"
    ],
    "answer": 2,
    "explanation": "لا يمثل النص عدداً صحيحاً، فيفشل Parse باستثناء تنسيق."
  },
  {
    "id": "csharp-03-014",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ما ميزة int.TryParse؟",
    "options": [
      "يحول أي نص إلى صفر",
      "يتجاهل الإشارة دائماً",
      "يعيد string",
      "يعيد bool ويضع الناتج في out دون استثناء للفشل المعتاد"
    ],
    "answer": 3,
    "explanation": "يناسب TryParse التحقق من إدخال قد لا يكون عددياً."
  },
  {
    "id": "csharp-03-015",
    "topic": "Operators, casting and nullable types",
    "difficulty": "easy",
    "question": "ما شكل عامل الشرط الثلاثي؟",
    "code": "string label = score >= 50 ? \"Pass\" : \"Fail\";",
    "options": [
      "condition ? valueIfTrue : valueIfFalse",
      "condition : value ? other",
      "if ? then : else",
      "condition => true : false"
    ],
    "answer": 0,
    "explanation": "يختار العامل الثلاثي قيمة بحسب شرط bool."
  },
  {
    "id": "csharp-03-016",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "كيف تتحقق أن int? يحمل قيمة؟",
    "code": "int? score = 90;\nbool has = score.HasValue;",
    "options": [
      "بمقارنته بـ 0 فقط",
      "بفحص HasValue",
      "باستخدام Length",
      "بتحويله إلى string"
    ],
    "answer": 1,
    "explanation": "تشير HasValue إلى وجود قيمة داخل Nullable Value Type."
  },
  {
    "id": "csharp-03-017",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ما ناتج الكود؟",
    "code": "int? x = null;\nConsole.WriteLine(x ?? 10);",
    "options": [
      "null",
      "0",
      "10",
      "خطأ تجميع"
    ],
    "answer": 2,
    "explanation": "يعيد ?? الطرف الأيمن عندما يكون الأيسر null."
  },
  {
    "id": "csharp-03-018",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ماذا يفعل x ??= 5؟",
    "options": [
      "يسند 5 دائماً",
      "يقارن x بـ 5",
      "يحذف x",
      "يسند 5 إلى x إذا كان null فقط"
    ],
    "answer": 3,
    "explanation": "ينفذ Null-coalescing Assignment الإسناد عند null فقط."
  },
  {
    "id": "csharp-03-019",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ما ناتج user?.Name عندما يكون user بقيمة null؟",
    "code": "string? name = user?.Name;",
    "options": [
      "null دون استثناء",
      "سلسلة فارغة دائماً",
      "NullReferenceException",
      "false"
    ],
    "answer": 0,
    "explanation": "يتوقف Null-conditional Operator ويعيد null بدل الوصول إلى العضو."
  },
  {
    "id": "csharp-03-020",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ما فائدة items?[0]؟",
    "options": [
      "إنشاء قائمة جديدة",
      "الوصول للعنصر أو إعادة null إن كانت القائمة null",
      "حذف العنصر الأول",
      "تحويل القائمة إلى نص"
    ],
    "answer": 1,
    "explanation": "يجمع ?.[] بين فحص null والفهرسة بأمان."
  },
  {
    "id": "csharp-03-021",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ما ناتج جمع int? بقيمة null مع 1؟",
    "options": [
      "1",
      "0",
      "null",
      "استثناء"
    ],
    "answer": 2,
    "explanation": "تنتشر null في العمليات الحسابية المرفوعة إلى Nullable Types."
  },
  {
    "id": "csharp-03-022",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ما ناتج مقارنة null < 5 عند استخدام int?؟",
    "options": [
      "true",
      "null",
      "خطأ تجميع",
      "false"
    ],
    "answer": 3,
    "explanation": "تعيد مقارنات الترتيب مع null قيمة false."
  },
  {
    "id": "csharp-03-023",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ماذا يفعل checked عند تجاوز سعة int؟",
    "code": "int max = int.MaxValue;\nint x = checked(max + 1);",
    "options": [
      "يرمي OverflowException",
      "يلف القيمة بصمت",
      "يحول الناتج إلى long",
      "يعيد صفراً"
    ],
    "answer": 0,
    "explanation": "يفعّل checked فحص التجاوز الحسابي وقت التشغيل أو التجميع."
  },
  {
    "id": "csharp-03-024",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ماذا يفعل unchecked عند تجاوز سعة int؟",
    "options": [
      "يرمي OverflowException",
      "يسمح بلف القيمة دون استثناء تجاوز",
      "يوقف البرنامج",
      "يحول الناتج إلى decimal"
    ],
    "answer": 1,
    "explanation": "يعطل unchecked فحص التجاوز في السياق المحدد."
  },
  {
    "id": "csharp-03-025",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ما الفرق بين & و&& مع bool؟",
    "options": [
      "&& يقيّم الطرفين دائماً",
      "& للإسناد فقط",
      "& يقيّم الطرفين و&& قد يتوقف مبكراً",
      "لا فرق"
    ],
    "answer": 2,
    "explanation": "عامل & المنطقي لا يقوم بـ Short-circuit، بخلاف &&."
  },
  {
    "id": "csharp-03-026",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ما ناتج 3 << 2؟",
    "options": [
      "6",
      "9",
      "24",
      "12"
    ],
    "answer": 3,
    "explanation": "إزاحة اليسار بمقدار 2 تضرب العدد في 4 هنا."
  },
  {
    "id": "csharp-03-027",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ماذا قد يحدث عند تحويل long كبير إلى int في سياق unchecked؟",
    "options": [
      "قد يفقد جزء من القيمة ويلف الناتج",
      "يتحول تلقائياً إلى decimal",
      "يرمى استثناء دائماً",
      "يصبح null"
    ],
    "answer": 0,
    "explanation": "التحويل التضييقي قد يفقد بيانات إذا تجاوزت القيمة سعة int."
  },
  {
    "id": "csharp-03-028",
    "topic": "Operators, casting and nullable types",
    "difficulty": "medium",
    "question": "ماذا يعيد عامل as عند فشل التحويل المرجعي؟",
    "code": "string? text = value as string;",
    "options": [
      "استثناء دائماً",
      "null",
      "كائناً فارغاً",
      "false"
    ],
    "answer": 1,
    "explanation": "يعيد as القيمة null إذا لم يكن التحويل ممكناً لنوع مرجعي أو Nullable."
  },
  {
    "id": "csharp-03-029",
    "topic": "Operators, casting and nullable types",
    "difficulty": "hard",
    "question": "ما وظيفة عامل is في تعبير obj is string؟",
    "options": [
      "إسناد قيمة",
      "تحويل نص إلى عدد",
      "اختبار توافق النوع وقت التشغيل",
      "مقارنة مرجعين فقط"
    ],
    "answer": 2,
    "explanation": "يختبر is ما إذا كانت القيمة متوافقة مع النوع المحدد."
  },
  {
    "id": "csharp-03-030",
    "topic": "Operators, casting and nullable types",
    "difficulty": "hard",
    "question": "ماذا يفعل عامل Null-forgiving المكتوب ! بعد تعبير؟",
    "options": [
      "يتحقق وقت التشغيل ويرمي استثناء",
      "يحول null إلى قيمة افتراضية",
      "يحذف المتغير",
      "يخبر المترجم أن القيمة ليست null دون فحص تشغيل"
    ],
    "answer": 3,
    "explanation": "عامل ! توجيه للمترجم فقط ولا يضيف حماية وقت التشغيل."
  },
  {
    "id": "csharp-03-031",
    "topic": "Operators, casting and nullable types",
    "difficulty": "hard",
    "question": "هل Nullable Reference Types تغير تمثيل المرجع وقت التشغيل؟",
    "options": [
      "لا، هي تحليلات وتحذيرات وقت التجميع أساساً",
      "نعم، تضيف حقلاً لكل مرجع",
      "تحول المراجع إلى struct",
      "تمنع null فعلياً"
    ],
    "answer": 0,
    "explanation": "لا تغير التعليقات التوضيحية سلوك المرجع وقت التشغيل."
  },
  {
    "id": "csharp-03-032",
    "topic": "Operators, casting and nullable types",
    "difficulty": "hard",
    "question": "ما اتجاه ترابط عامل ?? عند تكراره؟",
    "options": [
      "من اليسار إلى اليمين دائماً",
      "من اليمين إلى اليسار",
      "بحسب طول النص",
      "لا يمكن تكراره"
    ],
    "answer": 1,
    "explanation": "عامل ?? Right-associative، فيقيّم التجميع من اليمين."
  },
  {
    "id": "csharp-03-033",
    "topic": "Operators, casting and nullable types",
    "difficulty": "hard",
    "question": "ما نوع ناتج جمع int مع double؟",
    "options": [
      "int",
      "decimal دائماً",
      "double",
      "string"
    ],
    "answer": 2,
    "explanation": "تطبق Numeric Promotion بتحويل int إلى double."
  },
  {
    "id": "csharp-03-034",
    "topic": "Operators, casting and nullable types",
    "difficulty": "hard",
    "question": "ماذا يحدث لتعبير ثابت يتجاوز سعة int وقت التجميع؟",
    "code": "const int x = int.MaxValue + 1;",
    "options": [
      "يلف إلى قيمة سالبة",
      "يصبح long",
      "يعيد null",
      "خطأ تجميع بسبب التجاوز"
    ],
    "answer": 3,
    "explanation": "تفحص العمليات الثابتة للتجاوز أثناء التجميع افتراضياً."
  },
  {
    "id": "csharp-03-035",
    "topic": "Operators, casting and nullable types",
    "difficulty": "hard",
    "question": "ما ناتج عملية bool? التالية؟",
    "code": "bool? a = null;\nbool? b = false;\nConsole.WriteLine(a & b);",
    "options": [
      "False",
      "null فارغ",
      "True",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "في منطق Nullable bool، اجتماع null مع false يعطي false."
  },
  {
    "id": "csharp-04-001",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "متى تنفذ كتلة else في if-else؟",
    "code": "if (score >= 50) Console.WriteLine(\"Pass\"); else Console.WriteLine(\"Fail\");",
    "options": [
      "عندما يكون الشرط true",
      "عندما يكون شرط if بقيمة false",
      "دائماً قبل if",
      "عند حدوث استثناء فقط"
    ],
    "answer": 1,
    "explanation": "تنفذ else بديلاً عند عدم تحقق الشرط."
  },
  {
    "id": "csharp-04-002",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "في سلسلة else if، أي كتلة تنفذ؟",
    "options": [
      "كل الكتل الصحيحة",
      "آخر كتلة دائماً",
      "أول كتلة شرطها true فقط",
      "الكتلة الأقصر"
    ],
    "answer": 2,
    "explanation": "تختبر الشروط بالترتيب ويتوقف التنفيذ عند أول شرط صحيح."
  },
  {
    "id": "csharp-04-003",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "هل يسمح switch التقليدي في C# بالسقوط التلقائي بين الحالات؟",
    "options": [
      "نعم دائماً",
      "فقط مع الأعداد",
      "فقط دون break",
      "لا، يجب إنهاء كل قسم أو الانتقال صراحة"
    ],
    "answer": 3,
    "explanation": "تمنع C# Fall-through الضمني بين أقسام switch."
  },
  {
    "id": "csharp-04-004",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ما أجزاء حلقة for الأساسية؟",
    "code": "for (int i = 0; i < 3; i++) Console.WriteLine(i);",
    "options": [
      "التهيئة والشرط والتحديث",
      "الشرط فقط",
      "التهيئة فقط",
      "اسم الملف والشرط"
    ],
    "answer": 0,
    "explanation": "تجمع for التهيئة واختبار الاستمرار وتحديث العداد."
  },
  {
    "id": "csharp-04-005",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "متى يفحص شرط while؟",
    "options": [
      "بعد أول تكرار حتماً",
      "قبل كل تكرار",
      "عند نهاية البرنامج",
      "مرة واحدة بعد الحلقة"
    ],
    "answer": 1,
    "explanation": "قد لا تنفذ while أي مرة إذا كان الشرط false ابتداء."
  },
  {
    "id": "csharp-04-006",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ما خاصية do-while؟",
    "options": [
      "لا ينفذ أبداً عند false ابتداء",
      "يحتاج foreach",
      "ينفذ الجسم مرة واحدة على الأقل",
      "يمنع break"
    ],
    "answer": 2,
    "explanation": "يفحص do-while الشرط بعد تنفيذ الجسم."
  },
  {
    "id": "csharp-04-007",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ما استخدام foreach؟",
    "code": "foreach (var item in items) Console.WriteLine(item);",
    "options": [
      "إنشاء مجموعة جديدة حتماً",
      "حذف العناصر أثناء المرور بأمان دائماً",
      "تكرار بعدد ثابت فقط",
      "التكرار على عناصر مجموعة قابلة للعد"
    ],
    "answer": 3,
    "explanation": "تمر foreach على عناصر IEnumerable أو ما يدعم نمط التكرار."
  },
  {
    "id": "csharp-04-008",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ماذا يفعل break داخل حلقة؟",
    "options": [
      "ينهي الحلقة الحالية فوراً",
      "ينتقل للتكرار التالي",
      "ينهي البرنامج دائماً",
      "يعيد قيمة من الطريقة"
    ],
    "answer": 0,
    "explanation": "يخرج break من أقرب حلقة أو switch محيط."
  },
  {
    "id": "csharp-04-009",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ماذا يفعل continue داخل حلقة؟",
    "options": [
      "ينهي الحلقة نهائياً",
      "ينتقل إلى التكرار التالي",
      "يعيد تشغيل البرنامج",
      "يتجاهل شرط الحلقة للأبد"
    ],
    "answer": 1,
    "explanation": "يتخطى continue بقية التكرار الحالي."
  },
  {
    "id": "csharp-04-010",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ماذا يفعل return داخل طريقة؟",
    "options": [
      "يوقف الحلقة فقط",
      "يبدأ الطريقة من جديد",
      "ينهي الطريقة ويعيد قيمة إن وجدت",
      "ينشئ كائناً"
    ],
    "answer": 2,
    "explanation": "يخرج return من الطريقة الحالية إلى المستدعي."
  },
  {
    "id": "csharp-04-011",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ماذا يطبع الكود؟",
    "code": "for (int i = 0; i < 3; i++)\n  for (int j = 0; j < 2; j++)\n    Console.Write(\"*\");",
    "options": [
      "*****",
      "***",
      "**",
      "******"
    ],
    "answer": 3,
    "explanation": "تنفذ الحلقة الداخلية مرتين في كل من ثلاث مرات خارجية."
  },
  {
    "id": "csharp-04-012",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ما صيغة ذراع في switch expression؟",
    "code": "string label = score switch { >= 50 => \"Pass\", _ => \"Fail\" };",
    "options": [
      "pattern => expression",
      "case pattern: expression;",
      "pattern -> expression",
      "if pattern => expression"
    ],
    "answer": 0,
    "explanation": "تستخدم أذرع switch expression السهم => لربط النمط بالنتيجة."
  },
  {
    "id": "csharp-04-013",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ماذا يعني النمط _ في switch expression؟",
    "options": [
      "يطابق null فقط",
      "يطابق أي قيمة ويتجاهلها",
      "يطابق صفراً فقط",
      "يعني خطأ"
    ],
    "answer": 1,
    "explanation": "الـ Discard Pattern يطابق كل شيء دون التقاط قيمة."
  },
  {
    "id": "csharp-04-014",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "أي نمط يختبر أن العدد أكبر من صفر؟",
    "options": [
      "n = 0",
      "_ > 0 كنص",
      "n when n > 0 أو نمط علائقي > 0",
      "null > 0"
    ],
    "answer": 2,
    "explanation": "تدعم C# Relational Patterns مثل > 0 داخل المطابقة."
  },
  {
    "id": "csharp-04-015",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ما معنى النمط >= 18 and < 65؟",
    "options": [
      "القيمة أكبر من 65",
      "القيمة تساوي 18 فقط",
      "لا توجد قيمة مطابقة",
      "القيمة بين 18 و64 ضمناً للحد الأدنى"
    ],
    "answer": 3,
    "explanation": "يجمع and بين شرطي النمط العلائقيين."
  },
  {
    "id": "csharp-04-016",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ماذا يفعل النمط obj is string s؟",
    "code": "if (value is string s) Console.WriteLine(s.Length);",
    "options": [
      "يختبر النوع ويلتقط القيمة في s عند النجاح",
      "يحول أي كائن إلى نص دائماً",
      "ينشئ string جديداً فارغاً",
      "يقارن الاسم فقط"
    ],
    "answer": 0,
    "explanation": "يجمع Type Pattern بين الفحص والإعلان عن متغير ملتقط."
  },
  {
    "id": "csharp-04-017",
    "topic": "Control flow and pattern matching",
    "difficulty": "easy",
    "question": "ما دور when في ذراع switch؟",
    "options": [
      "تعريف حلقة",
      "إضافة شرط Guard يجب تحققه مع النمط",
      "إنهاء switch",
      "استيراد Namespace"
    ],
    "answer": 1,
    "explanation": "لا يختار الذراع إلا إذا طابق النمط وكان شرط when صحيحاً."
  },
  {
    "id": "csharp-04-018",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "لماذا يضاف ذراع _ إلى switch expression غالباً؟",
    "options": [
      "لمنع التنفيذ",
      "لتحويل الناتج إلى نص",
      "لجعل التعبير شاملاً لكل القيم الممكنة",
      "لإلغاء الأنماط السابقة"
    ],
    "answer": 2,
    "explanation": "يغطي Discard القيم غير المطابقة للأذرع السابقة."
  },
  {
    "id": "csharp-04-019",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "ماذا يختبر Property Pattern التالي؟",
    "code": "if (text is { Length: > 0 }) Console.WriteLine(\"ok\");",
    "options": [
      "أن text تساوي Length",
      "أن النوع int",
      "أن النص فارغ",
      "أن text ليست null وطولها أكبر من صفر"
    ],
    "answer": 3,
    "explanation": "يفحص نمط الخاصية Length ويتضمن ضمنياً أن القيمة ليست null."
  },
  {
    "id": "csharp-04-020",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "كيف يطابق Positional Pattern قيم Tuple؟",
    "options": [
      "بفك مواضعها ومطابقة كل موضع",
      "بمقارنة أسماء المتغيرات فقط",
      "بتحويلها إلى قائمة",
      "بفحص الطول فقط"
    ],
    "answer": 0,
    "explanation": "يستخدم النمط الموضعي Deconstruction لمطابقة المكونات بترتيبها."
  },
  {
    "id": "csharp-04-021",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "ماذا يطابق List Pattern المكتوب [1, 2, ..]؟",
    "code": "bool ok = numbers is [1, 2, ..];",
    "options": [
      "عنصرين فقط حتماً",
      "تسلسلاً يبدأ بـ 1 ثم 2 وقد يتبعه عناصر",
      "قائمة فارغة",
      "نصاً يحتوي أرقاماً"
    ],
    "answer": 1,
    "explanation": "يمثل .. بقية العناصر بعد أول عنصرين."
  },
  {
    "id": "csharp-04-022",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "ما وظيفة Slice Pattern الممثل بـ ..؟",
    "options": [
      "حذف العناصر من القائمة",
      "نسخ القائمة كلها حتماً",
      "مطابقة صفر أو أكثر من العناصر في موضعه",
      "مطابقة عنصر واحد فقط"
    ],
    "answer": 2,
    "explanation": "يلتقط أو يطابق مدى متبقياً من العناصر."
  },
  {
    "id": "csharp-04-023",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "ما Recursive Pattern؟",
    "options": [
      "حلقة تستدعي نفسها",
      "طريقة بلا return",
      "نمط يطابق null فقط",
      "نمط يحتوي أنماطاً فرعية داخل خصائص أو مواضع"
    ],
    "answer": 3,
    "explanation": "يسمح النمط المتداخل بفحص بنية الكائن بعمق."
  },
  {
    "id": "csharp-04-024",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "ما معنى التعبير value is not null؟",
    "code": "if (value is not null) Console.WriteLine(value);",
    "options": [
      "التحقق أن القيمة ليست null",
      "تحويل القيمة إلى bool",
      "حذف القيمة",
      "مقارنة النوع فقط"
    ],
    "answer": 0,
    "explanation": "يجمع not مع Constant Pattern لفحص عدم كون القيمة null."
  },
  {
    "id": "csharp-04-025",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "متى تفضل for على foreach؟",
    "options": [
      "عند قراءة العناصر فقط دائماً",
      "عند الحاجة إلى الفهرس أو تعديل العناصر بالموضع",
      "عند عدم معرفة العدد مطلقاً",
      "لمنع التكرار"
    ],
    "answer": 1,
    "explanation": "توفر for تحكماً صريحاً بالفهرس واتجاه المرور."
  },
  {
    "id": "csharp-04-026",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "ما سبب حلقة لا نهائية شائع؟",
    "options": [
      "وجود break",
      "تحديث العداد نحو الحد",
      "شرط لا يصبح false ولا يوجد خروج",
      "استخدام foreach"
    ],
    "answer": 2,
    "explanation": "تستمر الحلقة إذا لم يتغير ما يجعل شرطها false ولم تخرج صراحة."
  },
  {
    "id": "csharp-04-027",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "ماذا يفعل goto case داخل switch؟",
    "options": [
      "يخرج من البرنامج",
      "ينشئ حالة جديدة",
      "يتجاهل كل الحالات",
      "ينتقل صراحة إلى قسم case آخر"
    ],
    "answer": 3,
    "explanation": "يسمح goto case بانتقال صريح بين أقسام switch."
  },
  {
    "id": "csharp-04-028",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "ما استخدام throw expression؟",
    "options": [
      "رمي استثناء في موضع يتطلب تعبيراً",
      "إنشاء حلقة",
      "تعريف نمط",
      "إنهاء Namespace"
    ],
    "answer": 0,
    "explanation": "يمكن استخدام throw كتعبير في مواضع مثل ?? والثلاثي."
  },
  {
    "id": "csharp-04-029",
    "topic": "Control flow and pattern matching",
    "difficulty": "medium",
    "question": "ما خاصية yield return؟",
    "code": "IEnumerable<int> Numbers() { yield return 1; yield return 2; }",
    "options": [
      "إنهاء الطريقة نهائياً عند أول قيمة",
      "إنتاج عناصر Iterator تدريجياً عند الطلب",
      "نسخ المجموعة كاملة فوراً",
      "تشغيل خيط جديد"
    ],
    "answer": 1,
    "explanation": "تنفذ طريقة Iterator بكسل وتنتج القيم عند تعدادها."
  },
  {
    "id": "csharp-04-030",
    "topic": "Control flow and pattern matching",
    "difficulty": "hard",
    "question": "لماذا يهم ترتيب أذرع switch expression؟",
    "options": [
      "الترتيب لا يؤثر أبداً",
      "الأذرع تنفذ كلها",
      "تختبر الأذرع بالترتيب وقد يسبق نمط عام نمطاً خاصاً",
      "يختار الأقصر دائماً"
    ],
    "answer": 2,
    "explanation": "يفوز أول ذراع مطابق، لذا توضع الأنماط الخاصة قبل العامة."
  },
  {
    "id": "csharp-04-031",
    "topic": "Control flow and pattern matching",
    "difficulty": "hard",
    "question": "هل يضمن switch expression على enum السلامة من قيم مستقبلية؟",
    "options": [
      "نعم ضماناً مطلقاً",
      "يمنع إضافة أعضاء enum",
      "يحول القيم الجديدة إلى صفر",
      "لا، قد تظهر قيمة غير معروفة وتحتاج ذراعاً شاملاً"
    ],
    "answer": 3,
    "explanation": "قد يحمل enum قيمة غير معرفة بالتحويل، فيلزم التعامل الاحتياطي."
  },
  {
    "id": "csharp-04-032",
    "topic": "Control flow and pattern matching",
    "difficulty": "hard",
    "question": "ماذا يلتقط النمط [var first, .. var rest]؟",
    "options": [
      "العنصر الأول وبقية العناصر",
      "العنصر الأخير فقط",
      "طول القائمة فقط",
      "لا شيء"
    ],
    "answer": 0,
    "explanation": "يلتقط first أول عنصر وrest شريحة العناصر المتبقية."
  },
  {
    "id": "csharp-04-033",
    "topic": "Control flow and pattern matching",
    "difficulty": "hard",
    "question": "ماذا يتضمن Property Pattern مثل { Name: \"Sara\" } بشأن null؟",
    "options": [
      "يطابق null دائماً",
      "لا يطابق null لأن فحص الخاصية يتطلب كائناً",
      "يحول null إلى كائن",
      "يتجاهل Name"
    ],
    "answer": 1,
    "explanation": "لا ينجح نمط الخاصية على قيمة null."
  },
  {
    "id": "csharp-04-034",
    "topic": "Control flow and pattern matching",
    "difficulty": "hard",
    "question": "متى يظهر استثناء داخل Iterator يستخدم yield؟",
    "options": [
      "عند تعريف الطريقة فقط",
      "قبل استدعاء الطريقة",
      "عند تعداد العناصر والوصول لموضع الخطأ غالباً",
      "لا يظهر أبداً"
    ],
    "answer": 2,
    "explanation": "بسبب التنفيذ المؤجل، لا يعمل جسم Iterator حتى يبدأ التعداد."
  },
  {
    "id": "csharp-04-035",
    "topic": "Control flow and pattern matching",
    "difficulty": "hard",
    "question": "هل تنفذ كتلة finally عند return من try؟",
    "options": [
      "لا تنفذ أبداً",
      "تنفذ عند الاستثناء فقط",
      "تنفذ قبل try",
      "نعم، تنفذ قبل مغادرة الطريقة عادة"
    ],
    "answer": 3,
    "explanation": "تنفذ finally عند الخروج الطبيعي أو الاستثنائي من try."
  },
  {
    "id": "csharp-05-001",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "ماذا يعني أن نوع إرجاع Method هو void؟",
    "options": [
      "لا ترجع قيمة إلى المستدعي",
      "ترجع قيمة نصية فارغة",
      "ترجع صفراً دائماً",
      "لا يمكن استدعاؤها إلا مرة واحدة"
    ],
    "answer": 0,
    "explanation": "void تعني أن الـ Method تنفّذ عملاً دون إرجاع قيمة يمكن استخدامها في تعبير."
  },
  {
    "id": "csharp-05-002",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "ما الفرق بين Parameter وArgument؟",
    "options": [
      "لا فرق بينهما إطلاقاً",
      "الـ Parameter يُعرَّف في توقيع الـ Method والـ Argument قيمة تمرَّر عند الاستدعاء",
      "الـ Parameter قيمة فعلية والـ Argument اسم في التعريف",
      "الـ Argument يُستخدم فقط مع void"
    ],
    "answer": 1,
    "explanation": "الـ Parameters هي المتغيرات المعلنة في تعريف الـ Method، أما Arguments فهي القيم الفعلية عند الاستدعاء."
  },
  {
    "id": "csharp-05-003",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "في Method نوع إرجاعها int، أي عبارة صحيحة؟",
    "code": "int GetAge() { return 20; }",
    "options": [
      "يجب أن يكون نوع الإرجاع void",
      "return لا تُستخدم مع int",
      "الكود صحيح لأن القيمة المرجعة int",
      "يجب كتابة return \"20\""
    ],
    "answer": 2,
    "explanation": "قيمة return يجب أن تكون قابلة للتحويل ضمنياً إلى نوع الإرجاع المعلن، وهنا 20 من نوع int."
  },
  {
    "id": "csharp-05-004",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "كيف نعرّف Optional Parameter له قيمة افتراضية 5؟",
    "options": [
      "void M(int x == 5)",
      "void M(optional int x = 5)",
      "void M(int x : 5)",
      "void M(int x = 5)"
    ],
    "answer": 3,
    "explanation": "تُكتب القيمة الافتراضية بعد اسم الـ Parameter باستخدام علامة المساواة."
  },
  {
    "id": "csharp-05-005",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "ما صيغة Named Argument الصحيحة لتمرير القيمة 3 إلى Parameter اسمه count؟",
    "options": [
      "M(count: 3)",
      "M(count -> 3)",
      "M(count == 3)",
      "M(@count 3)"
    ],
    "answer": 0,
    "explanation": "يُكتب اسم الـ Parameter ثم نقطتان رأسيتان ثم القيمة، مثل count: 3."
  },
  {
    "id": "csharp-05-006",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "متى يكون Method Overloading صحيحاً؟",
    "options": [
      "عند اختلاف نوع الإرجاع فقط",
      "عند وجود Methods بالاسم نفسه لكن بقوائم Parameters مختلفة",
      "عند اختلاف أسماء الـ Parameters فقط",
      "عند تغيير Access Modifier فقط"
    ],
    "answer": 1,
    "explanation": "الـ Overloading يعتمد على اختلاف عدد الـ Parameters أو أنواعها أو ترتيبها، لا على نوع الإرجاع وحده."
  },
  {
    "id": "csharp-05-007",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "ما فائدة الكلمة المفتاحية params؟",
    "options": [
      "تجعل الـ Parameter اختيارياً بقيمة null",
      "تمنع تعديل الـ Parameter",
      "تسمح بتمرير عدد متغير من الـ Arguments تُجمع في Array",
      "تمرّر الـ Parameter بالمرجع"
    ],
    "answer": 2,
    "explanation": "params تسمح باستدعاء الـ Method بعدد متغير من القيم، ويستقبلها الـ Parameter كمصفوفة."
  },
  {
    "id": "csharp-05-008",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "عند تمرير متغير باستخدام ref، ما الشرط قبل الاستدعاء؟",
    "options": [
      "يجب أن يكون null",
      "يجب أن يكون const",
      "لا يمكن أن يكون من نوع int",
      "يجب أن يكون المتغير مهيّأً بقيمة قبل الاستدعاء"
    ],
    "answer": 3,
    "explanation": "ref يمرّر المتغير نفسه، لذلك يجب أن يكون مُسنداً إليه قيمة قبل تمريره."
  },
  {
    "id": "csharp-05-009",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "ما الخاصية الأساسية للـ Parameter من نوع out؟",
    "options": [
      "تُلزم الـ Method بإسناد قيمة إليه قبل أن تنتهي بشكل طبيعي",
      "لا تستطيع الـ Method تعديله",
      "يجب تهيئة المتغير قبل الاستدعاء دائماً",
      "يُستخدم فقط مع string"
    ],
    "answer": 0,
    "explanation": "out مخصص لإخراج قيمة؛ لا يلزم تهيئة المتغير قبل الاستدعاء، لكن الـ Method يجب أن تسند إليه قيمة."
  },
  {
    "id": "csharp-05-010",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "ماذا تعني الكلمة in قبل Parameter؟",
    "options": [
      "يُنسخ دائماً إلى Array",
      "يمرَّر بالمرجع للقراءة فقط ولا يمكن تعديله داخل الـ Method",
      "يصبح Optional Parameter",
      "يمكن تعديله لكن لا يظهر أثره خارجاً"
    ],
    "answer": 1,
    "explanation": "in يمرّر بالمرجع لتجنب النسخ مع منع الإسناد إلى الـ Parameter داخل الـ Method."
  },
  {
    "id": "csharp-05-011",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "أي تعريف يمثل Expression-bodied Method صحيحة؟",
    "options": [
      "int Square(int x) -> x * x;",
      "int Square(int x) = x * x;",
      "int Square(int x) => x * x;",
      "int Square(int x) { => x * x; }"
    ],
    "answer": 2,
    "explanation": "تُستخدم => لتعريف Method بجسم تعبيري واحد، وتكون قيمة التعبير هي القيمة المرجعة."
  },
  {
    "id": "csharp-05-012",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "ما الـ Local Function؟",
    "options": [
      "Method بلا Parameters",
      "Method داخل Class آخر فقط",
      "دالة مجهولة بلا اسم دائماً",
      "Method معرّفة داخل Method أخرى"
    ],
    "answer": 3,
    "explanation": "الـ Local Function تُعرَّف داخل جسم Method أو Constructor ولا تُستدعى إلا من النطاق المحيط بها."
  },
  {
    "id": "csharp-05-013",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "ماذا تفعل عبارة return; داخل Method نوعها void؟",
    "code": "void Check(int x) { if (x < 0) return; Console.WriteLine(x); }",
    "options": [
      "تنهي تنفيذ الـ Method فوراً وتعود للمستدعي",
      "ترجع القيمة 0",
      "تعيد تنفيذ الـ Method من البداية",
      "تسبب خطأ تجميع دائماً"
    ],
    "answer": 0,
    "explanation": "return; دون قيمة تنهي Method من نوع void مبكراً عند تحقق الشرط."
  },
  {
    "id": "csharp-05-014",
    "topic": "Methods and parameters",
    "difficulty": "easy",
    "question": "عند تمرير int بالطريقة العادية دون ref، ماذا تستقبل الـ Method؟",
    "options": [
      "المتغير نفسه فتتغير قيمته حتماً",
      "نسخة من القيمة، فلا يؤثر إسناد جديد داخلها في متغير المستدعي",
      "عنواناً يمكن تعديله بحرية",
      "قيمة null"
    ],
    "answer": 1,
    "explanation": "التمرير الافتراضي بالقيمة ينسخ قيمة الـ int إلى Parameter مستقل."
  },
  {
    "id": "csharp-05-015",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "void Inc(ref int x) { x++; }\nint n = 5;\nInc(ref n);\nConsole.WriteLine(n);",
    "options": [
      "5",
      "0",
      "6",
      "خطأ تجميع"
    ],
    "answer": 2,
    "explanation": "ref يجعل x اسماً آخر للمتغير n نفسه، فتزيد قيمته إلى 6."
  },
  {
    "id": "csharp-05-016",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "bool ok = int.TryParse(\"42\", out int value);\nConsole.WriteLine($\"{ok} {value}\");",
    "options": [
      "False 0",
      "True 0",
      "خطأ تجميع لأن value غير مهيأة",
      "True 42"
    ],
    "answer": 3,
    "explanation": "TryParse ينجح في تحويل النص ويضع 42 في value عبر out، ويمكن إعلان المتغير داخل الاستدعاء."
  },
  {
    "id": "csharp-05-017",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "void Show(string name = \"Sara\", int age = 20) => Console.WriteLine($\"{name} {age}\");\nShow(age: 25);",
    "options": [
      "Sara 25",
      "Sara 20",
      "25 Sara",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "Named Argument يحدد age فقط، فيأخذ name قيمته الافتراضية Sara."
  },
  {
    "id": "csharp-05-018",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "أي Overload سيُستدعى؟",
    "code": "Demo.M(5);\nstatic class Demo {\n  public static void M(int x) => Console.WriteLine(\"int\");\n  public static void M(long x) => Console.WriteLine(\"long\");\n}",
    "options": [
      "long",
      "int",
      "كلاهما",
      "خطأ غموض"
    ],
    "answer": 1,
    "explanation": "القيمة 5 من نوع int، والتطابق التام أفضل من التحويل الضمني إلى long."
  },
  {
    "id": "csharp-05-019",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "int Sum(params int[] values) => values.Sum();\nConsole.WriteLine(Sum());\nConsole.WriteLine(Sum(new[] { 1, 2, 3 }));",
    "options": [
      "خطأ في الاستدعاء الأول",
      "6 ثم 0",
      "0 ثم 6",
      "0 ثم خطأ تجميع"
    ],
    "answer": 2,
    "explanation": "params يقبل صفراً من القيم فينشئ مصفوفة فارغة، ويقبل أيضاً مصفوفة جاهزة مباشرة."
  },
  {
    "id": "csharp-05-020",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "ماذا يحدث عند تجميع الكود؟",
    "code": "void M(in int x) { x = 10; }",
    "options": [
      "يُترجم ويغيّر متغير المستدعي",
      "يُترجم لكن لا يتغير شيء",
      "خطأ وقت تشغيل",
      "خطأ تجميع لأن in Parameter للقراءة فقط"
    ],
    "answer": 3,
    "explanation": "لا يجوز الإسناد إلى in Parameter داخل الـ Method."
  },
  {
    "id": "csharp-05-021",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود الذي يستخدم Ref Return؟",
    "code": "int[] a = { 1, 2 };\nref int Get() => ref a[0];\nGet() = 9;\nConsole.WriteLine(a[0]);",
    "options": [
      "9",
      "1",
      "0",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "ref return يعيد مرجعاً إلى عنصر المصفوفة نفسه، فالإسناد إليه يغيّر العنصر."
  },
  {
    "id": "csharp-05-022",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "int factor = 3;\nint Multiply(int x) => x * factor;\nfactor = 4;\nConsole.WriteLine(Multiply(5));",
    "options": [
      "15",
      "20",
      "12",
      "خطأ تجميع"
    ],
    "answer": 1,
    "explanation": "الـ Local Function تلتقط المتغير factor نفسه، فتقرأ قيمته الحالية 4 عند الاستدعاء."
  },
  {
    "id": "csharp-05-023",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "لماذا يفشل تجميع التعريفين معاً؟",
    "code": "class Demo {\n  int Get() => 1;\n  string Get() => \"one\";\n}",
    "options": [
      "لأن أسماء الـ Methods قصيرة",
      "لأن Expression-bodied ممنوعة مع string",
      "لأن اختلاف نوع الإرجاع وحده لا يكفي للـ Overloading",
      "لأنه يجب استخدام params"
    ],
    "answer": 2,
    "explanation": "توقيع الـ Method للـ Overloading لا يشمل نوع الإرجاع، فالتعريفان متطابقان من حيث الـ Parameters."
  },
  {
    "id": "csharp-05-024",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "أي تعريف يسبب خطأ تجميع؟",
    "options": [
      "void M(int a, int b = 1)",
      "void M(int a = 1, int b = 2)",
      "void M(int a, int b)",
      "void M(int a = 1, int b)"
    ],
    "answer": 3,
    "explanation": "الـ Optional Parameters يجب أن تأتي بعد الـ Required Parameters، باستثناء حالات خاصة مثل params."
  },
  {
    "id": "csharp-05-025",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "ما ترتيب طباعة الحروف عند تنفيذ الكود؟",
    "code": "int Log(string s, int v) { Console.Write(s); return v; }\nvoid M(int a, int b) { }\nM(b: Log(\"B\", 2), a: Log(\"A\", 1));",
    "options": [
      "BA",
      "AB",
      "لا تُطبع حروف",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "تُقيَّم الـ Arguments بالترتيب النصي المكتوب في الاستدعاء، حتى مع Named Arguments."
  },
  {
    "id": "csharp-05-026",
    "topic": "Methods and parameters",
    "difficulty": "medium",
    "question": "أي تعريف Expression-bodied صحيح لـ Method من نوع void؟",
    "options": [
      "void Print() => return Console.WriteLine(\"Hi\");",
      "void Print() => Console.WriteLine(\"Hi\");",
      "void Print() = Console.WriteLine(\"Hi\");",
      "void Print() -> Console.WriteLine(\"Hi\");"
    ],
    "answer": 1,
    "explanation": "يمكن أن يكون جسم void تعبير استدعاء Method، ولا تُستخدم return مع قيمة."
  },
  {
    "id": "csharp-05-027",
    "topic": "Methods and parameters",
    "difficulty": "hard",
    "question": "أي Overload يُختار عند تمرير int؟",
    "code": "Demo.M(5);\nstatic class Demo {\n  public static void M(long x) => Console.WriteLine(\"long\");\n  public static void M(double x) => Console.WriteLine(\"double\");\n}",
    "options": [
      "double",
      "خطأ غموض",
      "long",
      "لا يُختار أي منهما"
    ],
    "answer": 2,
    "explanation": "التحويل من int إلى long أفضل من التحويل إلى double وفق قواعد Better Conversion لأن long يتحول ضمنياً إلى double والعكس غير صحيح."
  },
  {
    "id": "csharp-05-028",
    "topic": "Methods and parameters",
    "difficulty": "hard",
    "question": "أي Overload يُختار في الاستدعاء M(5)؟",
    "code": "Demo.M(5);\nstatic class Demo {\n  public static void M(int x) => Console.WriteLine(\"normal\");\n  public static void M(params int[] x) => Console.WriteLine(\"params\");\n}",
    "options": [
      "params",
      "خطأ غموض",
      "كلاهما بالترتيب",
      "normal"
    ],
    "answer": 3,
    "explanation": "الـ Method القابلة للتطبيق بصورتها العادية Normal Form تُفضَّل على الصورة الموسعة Expanded Form الخاصة بـ params."
  },
  {
    "id": "csharp-05-029",
    "topic": "Methods and parameters",
    "difficulty": "hard",
    "question": "هل يمكن تعريف الـ Overloadين التاليين معاً؟",
    "code": "class Demo {\n  void M(ref int x) { }\n  void M(out int x) { x = 0; }\n}",
    "options": [
      "لا، لا يكفي اختلاف ref وout وحدهما للتمييز بين Overloads",
      "نعم، لأن ref وout مختلفتان تماماً في التوقيع",
      "نعم بشرط اختلاف نوع الإرجاع",
      "نعم إذا كانت إحداهما static"
    ],
    "answer": 0,
    "explanation": "لا يجوز أن تختلف Methods فقط في كون الـ Parameter من نوع ref أو out أو in."
  },
  {
    "id": "csharp-05-030",
    "topic": "Methods and parameters",
    "difficulty": "hard",
    "question": "إذا غيّرت مكتبة قيمة Optional Parameter الافتراضية دون إعادة تجميع المستدعي، ماذا يحدث؟",
    "options": [
      "يستخدم المستدعي القيمة الجديدة تلقائياً دائماً",
      "يستمر في استخدام القيمة القديمة لأنها تُنسخ في موقع الاستدعاء وقت التجميع",
      "يحدث خطأ وقت تشغيل حتماً",
      "تصبح القيمة null"
    ],
    "answer": 1,
    "explanation": "قيم Optional Parameters الافتراضية تُدمج في كود المستدعي عند التجميع، فلا تتحدث إلا بإعادة تجميعه."
  },
  {
    "id": "csharp-05-031",
    "topic": "Methods and parameters",
    "difficulty": "hard",
    "question": "ماذا يحدث عند تجميع الكود؟",
    "code": "int y = 2;\nstatic int Add(int x) => x + y;",
    "options": [
      "يُترجم ويلتقط y",
      "يُترجم وتكون y صفراً",
      "خطأ تجميع لأن static Local Function لا تلتقط متغيرات محيطة",
      "خطأ وقت تشغيل"
    ],
    "answer": 2,
    "explanation": "static Local Function ممنوعة من التقاط المتغيرات المحلية المحيطة بها."
  },
  {
    "id": "csharp-05-032",
    "topic": "Methods and parameters",
    "difficulty": "hard",
    "question": "ما فائدة ref readonly Return؟",
    "options": [
      "إرجاع نسخة قابلة للتعديل دائماً",
      "تحويل نوع الإرجاع إلى string",
      "جعل الـ Method اختيارية الاستدعاء",
      "إرجاع مرجع للقراءة فقط يمنع تعديل القيمة الأصلية عبره"
    ],
    "answer": 3,
    "explanation": "ref readonly يعيد مرجعاً دون نسخ لكنه يمنع الإسناد عبر هذا المرجع."
  },
  {
    "id": "csharp-05-033",
    "topic": "Methods and parameters",
    "difficulty": "hard",
    "question": "لماذا لا يمكن تعريف الـ Methodين معاً؟",
    "code": "class Demo {\n  void M(int[] x) { }\n  void M(params int[] x) { }\n}",
    "options": [
      "لأن توقيعيهما متماثلان فعلياً؛ params لا يغيّر نوع الـ Parameter",
      "لأن params لا تعمل مع int",
      "لأن المصفوفات لا تمرَّر إلى Methods",
      "لأن الاسم M محجوز"
    ],
    "answer": 0,
    "explanation": "في الحالتين نوع الـ Parameter هو int[]، وparams يؤثر في صيغة الاستدعاء لا في تمييز التوقيع."
  },
  {
    "id": "csharp-05-034",
    "topic": "Methods and parameters",
    "difficulty": "hard",
    "question": "أي استدعاء صحيح لـ Method معرّفة كالتالي: int Sum(params int[] values)؟",
    "options": [
      "Sum(values: 1, 2)",
      "Sum(values: new[] { 1, 2 })",
      "Sum(params: 1, 2)",
      "Sum(values = 1, 2)"
    ],
    "answer": 1,
    "explanation": "يمكن استخدام Named Argument مع params عند تمرير المصفوفة نفسها، لا مع الصورة الموسعة ذات القيم المنفصلة."
  },
  {
    "id": "csharp-05-035",
    "topic": "Methods and parameters",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "(int Sum, int Count) Stats() => (10, 2);\nvar (sum, count) = Stats();\nConsole.WriteLine($\"{sum}/{count}\");",
    "options": [
      "2/10",
      "(10, 2)/2",
      "10/2",
      "خطأ تجميع"
    ],
    "answer": 2,
    "explanation": "الـ Method ترجع Tuple بأسماء عناصر، ويمكن تفكيكه Deconstruction إلى متغيرين بالترتيب نفسه."
  },
  {
    "id": "csharp-06-001",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "ما قيمة عناصر مصفوفة int جديدة بطول 3 قبل إسناد أي قيم؟",
    "code": "int[] a = new int[3];",
    "options": [
      "null",
      "قيم عشوائية",
      "1 لكل عنصر",
      "0 لكل عنصر"
    ],
    "answer": 3,
    "explanation": "عناصر المصفوفة تُهيّأ بالقيمة الافتراضية لنوعها، وهي 0 لـ int."
  },
  {
    "id": "csharp-06-002",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "ما فهرس آخر عنصر في مصفوفة طولها Length؟",
    "options": [
      "Length - 1",
      "Length",
      "Length + 1",
      "0 دائماً"
    ],
    "answer": 0,
    "explanation": "الفهرسة تبدأ من صفر، لذلك آخر فهرس صالح هو Length - 1."
  },
  {
    "id": "csharp-06-003",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "أي تعريف ينشئ مصفوفة أعداد صحيحة بقيم ابتدائية؟",
    "options": [
      "int a[] = {1, 2, 3};",
      "int[] a = [1, 2, 3];",
      "array<int> a = (1, 2, 3);",
      "int[] a = new int(1, 2, 3);"
    ],
    "answer": 1,
    "explanation": "صيغة Collection Expression ‏[1, 2, 3] تنشئ مصفوفة في C# الحديثة، كما تصح صيغة الأقواس المعقوفة التقليدية."
  },
  {
    "id": "csharp-06-004",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "ما الميزة الأساسية لـ List<T> مقارنة بالمصفوفة؟",
    "options": [
      "حجمها ثابت دائماً",
      "لا تقبل إلا int",
      "يمكن أن يتغير عدد عناصرها بإضافة عناصر وحذفها",
      "لا يمكن المرور عليها بـ foreach"
    ],
    "answer": 2,
    "explanation": "List<T> مجموعة ديناميكية الحجم تدعم Add وRemove وغيرهما."
  },
  {
    "id": "csharp-06-005",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "أي خاصية تعطي عدد عناصر List<T> الحالية؟",
    "options": [
      "Length",
      "Size",
      "Capacity",
      "Count"
    ],
    "answer": 3,
    "explanation": "Count هو عدد العناصر الفعلية، بينما Capacity سعة التخزين الداخلية وقد تكون أكبر."
  },
  {
    "id": "csharp-06-006",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "ما بنية Dictionary<TKey, TValue>؟",
    "options": [
      "أزواج مفتاح وقيمة مع مفاتيح فريدة",
      "قائمة مرتبة بالفهرس فقط",
      "مصفوفة ثنائية الأبعاد",
      "طابور FIFO"
    ],
    "answer": 0,
    "explanation": "الـ Dictionary يخزن قيمة مرتبطة بمفتاح فريد للبحث السريع بالمفتاح."
  },
  {
    "id": "csharp-06-007",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "ما مبدأ عمل Queue<T>؟",
    "options": [
      "LIFO: الأخير يدخل يخرج أولاً",
      "FIFO: الأول يدخل يخرج أولاً",
      "ترتيب عشوائي",
      "ترتيب تصاعدي تلقائي"
    ],
    "answer": 1,
    "explanation": "الـ Queue طابور يعمل بمبدأ First In, First Out باستخدام Enqueue وDequeue."
  },
  {
    "id": "csharp-06-008",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "ما مبدأ عمل Stack<T>؟",
    "options": [
      "FIFO",
      "بحث بالمفتاح",
      "LIFO: الأخير يدخل يخرج أولاً",
      "فرز تلقائي"
    ],
    "answer": 2,
    "explanation": "الـ Stack يعمل بمبدأ Last In, First Out باستخدام Push وPop."
  },
  {
    "id": "csharp-06-009",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "ماذا يحدث عند محاولة الإسناد إلى متغير foreach نفسه؟",
    "code": "foreach (int x in new[] { 1, 2 }) { x = 5; }",
    "options": [
      "يتغير عنصر المصفوفة",
      "يُترجم دون أي أثر",
      "خطأ وقت تشغيل",
      "خطأ تجميع لأن متغير التكرار للقراءة فقط"
    ],
    "answer": 3,
    "explanation": "متغير التكرار في foreach لا يجوز الإسناد إليه داخل جسم الحلقة."
  },
  {
    "id": "csharp-06-010",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "ما الفرق بين int[,] وint[][]؟",
    "options": [
      "الأولى مصفوفة مستطيلة متعددة الأبعاد والثانية مصفوفة من مصفوفات قد تختلف أطوالها",
      "لا فرق",
      "الأولى List والثانية Dictionary",
      "الثانية لا تقبل int"
    ],
    "answer": 0,
    "explanation": "int[,] مصفوفة ثنائية الأبعاد مستطيلة، أما int[][] فهي Jagged Array كل عنصر فيها مصفوفة مستقلة."
  },
  {
    "id": "csharp-06-011",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "ماذا يعني التعبير a[^1]؟",
    "options": [
      "العنصر الأول",
      "آخر عنصر في المصفوفة",
      "عنصر خارج الحدود دائماً",
      "طول المصفوفة"
    ],
    "answer": 1,
    "explanation": "Index من النهاية ^1 يشير إلى آخر عنصر، لأن العد من النهاية يبدأ من 1."
  },
  {
    "id": "csharp-06-012",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "كم عنصراً يعيد التعبير a[1..3]؟",
    "options": [
      "3 عناصر",
      "عنصر واحد",
      "عنصران: الفهرسان 1 و2",
      "4 عناصر"
    ],
    "answer": 2,
    "explanation": "الـ Range يشمل بداية النطاق ويستبعد نهايته، فيشمل 1 و2 فقط."
  },
  {
    "id": "csharp-06-013",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "ماذا تعيد List<T>.IndexOf عند عدم وجود العنصر؟",
    "options": [
      "0",
      "null",
      "ترمي استثناء دائماً",
      "-1"
    ],
    "answer": 3,
    "explanation": "IndexOf تعيد فهرس أول تطابق أو -1 إذا لم تجد العنصر."
  },
  {
    "id": "csharp-06-014",
    "topic": "Arrays and collections basics",
    "difficulty": "easy",
    "question": "لماذا يُفضَّل Dictionary.TryGetValue عند احتمال غياب المفتاح؟",
    "options": [
      "لأنه يعيد bool ويضع القيمة في out دون رمي استثناء لغياب المفتاح",
      "لأنه يضيف المفتاح تلقائياً",
      "لأنه يرتب المفاتيح",
      "لأنه يحذف القيمة بعد قراءتها"
    ],
    "answer": 0,
    "explanation": "TryGetValue يفحص وجود المفتاح ويسترجع القيمة في عملية واحدة آمنة."
  },
  {
    "id": "csharp-06-015",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "int[] a = { 1, 2 };\nint[] b = a;\nb[0] = 9;\nConsole.WriteLine(a[0]);",
    "options": [
      "1",
      "9",
      "0",
      "خطأ تجميع"
    ],
    "answer": 1,
    "explanation": "المصفوفة Reference Type، فالمتغيران يشيران إلى المصفوفة نفسها والتعديل عبر أحدهما يظهر عبر الآخر."
  },
  {
    "id": "csharp-06-016",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ماذا تفعل List<T>.Remove(value) عند وجود القيمة أكثر من مرة؟",
    "options": [
      "تحذف كل التكرارات",
      "تحذف آخر ظهور وتعيد false",
      "تحذف أول ظهور فقط وتعيد true",
      "ترمي استثناء"
    ],
    "answer": 2,
    "explanation": "Remove تحذف أول عنصر مطابق وتعيد true، وتعيد false إن لم تجده."
  },
  {
    "id": "csharp-06-017",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ماذا يحدث عند قراءة d[\"missing\"] من Dictionary لا يحتوي هذا المفتاح؟",
    "options": [
      "تعيد null دائماً",
      "تعيد القيمة الافتراضية",
      "تضيف المفتاح بقيمة افتراضية",
      "ترمي KeyNotFoundException"
    ],
    "answer": 3,
    "explanation": "قراءة Indexer الـ Dictionary بمفتاح غائب ترمي KeyNotFoundException؛ استخدم TryGetValue للفحص الآمن."
  },
  {
    "id": "csharp-06-018",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ما الفرق بين Queue.Peek وQueue.Dequeue؟",
    "options": [
      "Peek يقرأ العنصر الأمامي دون حذفه وDequeue يقرؤه ويحذفه",
      "Peek يحذف وDequeue لا يحذف",
      "كلاهما يحذف كل العناصر",
      "Peek يضيف عنصراً جديداً"
    ],
    "answer": 0,
    "explanation": "Peek للاطلاع على أول عنصر في الطابور دون إزالته، أما Dequeue فيزيله ويعيده."
  },
  {
    "id": "csharp-06-019",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ماذا يحدث عند استدعاء Pop على Stack فارغ؟",
    "options": [
      "يعيد null دائماً",
      "يرمي InvalidOperationException",
      "يعيد القيمة الافتراضية",
      "ينتظر إضافة عنصر"
    ],
    "answer": 1,
    "explanation": "Pop وPeek على Stack فارغ يرميان InvalidOperationException؛ يمكن استخدام TryPop للفحص الآمن."
  },
  {
    "id": "csharp-06-020",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "int[][] a = { new[] { 1, 2 }, new[] { 3 } };\nConsole.WriteLine($\"{a.Length} {a[0].Length} {a[1].Length}\");",
    "options": [
      "3 2 1",
      "2 1 2",
      "2 2 1",
      "خطأ تجميع"
    ],
    "answer": 2,
    "explanation": "المصفوفة الخارجية فيها مصفوفتان داخليتان طولاهما 2 و1 على الترتيب."
  },
  {
    "id": "csharp-06-021",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "int[] a = { 1, 2, 3, 4 };\nint[] b = a[1..3];\nb[0] = 9;\nConsole.WriteLine($\"{a[1]} {b[0]}\");",
    "options": [
      "9 9",
      "2 2",
      "خطأ تجميع",
      "2 9"
    ],
    "answer": 3,
    "explanation": "أخذ Range من مصفوفة ينشئ مصفوفة جديدة منسوخة العناصر، فتعديلها لا يغيّر الأصلية."
  },
  {
    "id": "csharp-06-022",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ماذا تفعل List<T>.Insert(0, item)؟",
    "options": [
      "تدرج العنصر في البداية وتزيح العناصر الحالية لليمين",
      "تستبدل العنصر الأول",
      "تضيف العنصر في النهاية",
      "تحذف العنصر الأول"
    ],
    "answer": 0,
    "explanation": "Insert تدرج في الفهرس المحدد وتزيح العناصر التالية، فيزيد Count بمقدار واحد."
  },
  {
    "id": "csharp-06-023",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ماذا يحدث عند إضافة عنصر إلى List أثناء المرور عليها بـ foreach؟",
    "code": "var list = new List<int> { 1, 2 };\nforeach (int x in list) list.Add(3);",
    "options": [
      "تعمل الحلقة حتى تنتهي العناصر الجديدة أيضاً",
      "يرمي InvalidOperationException لأن المجموعة تغيّرت أثناء التكرار",
      "تتوقف الحلقة بصمت",
      "خطأ تجميع"
    ],
    "answer": 1,
    "explanation": "تعديل المجموعة أثناء التكرار عليها يبطل الـ Enumerator ويرمي استثناء عند الخطوة التالية."
  },
  {
    "id": "csharp-06-024",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "int[] a = { 3, 1, 2 };\nArray.Sort(a);\nConsole.WriteLine(string.Join(\",\", a));",
    "options": [
      "3,1,2",
      "3,2,1",
      "1,2,3",
      "خطأ تجميع"
    ],
    "answer": 2,
    "explanation": "Array.Sort يفرز المصفوفة نفسها في مكانها تصاعدياً افتراضياً."
  },
  {
    "id": "csharp-06-025",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ما الفرق بين Dictionary.Add والإسناد عبر Indexer عند وجود المفتاح؟",
    "options": [
      "كلاهما يستبدل القيمة",
      "Add يستبدل والـ Indexer يرمي استثناء",
      "كلاهما يحذف المفتاح",
      "Add يرمي ArgumentException والـ Indexer يستبدل القيمة الموجودة"
    ],
    "answer": 3,
    "explanation": "Add يشترط مفتاحاً جديداً، أما d[key] = value فيضيف أو يستبدل."
  },
  {
    "id": "csharp-06-026",
    "topic": "Arrays and collections basics",
    "difficulty": "medium",
    "question": "ماذا يحدث عند تنفيذ a[^0] لمصفوفة غير فارغة؟",
    "options": [
      "يرمي IndexOutOfRangeException",
      "يعيد آخر عنصر",
      "يعيد أول عنصر",
      "يعيد طول المصفوفة"
    ],
    "answer": 0,
    "explanation": "^0 يقابل الموضع بعد آخر عنصر أي Length، فهو خارج حدود الفهرسة الصالحة."
  },
  {
    "id": "csharp-06-027",
    "topic": "Arrays and collections basics",
    "difficulty": "hard",
    "question": "ماذا تعيد List<T>.RemoveAll(predicate)؟",
    "options": [
      "القائمة بعد الحذف",
      "عدد العناصر المحذوفة",
      "أول عنصر محذوف",
      "bool فقط"
    ],
    "answer": 1,
    "explanation": "RemoveAll تحذف كل العناصر المحققة للشرط وتعيد عدد ما حُذف."
  },
  {
    "id": "csharp-06-028",
    "topic": "Arrays and collections basics",
    "difficulty": "hard",
    "question": "عند استخدام Class مخصص كمفتاح Dictionary، ما المطلوب لعمل البحث بشكل صحيح؟",
    "options": [
      "أن يكون له Constructor بلا Parameters فقط",
      "أن يكون static",
      "تجاوز Equals وGetHashCode باتساق بحيث تتساوى المفاتيح المتكافئة في الـ Hash",
      "أن يرث من List"
    ],
    "answer": 2,
    "explanation": "الـ Dictionary يستخدم GetHashCode لتحديد الموضع وEquals للمقارنة، فيجب أن يكونا متسقين."
  },
  {
    "id": "csharp-06-029",
    "topic": "Arrays and collections basics",
    "difficulty": "hard",
    "question": "ماذا يحدث عند تنفيذ الكود؟",
    "code": "object[] a = new string[2];\na[0] = 5;",
    "options": [
      "يُترجم ويعمل لأن a من نوع object[]",
      "خطأ تجميع",
      "يحوّل 5 إلى string تلقائياً",
      "يرمي ArrayTypeMismatchException وقت التشغيل"
    ],
    "answer": 3,
    "explanation": "بسبب Array Covariance يُسمح بالإسناد تجميعياً، لكن المصفوفة الفعلية string[] فترفض int وقت التشغيل."
  },
  {
    "id": "csharp-06-030",
    "topic": "Arrays and collections basics",
    "difficulty": "hard",
    "question": "لماذا تُفضَّل List<int> على ArrayList للأعداد الصحيحة؟",
    "options": [
      "لأن List<int> آمنة نوعياً وتتجنب Boxing وUnboxing",
      "لأن ArrayList أسرع دائماً",
      "لأن ArrayList لا تقبل int",
      "لأن List<int> حجمها ثابت"
    ],
    "answer": 0,
    "explanation": "Generics توفر Type Safety وتمنع تحويل int إلى object وبالعكس عند التخزين والاسترجاع."
  },
  {
    "id": "csharp-06-031",
    "topic": "Arrays and collections basics",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "int[] a = { 1, 2, 3, 4, 5 };\nConsole.WriteLine(string.Join(\",\", a[1..^1]));",
    "options": [
      "1,2,3,4",
      "2,3,4",
      "2,3,4,5",
      "1,5"
    ],
    "answer": 1,
    "explanation": "النطاق يبدأ من الفهرس 1 وينتهي قبل آخر عنصر ^1، فيشمل 2 و3 و4."
  },
  {
    "id": "csharp-06-032",
    "topic": "Arrays and collections basics",
    "difficulty": "hard",
    "question": "ما شرط استخدام List<T>.BinarySearch بشكل صحيح؟",
    "options": [
      "أن تكون القائمة فارغة",
      "أن تحتوي عناصر فريدة فقط",
      "أن تكون القائمة مفرزة وفق المقارن المستخدم",
      "أن يكون نوعها string"
    ],
    "answer": 2,
    "explanation": "البحث الثنائي يفترض ترتيباً مسبقاً؛ على قائمة غير مفرزة قد يعيد نتيجة خاطئة."
  },
  {
    "id": "csharp-06-033",
    "topic": "Arrays and collections basics",
    "difficulty": "hard",
    "question": "ماذا يفعل Dictionary.TryAdd عند وجود المفتاح مسبقاً؟",
    "options": [
      "يستبدل القيمة ويعيد true",
      "يرمي ArgumentException",
      "يحذف المفتاح",
      "لا يغيّر القيمة الموجودة ويعيد false"
    ],
    "answer": 3,
    "explanation": "TryAdd يضيف فقط إن غاب المفتاح، وإلا يعيد false دون تعديل."
  },
  {
    "id": "csharp-06-034",
    "topic": "Arrays and collections basics",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "int[] a = { 1, 2 };\nint[] b = a;\nArray.Resize(ref a, 3);\nConsole.WriteLine($\"{a.Length} {b.Length} {a[2]}\");",
    "options": [
      "3 2 0",
      "3 3 0",
      "2 2 0",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "Resize ينشئ مصفوفة جديدة ويسندها إلى a، فتبقى b مشيرة إلى القديمة، والعنصر الجديد قيمته الافتراضية 0."
  },
  {
    "id": "csharp-06-035",
    "topic": "Arrays and collections basics",
    "difficulty": "hard",
    "question": "ما الشرط لاستخدام Collection Initializer مع نوع مخصص؟",
    "options": [
      "أن يرث من Array",
      "أن يطبّق IEnumerable وأن يملك Method باسم Add مناسبة",
      "أن يكون له Indexer فقط",
      "أن يكون sealed"
    ],
    "answer": 1,
    "explanation": "صيغة { ... } تتحول إلى استدعاءات Add متكررة، وتتطلب تطبيق IEnumerable."
  },
  {
    "id": "csharp-07-001",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "ما معنى أن string في C# غير قابل للتعديل Immutable؟",
    "code": "string s = \"abc\";\nstring t = s.ToUpper();",
    "options": [
      "لا يمكن إنشاء string جديد منه",
      "لا يمكن قراءة حروفه",
      "أي عملية تعديل تنشئ string جديداً ولا تغيّر الأصلي",
      "طوله ثابت عند 10"
    ],
    "answer": 2,
    "explanation": "Methods مثل ToUpper وReplace تعيد string جديداً وتبقى النسخة الأصلية كما هي."
  },
  {
    "id": "csharp-07-002",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "ماذا تعطي خاصية Length في string؟",
    "options": [
      "عدد الكلمات",
      "عدد البايتات في ملف",
      "آخر فهرس فقط",
      "عدد وحدات char في النص"
    ],
    "answer": 3,
    "explanation": "Length يعيد عدد عناصر char أي وحدات UTF-16 في النص."
  },
  {
    "id": "csharp-07-003",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "أي صيغة String Interpolation صحيحة؟",
    "options": [
      "$\"Hello {name}\"",
      "\"Hello {name}\"",
      "@\"Hello {name}\"",
      "#\"Hello {name}\""
    ],
    "answer": 0,
    "explanation": "علامة $ قبل النص تفعّل Interpolation فيُستبدل {name} بقيمة المتغير."
  },
  {
    "id": "csharp-07-004",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "ما ناتج \"a\" + \"b\"؟",
    "options": [
      "\"a b\"",
      "\"ab\"",
      "خطأ تجميع",
      "\"a+b\""
    ],
    "answer": 1,
    "explanation": "عامل + مع string يجمع النصين Concatenation دون فاصل."
  },
  {
    "id": "csharp-07-005",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "لماذا نستخدم StringBuilder عند بناء نص بتعديلات كثيرة؟",
    "code": "var sb = new StringBuilder();\nsb.Append(\"a\").Append(\"b\");",
    "options": [
      "لأنه يفرز النص",
      "لأنه يحوّل النص إلى أرقام",
      "لأنه قابل للتعديل في مكانه دون إنشاء string جديد عند كل إضافة",
      "لأنه يمنع Interpolation"
    ],
    "answer": 2,
    "explanation": "StringBuilder يعدّل مخزناً داخلياً قابلاً للتغيير، وهو أكفأ من جمع strings متكرر في حلقة."
  },
  {
    "id": "csharp-07-006",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "ماذا تفعل s.ToUpper()؟",
    "options": [
      "تعدّل s نفسه إلى أحرف كبيرة",
      "تحذف الأحرف الصغيرة",
      "تعيد طول النص",
      "تعيد string جديداً بأحرف كبيرة"
    ],
    "answer": 3,
    "explanation": "بسبب Immutability تعيد ToUpper نسخة جديدة ولا تغيّر الأصلية."
  },
  {
    "id": "csharp-07-007",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "ماذا تعيد s.IndexOf('z') إذا لم يوجد الحرف؟",
    "options": [
      "-1",
      "0",
      "null",
      "ترمي استثناء"
    ],
    "answer": 0,
    "explanation": "IndexOf تعيد فهرس أول ظهور أو -1 عند عدم العثور."
  },
  {
    "id": "csharp-07-008",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "ماذا تعني s.Substring(2, 3)؟",
    "options": [
      "تبدأ من الفهرس 3 وتأخذ حرفين",
      "تبدأ من الفهرس 2 وتأخذ 3 أحرف",
      "تحذف أول حرفين فقط من الأصلية",
      "تعيد الأحرف من 2 إلى 3 شاملة الطرفين بعدد 2"
    ],
    "answer": 1,
    "explanation": "المعامل الأول فهرس البداية والثاني عدد الأحرف المطلوبة."
  },
  {
    "id": "csharp-07-009",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "ما الفرق بين string.Empty وnull؟",
    "options": [
      "لا فرق",
      "null طوله صفر دائماً",
      "string.Empty نص طوله صفر، وnull تعني عدم وجود كائن string",
      "string.Empty يرمي استثناء عند قراءة Length"
    ],
    "answer": 2,
    "explanation": "قراءة Length على string.Empty تعطي 0، أما على null فترمي NullReferenceException."
  },
  {
    "id": "csharp-07-010",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "أي إسناد صحيح لنوع char؟",
    "options": [
      "char c = \"A\";",
      "char c = A;",
      "char c = 'AB';",
      "char c = 'A';"
    ],
    "answer": 3,
    "explanation": "char يمثل حرفاً واحداً ويُكتب بين علامتي اقتباس مفردتين."
  },
  {
    "id": "csharp-07-011",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "ما فائدة Verbatim String مثل @\"C:\\folder\"؟",
    "options": [
      "تعامل الشرطة المائلة العكسية كحرف عادي دون Escape",
      "تفعّل Interpolation",
      "تحوّل النص إلى مسار مطلق تلقائياً",
      "تمنع وجود مسافات"
    ],
    "answer": 0,
    "explanation": "في Verbatim String لا تُفسَّر تسلسلات Escape، فتُكتب المسارات كما هي."
  },
  {
    "id": "csharp-07-012",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "هل s.Contains(\"A\") حساسة لحالة الأحرف افتراضياً؟",
    "code": "bool found = \"Sara\".Contains(\"A\");",
    "options": [
      "لا، تتجاهل الحالة دائماً",
      "نعم، المقارنة الافتراضية Ordinal حساسة للحالة",
      "تعتمد على طول النص",
      "ترمي استثناء مع الأحرف الكبيرة"
    ],
    "answer": 1,
    "explanation": "Contains دون StringComparison تستخدم مقارنة Ordinal حساسة لحالة الأحرف."
  },
  {
    "id": "csharp-07-013",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "ماذا تفعل Trim()؟",
    "code": "string s = \"  hi  \".Trim();",
    "options": [
      "تحذف كل المسافات داخل النص",
      "تحذف أول حرف فقط",
      "تحذف المسافات البيضاء من الطرفين وتعبد نسخة جديدة",
      "تقسم النص إلى كلمات"
    ],
    "answer": 2,
    "explanation": "Trim تزيل White Space من بداية النص ونهايته دون المساس بالداخل."
  },
  {
    "id": "csharp-07-014",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "ماذا تعيد \"a,b,c\".Split(',')؟",
    "options": [
      "string واحداً هو abc",
      "عدد الفواصل",
      "قائمة أعداد",
      "مصفوفة string فيها a وb وc"
    ],
    "answer": 3,
    "explanation": "Split تقسم النص عند الفاصل وتعيد string[] بالأجزاء."
  },
  {
    "id": "csharp-07-015",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "easy",
    "question": "ما ناتج string.Join(\"-\", new[] { \"a\", \"b\" })؟",
    "options": [
      "\"a-b\"",
      "\"ab\"",
      "\"-ab-\"",
      "خطأ تجميع"
    ],
    "answer": 0,
    "explanation": "Join يضع الفاصل بين العناصر فقط، لا في البداية أو النهاية."
  },
  {
    "id": "csharp-07-016",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "string s = \"abc\";\ns.ToUpper();\nConsole.WriteLine(s);",
    "options": [
      "ABC",
      "abc",
      "Abc",
      "خطأ تجميع"
    ],
    "answer": 1,
    "explanation": "نتيجة ToUpper لم تُسند إلى متغير، وs الأصلية لا تتغير لأن string Immutable."
  },
  {
    "id": "csharp-07-017",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "double price = 3.5;\nConsole.WriteLine($\"{price:F2}\");",
    "options": [
      "3.5",
      "F2",
      "3.50",
      "$3.50"
    ],
    "answer": 2,
    "explanation": "محدد التنسيق F2 يعرض الرقم بمنزلتين عشريتين ثابتتين."
  },
  {
    "id": "csharp-07-018",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "ماذا يعني {name,-10} في Interpolation؟",
    "options": [
      "يقتطع الاسم إلى 10 أحرف",
      "يحاذيه لليمين داخل عرض 10",
      "يحذف 10 أحرف منه",
      "يحاذي الاسم لليسار داخل عرض 10 أحرف"
    ],
    "answer": 3,
    "explanation": "العرض السالب يعني محاذاة لليسار مع حشو بمسافات حتى عرض 10 إن كان أقصر."
  },
  {
    "id": "csharp-07-019",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "ما الفرق بين StringBuilder.Append وAppendLine؟",
    "options": [
      "AppendLine يضيف سطراً جديداً بعد النص",
      "Append يضيف سطراً جديداً قبله",
      "لا فرق",
      "AppendLine يحذف النص السابق"
    ],
    "answer": 0,
    "explanation": "AppendLine يضيف النص ثم علامة نهاية السطر الحالية في البيئة."
  },
  {
    "id": "csharp-07-020",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "كيف يقارن عامل == بين نصين في C#؟",
    "options": [
      "يقارن المرجعين فقط دائماً",
      "يقارن القيمتين النصيتين لأن العامل مُعرَّف خصيصاً لـ string",
      "يقارن الطولين فقط",
      "لا يجوز استخدامه مع string"
    ],
    "answer": 1,
    "explanation": "لـ string تعريف خاص لعامل == يقارن المحتوى لا هوية الكائن."
  },
  {
    "id": "csharp-07-021",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "أي تعبير يقارن نصين متجاهلاً حالة الأحرف بشكل صريح وآمن؟",
    "options": [
      "a == b.ToLower()",
      "a.Contains(b)",
      "string.Equals(a, b, StringComparison.OrdinalIgnoreCase)",
      "a.Length == b.Length"
    ],
    "answer": 2,
    "explanation": "StringComparison.OrdinalIgnoreCase يحدد قواعد المقارنة صراحة دون إنشاء نسخ محوّلة."
  },
  {
    "id": "csharp-07-022",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "ما ناتج \"aaa\".Replace(\"a\", \"b\")؟",
    "options": [
      "\"baa\"",
      "\"aaa\"",
      "\"b\"",
      "\"bbb\""
    ],
    "answer": 3,
    "explanation": "Replace يستبدل كل ظهورات النص القديم ويعيد string جديداً."
  },
  {
    "id": "csharp-07-023",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "لماذا يُفضَّل تمرير StringComparison.Ordinal إلى StartsWith عند فحص بادئة برمجية ثابتة؟",
    "options": [
      "لأنه يجعل المقارنة حرفية مستقلة عن ثقافة Culture الحالية",
      "لأنه يترجم النص",
      "لأنه يتجاهل حالة الأحرف دائماً",
      "لأنه أسرع في كل الحالات حتماً"
    ],
    "answer": 0,
    "explanation": "Ordinal يقارن وحدات char مباشرة دون قواعد لغوية قد تختلف باختلاف الثقافة."
  },
  {
    "id": "csharp-07-024",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "كيف نطبع قوسين معقوفين حرفيين داخل Interpolated String؟",
    "code": "Console.WriteLine($\"{{value}}\");",
    "options": [
      "يطبع value فقط",
      "يطبع {value} حرفياً",
      "خطأ تجميع",
      "يطبع {{value}}"
    ],
    "answer": 1,
    "explanation": "مضاعفة القوسين {{ و}} تهرب منهما فتُطبع نسخة واحدة حرفية."
  },
  {
    "id": "csharp-07-025",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "ماذا تفعل StringBuilder.Clear()؟",
    "options": [
      "تحذف الكائن من الذاكرة",
      "تضيف مسافات",
      "تجعل طول المحتوى صفراً مع بقاء الكائن قابلاً لإعادة الاستخدام",
      "تحوّله إلى string"
    ],
    "answer": 2,
    "explanation": "Clear يفرغ المحتوى الحالي فيصبح Length صفراً ويمكن البناء من جديد."
  },
  {
    "id": "csharp-07-026",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "ماذا يحدث عند تنفيذ \"abc\".Substring(5)؟",
    "options": [
      "يعيد نصاً فارغاً",
      "يعيد abc",
      "يعيد الحرف الأخير",
      "يرمي ArgumentOutOfRangeException"
    ],
    "answer": 3,
    "explanation": "فهرس البداية أكبر من طول النص، فيرمي Substring استثناء."
  },
  {
    "id": "csharp-07-027",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "string? s = null;\nConsole.WriteLine(\"x\" + s + \"y\");",
    "options": [
      "xy",
      "خطأ وقت تشغيل",
      "xnull y",
      "x y"
    ],
    "answer": 0,
    "explanation": "في جمع النصوص يُعامل null كنص فارغ، فالناتج xy."
  },
  {
    "id": "csharp-07-028",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "medium",
    "question": "ما ناتج \"7\".PadLeft(3, '0')؟",
    "options": [
      "\"700\"",
      "\"007\"",
      "\"070\"",
      "\"7\""
    ],
    "answer": 1,
    "explanation": "PadLeft يحشو من اليسار حتى يبلغ الطول الكلي 3."
  },
  {
    "id": "csharp-07-029",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "hard",
    "question": "لماذا قد تكون Length لإيموجي واحد أكبر من 1؟",
    "options": [
      "لأن Length يعد البايتات في UTF-8",
      "لأن الإيموجي يُخزن كصورة",
      "لأن بعض الرموز تُمثَّل بزوج Surrogate من وحدتي UTF-16",
      "لأن Length يضيف حرف نهاية دائماً"
    ],
    "answer": 2,
    "explanation": "string مكوّن من وحدات UTF-16، والرموز خارج النطاق الأساسي تحتاج وحدتين لتمثيلها."
  },
  {
    "id": "csharp-07-030",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "var sb = new StringBuilder(\"abc\");\nsb.Insert(1, \"X\").Remove(3, 1);\nConsole.WriteLine(sb.ToString());",
    "options": [
      "aXbc",
      "abX",
      "Xabc",
      "aXb"
    ],
    "answer": 3,
    "explanation": "Insert يجعل النص aXbc ثم Remove عند الفهرس 3 يحذف c فيبقى aXb."
  },
  {
    "id": "csharp-07-031",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "hard",
    "question": "لماذا تحتاج العبارة الشرطية داخل Interpolation إلى أقواس هنا؟",
    "code": "int x = 1;\nConsole.WriteLine($\"{(x > 0 ? \"pos\" : \"neg\")}\");",
    "options": [
      "لأن النقطتين الرأسيتين قد تُفسَّران بداية محدد تنسيق Format، والأقواس تحسم التعبير",
      "لأن ? ممنوعة في النصوص",
      "لأن x من نوع int",
      "لأن Interpolation لا يقبل string"
    ],
    "answer": 0,
    "explanation": "داخل {} النقطتان الرأسيتان تفصلان التعبير عن التنسيق، فتُغلَّف العبارة الشرطية بأقواس."
  },
  {
    "id": "csharp-07-032",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "hard",
    "question": "أي صيغتين صحيحتان لنص Verbatim مع Interpolation؟",
    "options": [
      "#@\"...\" و@#\"...\"",
      "$@\"...\" و@$\"...\"",
      "$$\"...\" فقط",
      "@\"...\" وحدها تكفي للـ Interpolation"
    ],
    "answer": 1,
    "explanation": "يمكن كتابة $ قبل @ أو بعدها، وكلتاهما تجمعان Verbatim مع Interpolation."
  },
  {
    "id": "csharp-07-033",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "hard",
    "question": "ما ميزة Raw String Literal بثلاث علامات اقتباس في C# الحديثة؟",
    "options": [
      "يحوّل النص إلى أرقام",
      "يمنع Interpolation نهائياً",
      "يسمح بكتابة علامات اقتباس ونص متعدد الأسطر دون Escape متكرر",
      "يجعل النص قابلاً للتعديل"
    ],
    "answer": 2,
    "explanation": "النص الخام المحاط بثلاث علامات أو أكثر يسهّل تضمين الاقتباسات والمحتوى متعدد الأسطر كما هو."
  },
  {
    "id": "csharp-07-034",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "hard",
    "question": "ما الفرق الجوهري بين CompareOrdinal والمقارنة المعتمدة على Culture؟",
    "options": [
      "لا فرق",
      "Ordinal يتجاهل الحالة دائماً",
      "Culture يقارن الطول فقط",
      "Ordinal يقارن قيم وحدات char، وCulture يطبق قواعد ترتيب لغوية"
    ],
    "answer": 3,
    "explanation": "الترتيب اللغوي قد يختلف عن ترتيب قيم الأحرف الرقمية، فيُختار الأسلوب حسب الغرض."
  },
  {
    "id": "csharp-07-035",
    "topic": "Strings, StringBuilder and interpolation",
    "difficulty": "hard",
    "question": "لماذا لا يُعتمد على ReferenceEquals لمقارنة محتوى نصين منشأين وقت التشغيل؟",
    "options": [
      "لأن نصين متساويين في المحتوى قد يكونا كائنين مختلفين، فتُستخدم == أو Equals",
      "لأن ReferenceEquals لا تعمل مع string",
      "لأن النصوص لا تُخزن في الذاكرة",
      "لأن ReferenceEquals تقارن الطول فقط"
    ],
    "answer": 0,
    "explanation": "تساوي المحتوى لا يعني وحدة الكائن؛ المقارنة القيمية هي الصحيحة للنصوص."
  },
  {
    "id": "csharp-08-001",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما العلاقة بين Class وObject؟",
    "code": "var p = new Person();\nclass Person { public string Name; }",
    "options": [
      "الـ Class نسخة من الـ Object",
      "الـ Class مخطط يعرّف البيانات والسلوك والـ Object نسخة منشأة منه",
      "هما الشيء نفسه دائماً",
      "الـ Object يعرّف الـ Class وقت التشغيل"
    ],
    "answer": 1,
    "explanation": "الـ Class تعريف أو قالب، وكل Object كائن مستقل منشأ من هذا القالب."
  },
  {
    "id": "csharp-08-002",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ماذا تفعل الكلمة new عند إنشاء كائن؟",
    "options": [
      "تنسخ Class إلى ملف جديد",
      "تحذف الكائن القديم",
      "تنشئ كائناً جديداً وتستدعي Constructor مناسباً",
      "تجعل الكائن static"
    ],
    "answer": 2,
    "explanation": "new تخصص كائناً جديداً وتهيئه باستدعاء الـ Constructor المطابق للـ Arguments."
  },
  {
    "id": "csharp-08-003",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين Field وProperty؟",
    "options": [
      "الـ Property لا يمكن قراءتها",
      "الـ Field يكون static دائماً",
      "لا فرق بينهما",
      "الـ Field متغير مخزن داخل الكائن والـ Property واجهة وصول عبر get وset"
    ],
    "answer": 3,
    "explanation": "الـ Field يخزن البيانات، أما الـ Property فتتحكم في الوصول إليها وقد تحتوي منطقاً."
  },
  {
    "id": "csharp-08-004",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما صفة Constructor الصحيحة؟",
    "options": [
      "اسمه مطابق لاسم الـ Class ولا يُكتب له نوع إرجاع",
      "له نوع إرجاع void صريح",
      "يجب أن يكون static دائماً",
      "يُستدعى باسم مختلف عن الـ Class"
    ],
    "answer": 0,
    "explanation": "الـ Constructor يحمل اسم الـ Class نفسه ولا يعلن نوع إرجاع، حتى void."
  },
  {
    "id": "csharp-08-005",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "متى يوفر المترجم Default Constructor بلا Parameters؟",
    "options": [
      "دائماً حتى مع وجود Constructors أخرى",
      "فقط إذا لم يُعرَّف أي Constructor في الـ Class",
      "فقط إذا كان الـ Class static",
      "فقط إذا وُجدت Properties"
    ],
    "answer": 1,
    "explanation": "بمجرد تعريف Constructor بParameters لا يضيف المترجم واحداً بلا Parameters تلقائياً."
  },
  {
    "id": "csharp-08-006",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "إلى ماذا تشير this داخل Instance Method؟",
    "options": [
      "إلى الـ Class نفسه كنوع",
      "إلى أول كائن أُنشئ",
      "إلى الكائن الحالي الذي استُدعيت الـ Method عليه",
      "إلى المتغير المحلي الأقرب دائماً"
    ],
    "answer": 2,
    "explanation": "this مرجع إلى الكائن الحالي، وتفيد في تمييز Fields عن Parameters متطابقة الأسماء."
  },
  {
    "id": "csharp-08-007",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما أثر جعل Field من نوع private؟",
    "code": "class Account { private decimal balance; }",
    "options": [
      "يمكن الوصول إليه من أي مكان",
      "يصبح ثابتاً لا يتغير",
      "يُحذف عند إنشاء الكائن",
      "لا يمكن الوصول إليه إلا من داخل الـ Class نفسه"
    ],
    "answer": 3,
    "explanation": "private يحقق Encapsulation بحصر الوصول المباشر داخل الـ Class المعرّف."
  },
  {
    "id": "csharp-08-008",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما الـ Auto-Property في التعريف التالي؟",
    "code": "public string Name { get; set; }",
    "options": [
      "Property بمخزن خلفي يولّده المترجم تلقائياً",
      "Field من نوع string",
      "Method ترجع string",
      "Constructor مختصر"
    ],
    "answer": 0,
    "explanation": "المترجم ينشئ Backing Field مخفياً للـ Auto-Property دون كتابته يدوياً."
  },
  {
    "id": "csharp-08-009",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "أي صيغة Object Initializer صحيحة؟",
    "options": [
      "var p = new Person(Name: \"Sara\") { };",
      "var p = new Person { Name = \"Sara\" };",
      "var p = Person { Name = \"Sara\" };",
      "var p = new Person[Name = \"Sara\"];"
    ],
    "answer": 1,
    "explanation": "بعد استدعاء الـ Constructor يمكن إسناد Properties القابلة للكتابة داخل أقواس معقوفة."
  },
  {
    "id": "csharp-08-010",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "إلى ماذا ينتمي static Member؟",
    "code": "class Counter { public static int Total; }",
    "options": [
      "إلى كل كائن نسخة مستقلة",
      "إلى أول كائن فقط",
      "إلى الـ Class نفسه ويُشار إليه باسم الـ Class",
      "إلى الـ Method المستدعية"
    ],
    "answer": 2,
    "explanation": "الـ static Member مشترك على مستوى النوع لا على مستوى الكائنات المنفردة."
  },
  {
    "id": "csharp-08-011",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "كيف تُستدعى Instance Method اسمها Print على كائن p؟",
    "options": [
      "Person.Print() دائماً",
      "Print(p) حتماً",
      "new Print(p)",
      "p.Print()"
    ],
    "answer": 3,
    "explanation": "الـ Instance Method تعمل على كائن محدد فتُستدعى عبر مرجع إليه."
  },
  {
    "id": "csharp-08-012",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ماذا يعني أن متغيراً من نوع Class قيمته null؟",
    "options": [
      "لا يشير إلى أي كائن",
      "يشير إلى كائن فارغ الحقول",
      "يشير إلى الـ Class نفسه",
      "قيمته صفر من نوع int"
    ],
    "answer": 0,
    "explanation": "null تعني غياب المرجع إلى كائن، ومحاولة استخدام أعضاء عبره ترمي NullReferenceException."
  },
  {
    "id": "csharp-08-013",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما الفرق بين Parameterless Constructor وParameterized Constructor؟",
    "options": [
      "الأول static والثاني private دائماً",
      "الأول بلا Parameters والثاني يستقبل قيماً لتهيئة الكائن",
      "لا يمكن وجودهما معاً",
      "الثاني يرجع قيمة"
    ],
    "answer": 1,
    "explanation": "يمكن تعريف أكثر من Constructor بتواقيع مختلفة Overloading لطرق تهيئة متعددة."
  },
  {
    "id": "csharp-08-014",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "أين يمكن إسناد قيمة إلى readonly Field؟",
    "options": [
      "في أي Method لاحقاً",
      "عبر Object Initializer دائماً",
      "عند تعريفه أو داخل Constructor فقط",
      "لا يمكن إسناده أبداً"
    ],
    "answer": 2,
    "explanation": "readonly يُسند عند الإعلان أو في الـ Constructor ثم يثبت بعد إنشاء الكائن."
  },
  {
    "id": "csharp-08-015",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما صفة const Field؟",
    "code": "class MathInfo { public const double Pi = 3.14159; }",
    "options": [
      "قيمته تُحدد وقت التشغيل لكل كائن",
      "يمكن تعديله في الـ Constructor",
      "يجب أن يكون private",
      "قيمته ثابتة وقت التجميع وينتمي إلى النوع ضمنياً"
    ],
    "answer": 3,
    "explanation": "const ثابت Compile-time ويُعامل كعضو static ضمنياً فلا يُكتب معه static."
  },
  {
    "id": "csharp-08-016",
    "topic": "Classes, objects and constructors",
    "difficulty": "easy",
    "question": "ماذا يحدث عند إسناد مرجع كائن إلى متغير آخر من النوع نفسه؟",
    "options": [
      "يشير المتغيران إلى الكائن نفسه",
      "يُنسخ الكائن كاملاً تلقائياً",
      "يُنشأ كائن فارغ جديد",
      "يُحذف الكائن الأصلي"
    ],
    "answer": 0,
    "explanation": "الـ Classes أنواع مرجعية Reference Types، فالإسناد ينسخ المرجع لا الكائن."
  },
  {
    "id": "csharp-08-017",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "Console.WriteLine(new Person().Name);\nclass Person {\n  public string Name;\n  public Person() : this(\"Unknown\") { }\n  public Person(string name) { Name = name; }\n}",
    "options": [
      "نص فارغ",
      "Unknown",
      "null",
      "خطأ تجميع"
    ],
    "answer": 1,
    "explanation": "Constructor Chaining عبر this(...) يستدعي الـ Constructor الآخر الذي يهيئ Name."
  },
  {
    "id": "csharp-08-018",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "لماذا تُستخدم Property مع Backing Field بدل Field عام؟",
    "options": [
      "لأن Fields ممنوعة في Classes",
      "لجعل القيمة static",
      "للسماح بالتحقق Validation أو منطق عند القراءة والكتابة",
      "لمنع إنشاء الكائنات"
    ],
    "answer": 2,
    "explanation": "الـ Property نقطة تحكم تتيح فرض قواعد على القيم وحماية حالة الكائن."
  },
  {
    "id": "csharp-08-019",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما خاصية init-only Property؟",
    "code": "public string Name { get; init; }",
    "options": [
      "يمكن تعديلها في أي وقت",
      "لا يمكن إسنادها أبداً",
      "تُسند فقط من static Methods",
      "تُسند عند إنشاء الكائن فقط ثم تصبح للقراءة"
    ],
    "answer": 3,
    "explanation": "init يسمح بالإسناد أثناء التهيئة في Constructor أو Object Initializer فقط."
  },
  {
    "id": "csharp-08-020",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ماذا تفرض الكلمة required على Property؟",
    "options": [
      "أن يهيئها منشئ الكائن وإلا حدث خطأ تجميع",
      "أن تكون static",
      "أن تكون private",
      "أن تُحذف بعد الاستخدام"
    ],
    "answer": 0,
    "explanation": "required تلزم المستدعي بإسناد الـ Property عند إنشاء الكائن ما لم يضمنها Constructor موسوم مناسب."
  },
  {
    "id": "csharp-08-021",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما صفة Static Constructor؟",
    "options": [
      "يُستدعى يدوياً لكل كائن",
      "بلا Parameters وبلا Access Modifier ويعمل مرة واحدة لتهيئة النوع",
      "يرجع قيمة من نوع الـ Class",
      "يُعرَّف داخل Method"
    ],
    "answer": 1,
    "explanation": "الـ Static Constructor يهيئ الأعضاء static مرة واحدة قبل أول استخدام للنوع."
  },
  {
    "id": "csharp-08-022",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما أثر جعل الـ Constructor الوحيد private؟",
    "options": [
      "يجعل الـ Class abstract",
      "يمنع تعريف Properties",
      "يمنع إنشاء كائنات من خارج الـ Class بالطريقة المباشرة",
      "يجعل كل الأعضاء static"
    ],
    "answer": 2,
    "explanation": "يُستخدم ذلك مع Factory Methods أو نمط Singleton للتحكم في الإنشاء."
  },
  {
    "id": "csharp-08-023",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما الفرق الجوهري بين const وreadonly؟",
    "options": [
      "لا فرق",
      "readonly يجب أن يكون string",
      "const يُسند في الـ Constructor فقط",
      "const قيمة تجميعية ثابتة، وreadonly قد تُحدد وقت التشغيل في الـ Constructor"
    ],
    "answer": 3,
    "explanation": "readonly يسمح بقيمة مختلفة لكل كائن تُحدد عند إنشائه ثم تثبت."
  },
  {
    "id": "csharp-08-024",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "هل الصيغة التالية صحيحة إذا كان للـ Class Constructor بمعامل واحد؟",
    "code": "var p = new Person(\"Sara\") { Age = 20 };",
    "options": [
      "نعم، يعمل الـ Initializer بعد استدعاء الـ Constructor ذي المعامل",
      "لا، Object Initializer يشترط دائماً Constructor بلا Parameters",
      "لا، لأن Age يجب أن تمرر كمعامل",
      "نعم بشرط أن تكون Age static"
    ],
    "answer": 0,
    "explanation": "Object Initializer يمكن أن يتبع أي Constructor، فيسند Properties القابلة للكتابة بعد التهيئة."
  },
  {
    "id": "csharp-08-025",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "أين يمكن إسناد Get-only Auto-Property؟",
    "code": "public int Id { get; }",
    "options": [
      "في أي Method",
      "عند تعريفها أو داخل Constructor فقط",
      "عبر Object Initializer",
      "لا يمكن إسنادها مطلقاً"
    ],
    "answer": 1,
    "explanation": "الـ Get-only Auto-Property تُهيّأ عند الإعلان أو في الـ Constructor ثم تثبت."
  },
  {
    "id": "csharp-08-026",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ترتيب التنفيذ عند إنشاء كائن له Field Initializer وConstructor Body؟",
    "options": [
      "جسم الـ Constructor أولاً دائماً",
      "بترتيب أبجدي",
      "مهيئات الـ Fields بترتيبها النصي ثم جسم الـ Constructor",
      "لا تُنفذ المهيئات إلا عند أول قراءة"
    ],
    "answer": 2,
    "explanation": "تُنفذ Field Initializers بترتيب ظهورها قبل جسم الـ Constructor المنفذ فعلياً."
  },
  {
    "id": "csharp-08-027",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "عند تسلسل Constructors عبر this(...)، كم مرة تُنفذ Field Initializers؟",
    "options": [
      "مرة لكل Constructor في السلسلة",
      "لا تُنفذ أبداً",
      "مرتين دائماً",
      "مرة واحدة فقط قبل الـ Constructor الأساسي المستدعى"
    ],
    "answer": 3,
    "explanation": "المهيئات تُدمج في الـ Constructor الذي لا يستدعي this(...) فلا تتكرر مع التسلسل."
  },
  {
    "id": "csharp-08-028",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ماذا يحقق تعريف Property كالتالي: public int Balance { get; private set; }؟",
    "options": [
      "يسمح بالقراءة خارجياً ويحصر التعديل داخل الـ Class",
      "يمنع قراءة Balance خارجياً",
      "يجعل Balance ثابتاً",
      "يجعله static"
    ],
    "answer": 0,
    "explanation": "private set يحمي Invariant الكائن فلا يعدّل الرصيد إلا منطق الـ Class نفسه."
  },
  {
    "id": "csharp-08-029",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "ماذا يحدث عند محاولة الوصول إلى Instance Field من static Method دون كائن؟",
    "options": [
      "يُترجم ويستخدم كائناً افتراضياً",
      "خطأ تجميع لأن لا يوجد this أو كائن محدد",
      "يعيد القيمة الافتراضية",
      "ينشئ كائناً تلقائياً"
    ],
    "answer": 1,
    "explanation": "الـ static Method لا ترتبط بكائن، فيجب تمرير كائن للوصول إلى أعضائه غير الـ static."
  },
  {
    "id": "csharp-08-030",
    "topic": "Classes, objects and constructors",
    "difficulty": "medium",
    "question": "أي Constructor يُستدعى عند كتابة new Person(\"Sara\")؟",
    "code": "class Person {\n  public Person() { }\n  public Person(string name) { }\n}",
    "options": [
      "الذي بلا Parameters",
      "كلاهما بالترتيب",
      "الذي يستقبل string",
      "لا أحد، خطأ غموض"
    ],
    "answer": 2,
    "explanation": "يُختار الـ Constructor المطابق لأنواع الـ Arguments كما في Overload Resolution."
  },
  {
    "id": "csharp-08-031",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "في Primary Constructor لClass في C# الحديثة، ما صفة الـ Parameters؟",
    "code": "class Person(string name) {\n  public string Name => name;\n}",
    "options": [
      "متاحة فقط داخل أقواس التعريف ولا تُستخدم في الأعضاء",
      "تصبح Properties عامة تلقائياً كما في record",
      "يجب أن تكون static",
      "متاحة في أعضاء الكائن وتُلتقط عند الحاجة كحالة مخزنة"
    ],
    "answer": 3,
    "explanation": "في Class عادي لا تتحول Parameters تلقائياً إلى Properties، لكنها متاحة داخل جسم النوع وتُلتقط إذا استخدمتها الأعضاء."
  },
  {
    "id": "csharp-08-032",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما فائدة السمة SetsRequiredMembers على Constructor؟",
    "options": [
      "تخبر المترجم أن الـ Constructor يهيئ الأعضاء required فلا يلزم المستدعي إسنادها",
      "تجعل كل الأعضاء required",
      "تمنع إنشاء الكائن",
      "تحول الـ Class إلى record"
    ],
    "answer": 0,
    "explanation": "بها يتحمل الـ Constructor مسؤولية تهيئة required Members فيُعفى موقع الإنشاء من إسنادها."
  },
  {
    "id": "csharp-08-033",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما ترتيب تهيئة static Fields ذات المهيئات؟",
    "options": [
      "بترتيب أبجدي",
      "بالترتيب النصي لظهورها في التعريف",
      "عشوائياً",
      "عند أول قراءة لكل واحد على حدة دائماً"
    ],
    "answer": 1,
    "explanation": "مهيئات static Fields تُنفذ بترتيبها النصي ضمن تهيئة النوع، لذا يهم اعتماد بعضها على بعض."
  },
  {
    "id": "csharp-08-034",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "لماذا يُعد استدعاء virtual Method من Constructor ممارسة خطرة؟",
    "options": [
      "لأنه ممنوع تجميعياً دائماً",
      "لأنه يجعل الكائن static",
      "لأن تنفيذ الـ Derived Class قد يعمل قبل اكتمال تهيئة حقوله",
      "لأنه يمنع إنشاء الكائن"
    ],
    "answer": 2,
    "explanation": "قد يُستدعى تجاوز Derived قبل تنفيذ جسم Constructor الخاص به، فتكون حالته غير مهيأة بعد."
  },
  {
    "id": "csharp-08-035",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "كيف تقارن == بين كائنين من Class عادي لم يعرّف عامل مساواة خاصاً؟",
    "options": [
      "تقارن كل الحقول",
      "تقارن الأسماء فقط",
      "ترمي استثناء",
      "تقارن المرجعين: هل يشيران إلى الكائن نفسه"
    ],
    "answer": 3,
    "explanation": "للكائنات المرجعية الافتراضية المساواة بهوية الكائن ما لم يُتجاوز Equals أو يُعرَّف العامل."
  },
  {
    "id": "csharp-08-036",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ماذا تعني Shallow Copy لكائن يحتوي مرجعاً إلى List؟",
    "options": [
      "يُنسخ المرجع نفسه فتتشارك النسختان القائمة ذاتها",
      "تُنسخ القائمة وعناصرها بعمق",
      "تُحذف القائمة من النسخة",
      "تصبح القائمة ثابتة"
    ],
    "answer": 0,
    "explanation": "النسخ السطحي ينسخ قيم الحقول كما هي، والحقول المرجعية تشير إلى الكائنات نفسها."
  },
  {
    "id": "csharp-08-037",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما فائدة partial Class؟",
    "options": [
      "إنشاء نصف كائن",
      "تقسيم تعريف الـ Class الواحد على أكثر من ملف أو موضع",
      "جعل نصف الأعضاء static",
      "منع الوراثة"
    ],
    "answer": 1,
    "explanation": "partial يسمح بتوزيع تعريف النوع الواحد، وهو شائع مع الكود المولّد تلقائياً."
  },
  {
    "id": "csharp-08-038",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما علاقة Nested Class بأعضاء الـ Outer Class الخاصة؟",
    "options": [
      "لا تستطيع الوصول إليها أبداً",
      "تصبح وريثة له تلقائياً",
      "تستطيع الوصول إلى الأعضاء private عبر كائن من الـ Outer Class",
      "تشاركه الكائن نفسه دائماً"
    ],
    "answer": 2,
    "explanation": "النوع المتداخل داخل نطاق الـ Outer فيستطيع الوصول إلى أعضائه الخاصة عند توفر كائن."
  },
  {
    "id": "csharp-08-039",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ماذا تعني الكلمة sealed قبل Class؟",
    "options": [
      "لا يمكن إنشاء كائنات منه",
      "كل أعضائه private",
      "لا يمكن تعديل حقوله",
      "لا يمكن الوراثة منه"
    ],
    "answer": 3,
    "explanation": "sealed يمنع اشتقاق Classes أخرى من هذا الـ Class مع بقاء إنشاء كائناته ممكناً."
  },
  {
    "id": "csharp-08-040",
    "topic": "Classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما صفة abstract Class؟",
    "options": [
      "لا يُنشأ منه كائن مباشرة ويُستخدم أساساً للوراثة وقد يفرض أعضاء مجردة",
      "يُنشأ منه كائن مباشرة بـ new",
      "كل أعضائه static حتماً",
      "لا يمكن أن يحتوي Constructors"
    ],
    "answer": 0,
    "explanation": "الـ abstract Class قالب ناقص يُستكمل في Derived Class، فلا يُستنسخ مباشرة."
  },
  {
    "id": "csharp-09-001",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "ما الصيغة الصحيحة لتعريف auto-property قابلة للقراءة والكتابة باسم Age من نوع int؟",
    "options": [
      "public int Age { get; set; }",
      "public int Age() { get; set; }",
      "public int Age { read; write; }",
      "public property int Age;"
    ],
    "answer": 0,
    "explanation": "صيغة auto-property هي نوع ثم اسم ثم accessorان get وset داخل قوسين، ويولّد المترجم backing field مخفياً."
  },
  {
    "id": "csharp-09-002",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "ماذا يعني وجود private set في property عامة؟",
    "options": [
      "الكتابة عامة والقراءة خاصة",
      "القراءة عامة والكتابة مقصورة على النوع المعرِّف نفسه",
      "لا يمكن تعيين القيمة حتى داخل الصنف",
      "القراءة والكتابة كلتاهما خاصتان"
    ],
    "answer": 1,
    "explanation": "يمكن تقييد accessor واحد بوصول أضيق من الآخر، فتبقى القراءة public بينما لا يكتب إلا كود الصنف نفسه."
  },
  {
    "id": "csharp-09-003",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "ما الغرض من init accessor في property؟",
    "options": [
      "تحويل property إلى static",
      "السماح بالتعيين مرة واحدة في كل method",
      "السماح بالتعيين أثناء إنشاء الكائن فقط لا بعده",
      "منع القراءة قبل أول تعيين"
    ],
    "answer": 2,
    "explanation": "init يسمح بالتعيين في object initializer أو constructor، وبعد اكتمال الإنشاء تصبح القيمة غير قابلة للتعيين من الخارج."
  },
  {
    "id": "csharp-09-004",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "في computed property مثل public double Area => Width * Height; متى تُحسب القيمة؟",
    "options": [
      "مرة واحدة عند تعريف الصنف",
      "عند أول تعيين فقط ثم تُخزَّن تلقائياً",
      "عند استدعاء constructor فقط",
      "عند كل قراءة للـproperty"
    ],
    "answer": 3,
    "explanation": "لا يوجد backing field هنا؛ جسم get يُنفَّذ عند كل قراءة فيعكس القيم الحالية للحقول المعتمدة عليها."
  },
  {
    "id": "csharp-09-005",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "لماذا نستخدم backing field صريحاً بدل auto-property أحياناً؟",
    "options": [
      "لتنفيذ منطق مثل التحقق أو التحويل داخل get أو set",
      "لجعل property قابلة للوراثة",
      "لأن backing field يلغي الحاجة إلى get",
      "لأن auto-property لا تعمل مع الأنواع المرجعية"
    ],
    "answer": 0,
    "explanation": "عند الحاجة إلى validation أو إشعار أو حساب إضافي نحتاج حقلاً صريحاً يخزّن القيمة ويتحكم accessorان في الوصول إليه."
  },
  {
    "id": "csharp-09-006",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "أي تعريف يجعل كائنات الصنف قابلة للفهرسة بصيغة obj[2]؟",
    "options": [
      "public indexer int[int index] { get; }",
      "public int this[int index] { get { return _items[index]; } }",
      "public int Item[int index] { get; }",
      "public int this(int index) { return _items[index]; }"
    ],
    "answer": 1,
    "explanation": "indexer يُعرَّف بالكلمة this متبوعة بقائمة معاملات بين قوسين مربعين، ولا يحمل اسماً مستقلاً."
  },
  {
    "id": "csharp-09-007",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "ماذا تفرض كلمة required على property في C# 11 وما بعده؟",
    "options": [
      "يجب أن تكون قيمتها غير null دائماً وقت التشغيل",
      "لا يجوز قراءتها قبل تعيينها في أي method",
      "يجب تعيينها عند إنشاء الكائن ما لم يعلن constructor أنه يعيّنها",
      "تصبح تلقائياً init-only"
    ],
    "answer": 2,
    "explanation": "required التزام وقت التجميع: على منشئ الكائن تعيين العضو في object initializer، أو يستخدم constructor موسوماً بـSetsRequiredMembers."
  },
  {
    "id": "csharp-09-008",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "ما قيمة Name بعد إنشاء الكائن في الكود التالي؟",
    "code": "class Person { public string Name { get; set; } = \"Sara\"; } var p = new Person();",
    "options": [
      "سلسلة فارغة",
      "خطأ تجميع لأن auto-property لا تقبل مهيئاً",
      "null",
      "\"Sara\""
    ],
    "answer": 3,
    "explanation": "auto-property تقبل initializer يعيّن backing field عند إنشاء الكائن قبل جسم constructor."
  },
  {
    "id": "csharp-09-009",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "أين يجوز تعيين get-only auto-property مثل public int Id { get; }؟",
    "options": [
      "في constructor الصنف المعرِّف أو في initializer الخاص بها",
      "لا يجوز تعيينها إطلاقاً",
      "في أي method داخل الصنف",
      "في object initializer من الخارج"
    ],
    "answer": 0,
    "explanation": "get-only auto-property قابلة للتعيين في constructor أو بمُهيئ، وبعدها لا يوجد setter."
  },
  {
    "id": "csharp-09-010",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "أي صيغة صحيحة لتعريف property للقراءة فقط بجسم تعبيري؟",
    "options": [
      "public int Double => { return _value * 2; }",
      "public int Double => _value * 2;",
      "public int Double() => _value * 2;",
      "public int Double { => _value * 2; }"
    ],
    "answer": 1,
    "explanation": "expression-bodied property تستخدم => متبوعة بتعبير، أما وجود قوسين بعد الاسم فيجعلها method."
  },
  {
    "id": "csharp-09-011",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "ما خاصية static property مقارنة بـinstance property؟",
    "options": [
      "تُخزَّن داخل كل كائن على حدة",
      "لا تُقرأ إلا من constructor",
      "قيمتها واحدة مشتركة على مستوى النوع لا لكل كائن",
      "لا يمكن أن يكون لها setter"
    ],
    "answer": 2,
    "explanation": "العضو static ينتمي إلى النوع نفسه، فيشارك جميع الكائنات القيمة نفسها ويُصل إليه باسم الصنف."
  },
  {
    "id": "csharp-09-012",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "أي قاعدة تحكم accessibility الخاصة بـaccessor داخل property؟",
    "options": [
      "لا يجوز تقييد accessor واحد فقط",
      "يجب أن تطابق accessibility الـproperty دائماً",
      "يجوز أن تكون أوسع إذا كان الآخر أضيق",
      "لا يجوز أن تكون أوسع من accessibility الـproperty نفسها"
    ],
    "answer": 3,
    "explanation": "يمكن تضييق accessor واحد كأن يكون set خاصاً، لكن لا يمكن جعله أوسع وصولاً من الـproperty ذاتها."
  },
  {
    "id": "csharp-09-013",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "كيف تحقق property مبدأ encapsulation في صنف يمثل حساباً مصرفياً؟",
    "options": [
      "تخفي الحقل وتفرض قواعد على القيم المقبولة عند الكتابة",
      "تجعل الحقل public لسهولة الوصول",
      "تمنع إنشاء أكثر من كائن واحد",
      "تحوّل القيم تلقائياً إلى أنواع آمنة"
    ],
    "answer": 0,
    "explanation": "إخفاء الحقل خلف property يتيح فرض invariant مثل عدم سلبية الرصيد بدل السماح بكتابة مباشرة غير مضبوطة."
  },
  {
    "id": "csharp-09-014",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "easy",
    "question": "هل يجوز تعريف indexerين في الصنف نفسه أحدهما this[int] والآخر this[string]؟",
    "options": [
      "نعم بشرط أن يختلف نوع الإرجاع فقط",
      "نعم، فهما overloadان يختلفان بنوع المعامل",
      "لا، لأن اسم indexer واحد دائماً",
      "لا، لأن indexer لا يقبل overload"
    ],
    "answer": 1,
    "explanation": "indexer يقبل overloading بحسب أنواع معاملاته وعددها، مثل methods تماماً، ولا يكفي اختلاف نوع الإرجاع وحده."
  },
  {
    "id": "csharp-09-015",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "medium",
    "question": "ما قيمة Age بعد تنفيذ الكود التالي؟",
    "code": "class Person { private int _age; public int Age { get => _age; set => _age = value < 0 ? 0 : value; } } var p = new Person { Age = -5 }; Console.WriteLine(p.Age);",
    "options": [
      "يُرمى استثناء عند التعيين",
      "-5",
      "0",
      "5"
    ],
    "answer": 2,
    "explanation": "setter يقصّ القيم السالبة إلى صفر، لذا تُخزَّن 0 رغم أن القيمة المُسندة -5."
  },
  {
    "id": "csharp-09-016",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "medium",
    "question": "في نمط lazy initialization التالي، كم مرة تُستدعى Load عند قراءة Data ثلاث مرات إذا أعادت قيمة غير null؟",
    "code": "private string? _cache; public string Data => _cache ??= Load();",
    "options": [
      "ثلاث مرات",
      "لا مرة لأن القيمة تُحسب عند التعريف",
      "مرتين",
      "مرة واحدة"
    ],
    "answer": 3,
    "explanation": "عامل ??= يعيّن نتيجة Load في الحقل عند أول قراءة فقط، والقراءات التالية تجد الحقل غير null فتعيده مباشرة."
  },
  {
    "id": "csharp-09-017",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "medium",
    "question": "أي سطر يسبب خطأ تجميع في الكود التالي؟",
    "code": "class Point { public int X { get; init; } } var p = new Point { X = 1 }; p.X = 2; Console.WriteLine(p.X);",
    "options": [
      "p.X = 2;",
      "التعيين داخل object initializer",
      "Console.WriteLine(p.X);",
      "تعريف X بـinit"
    ],
    "answer": 0,
    "explanation": "init يسمح بالتعيين أثناء الإنشاء فقط، والتعيين اللاحق عبر p.X مرفوض وقت التجميع."
  },
  {
    "id": "csharp-09-018",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "medium",
    "question": "ماذا تعلن السمة [SetsRequiredMembers] على constructor؟",
    "options": [
      "أن الأعضاء required تُعيَّن بقيم افتراضية تلقائياً",
      "أن هذا constructor يعيّن جميع الأعضاء required فلا يُطلب تعيينها في object initializer",
      "أن جميع الأعضاء required أصبحت اختيارية نهائياً",
      "أن constructor لا يقبل معاملات"
    ],
    "answer": 1,
    "explanation": "السمة وعد للمترجم بأن constructor يهيئ الأعضاء required، فيُعفى مستدعيه من تعيينها في object initializer."
  },
  {
    "id": "csharp-09-019",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "medium",
    "question": "لماذا يفشل تمرير property بالمرجع مثل void Inc(ref int x) ثم Inc(ref person.Age)؟",
    "options": [
      "لأن ref لا يعمل مع int",
      "لأن Age يجب أن تكون static",
      "لأن property ليست variable بل استدعاء accessorين",
      "لأن تمرير ref يتطلب init accessor"
    ],
    "answer": 2,
    "explanation": "property لا تمثل موقع تخزين مباشراً يمكن أخذ مرجعه، لذا لا تُمرَّر بـref أو out ما لم تكن ref-returning."
  },
  {
    "id": "csharp-09-020",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "class Grid { private int[,] _a = { {1,2}, {3,4} }; public int this[int r, int c] => _a[r, c]; } var g = new Grid(); Console.WriteLine(g[1, 0]);",
    "options": [
      "4",
      "1",
      "2",
      "3"
    ],
    "answer": 3,
    "explanation": "indexer يقبل أكثر من معامل، والعنصر في الصف 1 والعمود 0 هو 3."
  },
  {
    "id": "csharp-09-021",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "medium",
    "question": "في نمط INotifyPropertyChanged، لماذا يفحص setter المساواة قبل التعيين والإشعار؟",
    "options": [
      "لمنع إشعارات وهمية عند تعيين القيمة نفسها وتجنب حلقات تحديث",
      "لأن المقارنة تفعّل backing field",
      "لأن التعيين المتكرر يسبب خطأ تجميع",
      "لتحويل property إلى readonly"
    ],
    "answer": 0,
    "explanation": "إذا لم تتغير القيمة فعلاً فلا معنى لإطلاق PropertyChanged، والفحص يمنع تحديثات زائدة وحلقات محتملة."
  },
  {
    "id": "csharp-09-022",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "class A { public int Value => 1; } class B : A { public new int Value => 2; } A x = new B(); Console.WriteLine(x.Value);",
    "options": [
      "2",
      "1",
      "خطأ تجميع بسبب new",
      "0"
    ],
    "answer": 1,
    "explanation": "كلمة new تخفي عضو القاعدة دون override، والوصول عبر مرجع من نوع A يختار عضو A لأن الربط بحسب النوع الظاهر."
  },
  {
    "id": "csharp-09-023",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "class A { public virtual int Value => 1; } class B : A { public override int Value => 2; } A x = new B(); Console.WriteLine(x.Value);",
    "options": [
      "خطأ تجميع لأن property لا تكون virtual",
      "0",
      "2",
      "1"
    ],
    "answer": 2,
    "explanation": "property قابلة لأن تكون virtual وأن تُعاد كتابتها بـoverride، فيُختار تنفيذ B وقت التشغيل."
  },
  {
    "id": "csharp-09-024",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "medium",
    "question": "أي تنفيذ داخل class C : I يفي بعقد الواجهة interface I { int X { get; set; } }؟",
    "options": [
      "public int X;",
      "public int X { get; }",
      "private int X { get; set; }",
      "public int X { get; set; }"
    ],
    "answer": 3,
    "explanation": "تنفيذ عضو الواجهة ضمنياً يجب أن يكون public وأن يوفر accessorين المطلوبين كليهما، والحقل وحده لا يفي بعقد property."
  },
  {
    "id": "csharp-09-025",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "hard",
    "question": "ما قيمة Value بعد إنشاء B في الكود التالي؟",
    "code": "class A { protected A() { Value = 5; } public virtual int Value { get; set; } } class B : A { private int _v = 10; public override int Value { get => _v; set => _v = value + _v; } } Console.WriteLine(new B().Value);",
    "options": [
      "15",
      "5",
      "10",
      "0"
    ],
    "answer": 0,
    "explanation": "مهيئات حقول الصنف المشتق تعمل قبل جسم constructor القاعدة، فيكون _v مساوياً 10 حين يستدعي constructor القاعدة setter المُعاد كتابته فيضيف 5."
  },
  {
    "id": "csharp-09-026",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "hard",
    "question": "ما ناتج الكود التالي؟",
    "code": "class Box { private int[] _a = { 1, 2 }; public ref int this[int i] => ref _a[i]; } var b = new Box(); ref int x = ref b[0]; x = 9; Console.WriteLine(b[0]);",
    "options": [
      "خطأ تجميع لأن indexer بلا set",
      "9",
      "2",
      "1"
    ],
    "answer": 1,
    "explanation": "ref-returning indexer يعيد مرجعاً إلى العنصر نفسه، فالتعيين عبر x يعدّل المصفوفة الداخلية مباشرة."
  },
  {
    "id": "csharp-09-027",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "hard",
    "question": "هل يجوز أن يعيد override لـproperty نوعاً مشتقاً من نوع إرجاع القاعدة، مثل object في القاعدة وstring في المشتق؟",
    "options": [
      "لا، إلا إذا كانت القاعدة interface",
      "لا، يجب تطابق نوع الإرجاع حرفياً دائماً",
      "نعم، منذ C# 9 بفضل covariant return types",
      "نعم بشرط أن تكون property من نوع static"
    ],
    "answer": 2,
    "explanation": "covariant return types تسمح بأن يكون نوع إرجاع override مشتقاً من نوع إرجاع العضو الأصلي في methods وproperties وindexers."
  },
  {
    "id": "csharp-09-028",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "hard",
    "question": "كيف يُصل إلى X في الكود التالي؟",
    "code": "interface I { int X { get; } } class C : I { int I.X => 3; } var c = new C();",
    "options": [
      "عبر c.X مباشرة",
      "عبر C.X",
      "لا يمكن الوصول إليه إطلاقاً",
      "عبر ((I)c).X فقط"
    ],
    "answer": 3,
    "explanation": "explicit interface implementation لا يظهر على نوع الصنف نفسه، بل يُصل إليه عبر مرجع من نوع الواجهة."
  },
  {
    "id": "csharp-09-029",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "hard",
    "question": "صنف B يرث A، ولكليهما عضو required خاص به. ما المطلوب عند إنشاء B بـobject initializer؟",
    "options": [
      "تعيين العضوين required الموروث والخاص بـB معاً",
      "تعيين عضو A فقط",
      "لا شيء لأن required لا تُورث",
      "تعيين عضو B فقط لأن الموروث يُهيأ تلقائياً"
    ],
    "answer": 0,
    "explanation": "الأعضاء required الموروثة تبقى مطلوبة، فيجب تعيين أعضاء القاعدة والمشتق جميعاً ما لم يعفِ constructor موسوم بـSetsRequiredMembers."
  },
  {
    "id": "csharp-09-030",
    "topic": "Properties, indexers and encapsulation",
    "difficulty": "hard",
    "question": "أي عملية مرفوضة في الكود التالي؟",
    "code": "class C { private int _x = 4; public ref readonly int X => ref _x; } var c = new C(); ref readonly int r = ref c.X;",
    "options": [
      "تعريف X أصلاً",
      "التعيين r = 5;",
      "قراءة r",
      "أخذ المرجع ref c.X"
    ],
    "answer": 1,
    "explanation": "ref readonly يعيد مرجعاً للقراءة فقط يتجنب النسخ، لكنه يمنع الكتابة عبره."
  },
  {
    "id": "csharp-10-001",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما صيغة جعل Dog يرث من Animal؟",
    "options": [
      "class Dog extends Animal { }",
      "class Dog inherits Animal { }",
      "class Dog : Animal { }",
      "class Dog -> Animal { }"
    ],
    "answer": 2,
    "explanation": "في C# توضع النقطتان الرأسيتان بعد اسم الصنف متبوعتين باسم الصنف القاعدة أو الواجهات."
  },
  {
    "id": "csharp-10-002",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "كم صنفاً قاعدة مباشراً يمكن أن يرث منه صنف واحد، وكم واجهة يمكن أن ينفذ؟",
    "options": [
      "عدد غير محدود من الأصناف وواجهة واحدة",
      "صنف واحد وواجهة واحدة فقط",
      "صنفان قاعدة وواجهة واحدة",
      "صنف قاعدة واحد وعدد غير محدود من الواجهات"
    ],
    "answer": 3,
    "explanation": "C# تسمح بوراثة صنف واحد فقط لكن بتنفيذ واجهات متعددة في الوقت نفسه."
  },
  {
    "id": "csharp-10-003",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ماذا تعني كلمة virtual على method في الصنف القاعدة؟",
    "options": [
      "يجوز للصنف المشتق إعادة كتابتها بـoverride ويُختار التنفيذ وقت التشغيل",
      "تصبح method خاصة بالمشتق",
      "لا يجوز استدعاؤها إلا من الصنف المشتق",
      "تُنفَّذ فقط عند إنشاء الكائن"
    ],
    "answer": 0,
    "explanation": "virtual تفتح باب إعادة الكتابة، والاستدعاء عبر مرجع القاعدة يصل إلى تنفيذ النوع الفعلي للكائن."
  },
  {
    "id": "csharp-10-004",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما شرط override الأساسي بالنسبة إلى توقيع العضو الأصلي؟",
    "options": [
      "اسم مختلف ومعاملات مختلفة",
      "نفس الاسم والمعاملات مع نوع إرجاع متوافق",
      "معاملات أقل دائماً",
      "أن يكون العضو الأصلي private"
    ],
    "answer": 1,
    "explanation": "override يجب أن يطابق توقيع العضو virtual أو abstract الأصلي، مع سماح محدود بنوع إرجاع مشتق منذ C# 9."
  },
  {
    "id": "csharp-10-005",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ماذا يحدث عند محاولة إنشاء كائن مباشرة من abstract class؟",
    "options": [
      "يُنشأ كائن من أول صنف مشتق",
      "يُرمى استثناء وقت التشغيل فقط",
      "خطأ تجميع",
      "يُنشأ كائن بقيم افتراضية"
    ],
    "answer": 2,
    "explanation": "abstract class لا يُبنى منه كائن مباشرة؛ يُستخدم قاعدة لأصناف مشتقة ملموسة."
  },
  {
    "id": "csharp-10-006",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما خاصية abstract method؟",
    "options": [
      "تُنفَّذ مرة واحدة عند تعريفها",
      "لها جسم فارغ تلقائياً",
      "لا توجد إلا داخل interface",
      "بلا جسم، وعلى المشتق الملموس تنفيذها بـoverride"
    ],
    "answer": 3,
    "explanation": "abstract method إعلان بلا تنفيذ داخل abstract class، ويلتزم أول مشتق ملموس بتقديم التنفيذ."
  },
  {
    "id": "csharp-10-007",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما دور interface في التصميم؟",
    "options": [
      "تعريف عقد من الأعضاء يلتزم المنفِّذ بتوفيرها",
      "تخزين حالة مشتركة بين الكائنات",
      "منع الوراثة من صنف معين",
      "استبدال constructor الصنف"
    ],
    "answer": 0,
    "explanation": "الواجهة تحدد ما يجب أن يقدمه النوع من أعضاء دون فرض كيفية التنفيذ أو حالة داخلية."
  },
  {
    "id": "csharp-10-008",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ماذا تمنع كلمة sealed على class؟",
    "options": [
      "تنفيذه للواجهات",
      "الوراثة منه",
      "تعريف methods داخله",
      "إنشاء كائنات منه"
    ],
    "answer": 1,
    "explanation": "sealed class لا يمكن أن يكون قاعدة لصنف آخر، لكن إنشاء كائنات منه وتنفيذه واجهات يبقى جائزاً."
  },
  {
    "id": "csharp-10-009",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "كيف يستدعي constructor مشتق constructor القاعدة ذا المعاملات؟",
    "options": [
      "لا يمكن استدعاؤه إلا تلقائياً",
      "بكتابة base(args); كأول سطر في الجسم",
      "بكتابة : base(args) بعد قائمة معاملاته",
      "باستدعاء اسم الصنف القاعدة كـmethod"
    ],
    "answer": 2,
    "explanation": "صيغة constructor initializer هي : base(...) وتعمل قبل جسم constructor المشتق."
  },
  {
    "id": "csharp-10-010",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ماذا يختبر العامل is في تعبير مثل obj is Dog؟",
    "options": [
      "هل النوع المعلن للمتغير هو Dog حصراً",
      "هل obj غير null فقط",
      "هل Dog يرث من نوع obj",
      "هل النوع الفعلي وقت التشغيل متوافق مع Dog"
    ],
    "answer": 3,
    "explanation": "is يفحص النوع الفعلي للكائن وقت التشغيل ويشمل الأنواع المشتقة والواجهات المنفذة."
  },
  {
    "id": "csharp-10-011",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ماذا تعيد as عند فشل التحويل إلى نوع مرجعي؟",
    "options": [
      "null دون رمي استثناء",
      "كائناً جديداً من النوع الهدف",
      "القيمة الافتراضية للنوع الأصلي",
      "استثناء InvalidCastException"
    ],
    "answer": 0,
    "explanation": "as تحويل آمن يعيد null عند عدم التوافق بدل رمي استثناء كما يفعل cast الصريح."
  },
  {
    "id": "csharp-10-012",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "في polymorphism، ما الذي يحدد الأعضاء المتاحة وقت التجميع وما الذي يحدد تنفيذ virtual وقت التشغيل؟",
    "options": [
      "اسم المتغير يحدد التنفيذ",
      "النوع الظاهر للمرجع يحدد الأعضاء، والنوع الفعلي للكائن يحدد التنفيذ",
      "النوع الفعلي يحدد كليهما",
      "النوع الظاهر يحدد كليهما"
    ],
    "answer": 1,
    "explanation": "المترجم يرى أعضاء النوع المعلن، بينما إرسال virtual يتبع نوع الكائن الحقيقي."
  },
  {
    "id": "csharp-10-013",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "من يستطيع الوصول إلى عضو protected في صنف قاعدة؟",
    "options": [
      "أي كود في التجميع نفسه",
      "الصنف نفسه فقط",
      "الصنف نفسه والأصناف المشتقة منه",
      "أي صنف ينفذ واجهة مشتركة"
    ],
    "answer": 2,
    "explanation": "protected يتيح الوصول داخل النوع المعرِّف وللأنواع المشتقة منه."
  },
  {
    "id": "csharp-10-014",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ما المقصود بـdefault interface method؟",
    "options": [
      "constructor افتراضي للواجهة",
      "method خاصة لا يراها المنفِّذ",
      "method تُستدعى تلقائياً عند إنشاء الكائن",
      "method داخل interface لها تنفيذ جاهز يرثه المنفِّذ ما لم يقدم تنفيذه"
    ],
    "answer": 3,
    "explanation": "منذ C# 8 تستطيع الواجهة تقديم تنفيذ افتراضي، ويستطيع الصنف المنفذ تجاوزه بتنفيذه الخاص."
  },
  {
    "id": "csharp-10-015",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "ماذا تفعل sealed على override؟",
    "options": [
      "تمنع إعادة كتابة هذا العضو في مشتقات أبعد",
      "تلغي virtual عن أصل العضو في القاعدة",
      "تمنع استدعاء العضو من القاعدة",
      "تحوّل العضو إلى static"
    ],
    "answer": 0,
    "explanation": "sealed override يغلق سلسلة إعادة الكتابة عند هذا المستوى مع بقاء الإرسال الافتراضي من فوقه."
  },
  {
    "id": "csharp-10-016",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "easy",
    "question": "أي أعضاء يجوز وجودها داخل abstract class؟",
    "options": [
      "أعضاء abstract فقط",
      "حقول وconstructors وmethods ملموسة إلى جانب أعضاء abstract",
      "واجهات فقط",
      "لا يجوز وجود constructor"
    ],
    "answer": 1,
    "explanation": "abstract class صنف كامل قد يحمل حالة وتنفيذاً مشتركاً، وتمنع abstract إنشاءه مباشرة فقط."
  },
  {
    "id": "csharp-10-017",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "class A { public virtual int F() => 1; } class B : A { public new int F() => 2; } A x = new B(); Console.WriteLine(x.F());",
    "options": [
      "خطأ تجميع",
      "0",
      "1",
      "2"
    ],
    "answer": 2,
    "explanation": "new يخفي عضو القاعدة وينشئ عضواً مستقلاً، فالاستدعاء عبر مرجع A يصل إلى تنفيذ A لا B."
  },
  {
    "id": "csharp-10-018",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "class A { public virtual int F() => 1; } class B : A { public override int F() => base.F() + 10; } Console.WriteLine(new B().F());",
    "options": [
      "خطأ تجميع لأن base لا تُستخدم في method",
      "10",
      "1",
      "11"
    ],
    "answer": 3,
    "explanation": "base.F() تستدعي تنفيذ القاعدة مباشرة متجاوزة إعادة الكتابة الحالية، فيكون المجموع 11."
  },
  {
    "id": "csharp-10-019",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "كيف تُستدعى method منفذة صراحة لواجهة، مثل void I.Run() داخل class C : I؟",
    "code": "interface I { void Run(); } class C : I { void I.Run() { } } var c = new C();",
    "options": [
      "عبر مرجع من نوع I فقط",
      "عبر كائن C مباشرة",
      "عبر اسم الصنف C.Run()",
      "لا تُستدعى إلا من داخل C"
    ],
    "answer": 0,
    "explanation": "explicit implementation لا يظهر على سطح الصنف، بل عبر الواجهة التي ينفذها."
  },
  {
    "id": "csharp-10-020",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "interface I { int F() => 7; } class C : I { } I x = new C(); Console.WriteLine(x.F());",
    "options": [
      "خطأ تجميع لأن C لم ينفذ F",
      "7",
      "يُرمى استثناء",
      "0"
    ],
    "answer": 1,
    "explanation": "التنفيذ الافتراضي في الواجهة يفي بالعقد، والاستدعاء عبر مرجع الواجهة يصل إليه."
  },
  {
    "id": "csharp-10-021",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "في نمط if (obj is Dog d) { ... } ما حالة d إذا كان obj من نوع آخر؟",
    "code": "object obj = GetAnimal(); if (obj is Dog d) { d.Bark(); }",
    "options": [
      "تُنشأ Dog جديدة تلقائياً",
      "تكون d مساوية null ويدخل الشرط",
      "لا يدخل الشرط ولا تُستخدم d ككلب صالح داخل الفرع",
      "يُرمى استثناء تحويل"
    ],
    "answer": 2,
    "explanation": "is مع إعلان متغير يختبر النوع ويحوّل بأمان؛ عند عدم التوافق يكون الشرط false."
  },
  {
    "id": "csharp-10-022",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "object o = \"text\"; int? n = o as int?; Console.WriteLine(n.HasValue);",
    "options": [
      "True",
      "خطأ تجميع لأن as لا تعمل مع int?",
      "يُرمى استثناء",
      "False"
    ],
    "answer": 3,
    "explanation": "as تعمل مع الأنواع المرجعية وnullable value types، وعند عدم التوافق تعيد null فتكون HasValue مساوية false."
  },
  {
    "id": "csharp-10-023",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "أي تغيير ممنوع عند كتابة override لعضو public virtual؟",
    "options": [
      "جعله private أو static",
      "إضافة sealed إليه",
      "استدعاء base داخله",
      "تغيير جسم التنفيذ"
    ],
    "answer": 0,
    "explanation": "override يحافظ على accessibility العضو الأصلي ولا يكون static، لكن يجوز ختمه بـsealed."
  },
  {
    "id": "csharp-10-024",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "كيف ينفذ صنف ملموس abstract property معلنة في قاعدته؟",
    "code": "abstract class A { public abstract int X { get; } } class B : A { /* التنفيذ هنا */ }",
    "options": [
      "لا يمكن تنفيذها إلا في interface",
      "بـpublic override مع accessorين المطلوبين",
      "بحقل عام بالاسم نفسه",
      "بـnew property فقط"
    ],
    "answer": 1,
    "explanation": "abstract property عقد يفي به override في المشتق، والحقل لا يعد تنفيذاً لـproperty."
  },
  {
    "id": "csharp-10-025",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "إذا ورثت واجهة I2 من I1، فما التزام صنف ينفذ I2؟",
    "options": [
      "تنفيذ أعضاء I2 فقط",
      "تنفيذ أعضاء I1 فقط",
      "تنفيذ أعضاء I2 وأعضاء I1 الموروثة معاً",
      "لا التزام إن كانت I1 فارغة التنفيذ"
    ],
    "answer": 2,
    "explanation": "تنفيذ واجهة مشتقة يشمل عقد الواجهات القاعدة كلها ما لم توفر تنفيذات افتراضية."
  },
  {
    "id": "csharp-10-026",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما فائدة static abstract member داخل interface؟",
    "code": "interface I<T> where T : I<T> { static abstract T Zero { get; } }",
    "options": [
      "تخزين قيمة مشتركة في الواجهة",
      "منع تنفيذ الواجهة أكثر من مرة",
      "جعل الواجهة قابلة للإنشاء",
      "إلزام المنفِّذ بتوفير عضو static يمكن استدعاؤه عبر معامل نوع مقيد بالواجهة"
    ],
    "answer": 3,
    "explanation": "منذ C# 11 تتيح static abstract members أنماطاً مثل المصانع والعمليات العامة عبر generic constraints."
  },
  {
    "id": "csharp-10-027",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما الفرق بين protected internal وprivate protected؟",
    "options": [
      "الأول اتحاد: مشتق أو داخل التجميع، والثاني تقاطع: مشتق وداخل التجميع",
      "الأول للواجهات والثاني للأصناف",
      "الأول تقاطع والثاني اتحاد",
      "لا فرق بينهما"
    ],
    "answer": 0,
    "explanation": "protected internal يسمح بأي من الشرطين، بينما private protected يشترط اجتماعهما."
  },
  {
    "id": "csharp-10-028",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما ترتيب تنفيذ constructorين عند إنشاء مشتق يستدعي base؟",
    "code": "class A { protected A() { Console.Write(1); } } class B : A { public B() { Console.Write(2); } } var b = new B();",
    "options": [
      "جسم المشتق قبل جسم القاعدة",
      "جسم constructor القاعدة قبل جسم constructor المشتق",
      "يتناوبان سطراً بسطر",
      "لا يُنفَّذ constructor القاعدة إن وُجد مشتق"
    ],
    "answer": 1,
    "explanation": "تهيئة القاعدة تسبق جسم المشتق، وإن كانت مهيئات حقول المشتق تعمل قبل جسم القاعدة."
  },
  {
    "id": "csharp-10-029",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "هل يجوز أن يعيد override من نوع string تنفيذاً لعضو قاعدة يعيد object؟",
    "options": [
      "نعم بشرط تحويل النتيجة يدوياً داخل القاعدة",
      "نعم إذا كان العضو static",
      "نعم بفضل covariant return types منذ C# 9",
      "لا إطلاقاً"
    ],
    "answer": 2,
    "explanation": "نوع الإرجاع المشتق متوافق مع عقد القاعدة، فيسمح به المترجم في override."
  },
  {
    "id": "csharp-10-030",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "ما accessibility الافتراضية لأعضاء interface المعلنة بلا محدد؟",
    "options": [
      "protected",
      "private",
      "internal",
      "public"
    ],
    "answer": 3,
    "explanation": "أعضاء الواجهة public افتراضياً لأنها عقد خارجي، مع إمكان أعضاء private مساعدة منذ C# 8."
  },
  {
    "id": "csharp-10-031",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "أي تركيبة ممنوعة على class واحد؟",
    "options": [
      "abstract وsealed معاً",
      "abstract وتنفيذ واجهة",
      "sealed والوراثة من قاعدة",
      "تنفيذ واجهتين معاً"
    ],
    "answer": 0,
    "explanation": "abstract تعني أنه يجب أن يُورث وsealed تعني أنه لا يُورث، فاجتماعهما متناقض."
  },
  {
    "id": "csharp-10-032",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "لماذا يفشل استخدام base داخل static method؟",
    "options": [
      "لأن static method لا تستدعي أي method أخرى",
      "لأنه لا يوجد كائن حالي ولا سياق instance",
      "لأن القاعدة لا تحتوي أعضاء static أبداً",
      "لأن base مخصصة للواجهات"
    ],
    "answer": 1,
    "explanation": "base يشير إلى جزء القاعدة من الكائن الحالي، والسياق static لا يملك كائناً."
  },
  {
    "id": "csharp-10-033",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "medium",
    "question": "أي أعضاء يجوز أن تكون virtual وتُعاد كتابتها؟",
    "options": [
      "المعاملات المحلية",
      "الحقول وconstructors",
      "methods وproperties وindexers وevents",
      "الأصناف المتداخلة فقط"
    ],
    "answer": 2,
    "explanation": "الإرسال الافتراضي ينطبق على أعضاء instance القابلة للتنفيذ، لا على الحقول أو constructors."
  },
  {
    "id": "csharp-10-034",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "صنف ينفذ واجهتين تقدمان default implementation مختلفة للعضو نفسه دون أن يقدم تنفيذه. ما الحكم؟",
    "code": "interface I1 { int F() => 1; } interface I2 { int F() => 2; } class C : I1, I2 { }",
    "options": [
      "يُختار تنفيذ الواجهة الأولى في القائمة",
      "يُختار تنفيذ الواجهة الأخيرة",
      "يُنفَّذان معاً بالترتيب",
      "خطأ تجميع لالتباس التنفيذ الافتراضي"
    ],
    "answer": 3,
    "explanation": "عند تعارض تنفيذين افتراضيين متكافئين يجب على الصنف حسم الالتباس بتنفيذه الخاص."
  },
  {
    "id": "csharp-10-035",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "ما ناتج الكود التالي؟",
    "code": "class A { public virtual int F() => 1; } class B : A { public new virtual int F() => 2; } class C : B { public override int F() => 3; } A x = new C(); B y = new C(); Console.WriteLine(x.F() + y.F());",
    "options": [
      "4",
      "5",
      "3",
      "6"
    ],
    "answer": 0,
    "explanation": "new virtual يفتح سلسلة إرسال جديدة: مرجع A يصل إلى 1، ومرجع B يصل إلى override في C أي 3، والمجموع 4."
  },
  {
    "id": "csharp-10-036",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "قاعدة فيها sealed override، ومشتق أبعد يعرّف new method بالتوقيع نفسه. ماذا يحدث؟",
    "code": "class A { public virtual void M() { } } class B : A { public sealed override void M() { } } class C : B { public new void M() { } }",
    "options": [
      "يُلغى ختم العضو الأصلي",
      "يجوز الإخفاء، ويبقى الاستدعاء عبر مرجع القاعدة على التنفيذ المختوم",
      "خطأ تجميع لأن sealed يمنع أي عضو بالاسم نفسه",
      "يصبح new تلقائياً override"
    ],
    "answer": 1,
    "explanation": "sealed يمنع override لا الإخفاء بـnew، والإخفاء لا يغير إرسال مرجع القاعدة."
  },
  {
    "id": "csharp-10-037",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "ماذا يعني تعريف public abstract override void Run(); داخل صنف مشتق مجرد؟",
    "options": [
      "إلغاء العضو من العقد نهائياً",
      "تحويل العضو إلى static",
      "إعادة تجريد العضو فيُلزم مشتق ملموس أبعد بتنفيذه",
      "منع أي مشتق من تنفيذه"
    ],
    "answer": 2,
    "explanation": "re-abstracting يلغي تنفيذاً سابقاً ويعيد فرض الالتزام على المشتقات الملموسة التالية."
  },
  {
    "id": "csharp-10-038",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "صنف B يرث A وينفذ I من جديد في قائمته ويعرّف method تخفي تنفيذ A للواجهة. أي تنفيذ يصله استدعاء عبر I على كائن B؟",
    "code": "interface I { void M(); } class A : I { public virtual void M() { } } class B : A, I { public new void M() { } }",
    "options": [
      "خطأ تجميع لازدواج التنفيذ",
      "التنفيذان معاً",
      "تنفيذ A دائماً لأن الواجهة نُفذت أولاً هناك",
      "تنفيذ B لأن إعادة إدراج الواجهة تعيد رسم خريطة التنفيذ"
    ],
    "answer": 3,
    "explanation": "interface reimplementation في المشتق تجعل خريطة الواجهة تشير إلى أعضاء B بدل أعضاء القاعدة."
  },
  {
    "id": "csharp-10-039",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "واجهة مشتقة تعيد تعريف default method ورثتها من واجهة قاعدة بتنفيذ جديد. أي تنفيذ يرثه منفِّذ الواجهة المشتقة؟",
    "options": [
      "تنفيذ الواجهة المشتقة لأنه الأكثر تخصصاً",
      "لا تنفيذ فيجب على الصنف توفيره حتماً",
      "تنفيذ القاعدة لأنه الأقدم",
      "خطأ تجميع للتعارض دائماً"
    ],
    "answer": 0,
    "explanation": "قاعدة الأكثر تخصصاً تحسم التعارض لصالح الواجهة الأقرب في سلسلة الوراثة."
  },
  {
    "id": "csharp-10-040",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "أي صفة ممنوعة على explicit interface implementation؟",
    "options": [
      "أن يكون جسمها فارغاً",
      "وضع public أو virtual عليها",
      "أن تستدعي methods أخرى",
      "أن توجد مع تنفيذ ضمني لعضو آخر"
    ],
    "answer": 1,
    "explanation": "التنفيذ الصريح لا يحمل accessibility ولا يكون virtual أو abstract، ويُصل إليه عبر الواجهة فقط."
  },
  {
    "id": "csharp-10-041",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "كيف يُستدعى static abstract member اسمه Zero من واجهة I<T> داخل method عامة مقيدة بـwhere T : I<T>؟",
    "options": [
      "new T().Zero فقط",
      "لا يمكن استدعاؤه من كود عام",
      "T.Zero",
      "I.Zero حتماً"
    ],
    "answer": 2,
    "explanation": "القيد يضمن أن T ينفذ الواجهة، فيُستدعى العضو static عبر معامل النوع نفسه."
  },
  {
    "id": "csharp-10-042",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "ما نتيجة التعبيرات التالية إذا كان object o = 5L; ؟",
    "code": "object o = 5L; bool a = o is int; int? b = o as int?;",
    "options": [
      "خطأ تجميع في السطرين",
      "a تساوي true وb تساوي 5",
      "يُرمى استثناء عند as",
      "a تساوي false وb تساوي null لأن القيمة المخزنة long لا int"
    ],
    "answer": 3,
    "explanation": "unboxing يشترط النوع الدقيق المخزن؛ long لا يطابق int رغم قابلية التحويل العددي بينهما."
  },
  {
    "id": "csharp-10-043",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "صنف ينفذ واجهة ذات default method، ويعرّف method خاصة بالتوقيع نفسه دون أن تكون تنفيذاً للواجهة. ماذا يصل إليه استدعاء عبر الواجهة؟",
    "options": [
      "التنفيذ الافتراضي في الواجهة لأن الخاصة لا تفي بالعقد الضمني",
      "الmethod الخاصة لأن التوقيع يطابق",
      "خطأ تجميع لتشابه التوقيع",
      "لا شيء ويُرمى استثناء"
    ],
    "answer": 0,
    "explanation": "التنفيذ الضمني يجب أن يكون public؛ العضو الخاص لا يرسم في خريطة الواجهة فيبقى الافتراضي."
  },
  {
    "id": "csharp-10-044",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "قاعدة A تنفذ واجهة I بـmethod افتراضية، ومشتق B يعيد كتابتها بـoverride دون إعادة إدراج I. أي تنفيذ يصله استدعاء I على كائن B؟",
    "code": "interface I { void M(); } class A : I { public virtual void M() { } } class B : A { public override void M() { } } I x = new B(); x.M();",
    "options": [
      "خطأ تجميع",
      "تنفيذ B لأن خريطة الواجهة تشير إلى العضو الافتراضي الذي أُعيدت كتابته",
      "تنفيذ افتراضي من الواجهة إن وجد",
      "تنفيذ A لأن B لم يدرج I"
    ],
    "answer": 1,
    "explanation": "خريطة التنفيذ تشير إلى slot الافتراضي في A، وإعادة كتابته في B تغير ما يُنفَّذ فعلياً."
  },
  {
    "id": "csharp-10-045",
    "topic": "Inheritance, polymorphism, abstraction and interfaces",
    "difficulty": "hard",
    "question": "ماذا يعني إعلان IEnumerable<out T> بالنسبة إلى التحويل بين الأنواع العامة؟",
    "options": [
      "التحويل مسموح للأنواع القيمية فقط",
      "IEnumerable<object> قابل للتحويل إلى IEnumerable<string>",
      "IEnumerable<string> قابل للتحويل إلى IEnumerable<object> لأن T في موضع إخراج",
      "لا تحويل بينهما إطلاقاً"
    ],
    "answer": 2,
    "explanation": "out تعلن covariance: النوع الأخص في موضع الإرجاع يتوافق مع النوع الأعم."
  },
  {
    "id": "csharp-11-001",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "ما أثر إسناد struct إلى متغير آخر ثم تعديل النسخة؟",
    "options": [
      "يتأثر الأصل لأنهما يشيران إلى الكائن نفسه",
      "يُرمى استثناء عند التعديل",
      "يتحول الأصل إلى null",
      "لا يتأثر الأصل لأن القيمة تُنسخ"
    ],
    "answer": 3,
    "explanation": "struct نوع قيمي؛ الإسناد ينسخ الحقول، فتعديل النسخة لا يمس الأصل."
  },
  {
    "id": "csharp-11-002",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "ما النوع الأساسي الافتراضي لـenum وما قيمة أول عضو بلا قيمة صريحة؟",
    "options": [
      "int وقيمته 0",
      "long وقيمته 0",
      "int وقيمته 1",
      "byte وقيمته 1"
    ],
    "answer": 0,
    "explanation": "enum يعتمد int افتراضياً وتبدأ القيم من صفر ما لم تُحدد صراحة."
  },
  {
    "id": "csharp-11-003",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "إذا عُرّف enum بقيم A = 2 ثم B ثم C = 10 ثم D، فما قيمتا B وD؟",
    "code": "enum E { A = 2, B, C = 10, D }",
    "options": [
      "B تساوي 3 وD تساوي 10",
      "B تساوي 3 وD تساوي 11",
      "B تساوي 0 وD تساوي 0",
      "B تساوي 2 وD تساوي 10"
    ],
    "answer": 1,
    "explanation": "العضو بلا قيمة يأخذ قيمة سابقه زائد واحد."
  },
  {
    "id": "csharp-11-004",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "لماذا تُعطى أعضاء enum موسومة بـ[Flags] قيماً هي قوى العدد 2؟",
    "options": [
      "لتقليل حجم الذاكرة حتماً",
      "لأن enum لا يقبل قيماً أخرى",
      "لكي يمكن جمعها بـOR واختبارها بـAND دون التباس",
      "لترتيب الأعضاء أبجدياً"
    ],
    "answer": 2,
    "explanation": "كل قيمة تشغل bit مستقلاً، فيمثل الجمع مجموعة أعلام قابلة للفك بالعمليات البتية."
  },
  {
    "id": "csharp-11-005",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "بمَ تختلف مساواة record عن مساواة class عادية؟",
    "code": "record Person(string Name); var a = new Person(\"Sara\"); var b = new Person(\"Sara\"); Console.WriteLine(a == b);",
    "options": [
      "لا تقبل عامل ==",
      "تقارن أول عضو فقط",
      "تقارن المرجع فقط دائماً",
      "تقارن القيم والأعضاء لا مرجع الكائن"
    ],
    "answer": 3,
    "explanation": "record يولّد مساواة قيمية تشمل الأعضاء ونوع record الفعلي."
  },
  {
    "id": "csharp-11-006",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "ماذا يفعل تعبير with على record؟",
    "code": "record P(int X, int Y); var a = new P(1, 2); var b = a with { X = 9 };",
    "options": [
      "ينشئ نسخة جديدة مع تعديل أعضاء init محددة ويبقي الأصل",
      "يحذف الأعضاء غير المذكورة",
      "يعدّل الكائن الأصلي في مكانه",
      "يحوّل record إلى struct"
    ],
    "answer": 0,
    "explanation": "with نسخ غير مدمر: ينسخ الكائن ثم يطبق التعديلات على النسخة."
  },
  {
    "id": "csharp-11-007",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "ما فائدة أسماء عناصر tuple مثل (int X, int Y)؟",
    "options": [
      "تغيير نوع tuple وقت التشغيل",
      "الوصول إلى العناصر بأسماء مفهومة وقت التجميع بدل Item1 وItem2",
      "جعل العناصر readonly حتماً",
      "تخزين الأسماء داخل كل قيمة"
    ],
    "answer": 1,
    "explanation": "الأسماء معلومات وقت تجميع تحسن القراءة، والنوع الفعلي يبقى ValueTuple."
  },
  {
    "id": "csharp-11-008",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "ماذا تفعل عملية deconstruction مثل var (x, y) = point;؟",
    "code": "var point = (3, 4); var (x, y) = point;",
    "options": [
      "تحوّل العناصر إلى سلسلة نصية",
      "تحذف العنصر الثاني",
      "تفكك القيمة إلى متغيرات منفصلة لكل عنصر",
      "تنسخ point إلى كائن جديد من نوع آخر"
    ],
    "answer": 2,
    "explanation": "deconstruction تستخرج العناصر إلى متغيرات، ويمكن تجاهل عنصر بعلامة _."
  },
  {
    "id": "csharp-11-009",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "ما قيد readonly struct؟",
    "options": [
      "يتحول تلقائياً إلى class",
      "لا يمكن إنشاء قيم منه",
      "لا يقبل إلا عضواً واحداً",
      "كل حقول instance فيه readonly وأعضاؤه لا تعدّل الحالة"
    ],
    "answer": 3,
    "explanation": "readonly struct يفرض عدم قابلية التعديل على الحالة، فيتجنب defensive copies."
  },
  {
    "id": "csharp-11-010",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "ماذا يولّد تعريف record Person(string Name, int Age);؟",
    "options": [
      "primary constructor وproperties عامة init-only وDeconstruct ومساواة قيمية",
      "حقولاً خاصة فقط بلا constructor",
      "methods مجردة يجب تنفيذها",
      "enum بالأعضاء نفسها"
    ],
    "answer": 0,
    "explanation": "positional record يختصر تعريف نوع بيانات بخصائص init-only ومساواة وطباعة جاهزة."
  },
  {
    "id": "csharp-11-011",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "ما الفرق الجوهري بين record class وrecord struct؟",
    "options": [
      "الثاني لا يقبل أعضاء",
      "الأول نوع مرجعي والثاني نوع قيمي",
      "الأول لا يقبل with",
      "الأول بلا مساواة قيمية والثاني بها"
    ],
    "answer": 1,
    "explanation": "كلاهما يوفر مساواة قيمية، لكن دلالة النسخ والمرجع تتبع class أو struct."
  },
  {
    "id": "csharp-11-012",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "هل تؤثر أسماء عناصر tuple في نتيجة عامل == بين قيمتين؟",
    "code": "Console.WriteLine((a: 1, b: 2) == (x: 1, y: 2));",
    "options": [
      "لا يوجد عامل == للـtuples",
      "نعم، اختلاف الاسم يجعل المساواة false",
      "لا، تقارن القيم عنصراً بعنصر وتُهمل الأسماء",
      "نعم، تقارن الأسماء فقط"
    ],
    "answer": 2,
    "explanation": "مساواة tuple قيمية عنصرية، والأسماء ليست جزءاً من القيمة وقت التشغيل."
  },
  {
    "id": "csharp-11-013",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "easy",
    "question": "ما علاقة struct بالوراثة والواجهات؟",
    "options": [
      "يرث من صنف واحد وواجهات متعددة",
      "لا ينفذ واجهات إطلاقاً",
      "يرث من أي struct آخر",
      "لا يرث من class أو struct آخر لكنه ينفذ واجهات"
    ],
    "answer": 3,
    "explanation": "struct مختوم ضمنياً ويرث ValueType فقط، لكنه يستطيع تنفيذ واجهات."
  },
  {
    "id": "csharp-11-014",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "struct P { public int X; } var a = new P { X = 1 }; var b = a; b.X = 9; Console.WriteLine(a.X);",
    "options": [
      "1",
      "0",
      "خطأ تجميع",
      "9"
    ],
    "answer": 0,
    "explanation": "إسناد struct ينسخ الحقول، فتعديل b لا يغير a."
  },
  {
    "id": "csharp-11-015",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "[Flags] enum F { None = 0, Read = 1, Write = 2 } var f = F.Read | F.Write; Console.WriteLine(f.HasFlag(F.Read));",
    "options": [
      "Read",
      "True",
      "False",
      "خطأ تجميع"
    ],
    "answer": 1,
    "explanation": "الجمع بـOR يضع بتّي القراءة والكتابة، وHasFlag يتحقق من وجود بت القراءة."
  },
  {
    "id": "csharp-11-016",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "medium",
    "question": "ماذا يعيد Enum.TryParse لقيمة نصية رقمية لا تقابل عضواً معرفاً، مثل \"99\"؟",
    "options": [
      "false دائماً",
      "يُرمى استثناء",
      "true مع قيمة enum تساوي 99 رغم غياب العضو",
      "true مع القيمة صفر"
    ],
    "answer": 2,
    "explanation": "TryParse يقبل الأرقام ويحوّلها إلى قيمة enum حتى لو لم يوجد عضو معرف بها، فيلزم فحص IsDefined عند الحاجة."
  },
  {
    "id": "csharp-11-017",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "medium",
    "question": "record مشتق يرث record قاعدة وله القيم نفسها في أعضاء القاعدة. هل يتساوى كائن من المشتق مع كائن من القاعدة؟",
    "code": "record A(int X); record B(int X) : A(X); A a = new A(1); A b = new B(1); Console.WriteLine(a == b);",
    "options": [
      "نعم إذا كانا في التجميع نفسه",
      "لا يمكن مقارنة recordين مختلفين أصلاً",
      "نعم ما دامت القيم متطابقة",
      "لا، لأن المساواة تشمل EqualityContract أي النوع الفعلي"
    ],
    "answer": 3,
    "explanation": "مساواة record تتحقق من تطابق النوع الفعلي عبر EqualityContract قبل مقارنة الأعضاء."
  },
  {
    "id": "csharp-11-018",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "medium",
    "question": "struct ينفذ واجهة فيها method تعدّل حقلاً، واستُدعيت عبر مرجع الواجهة. ماذا يحدث للأصل؟",
    "options": [
      "لا يتغير لأن التحويل إلى الواجهة يعبّئ نسخة في صندوق boxing",
      "يتحول الأصل إلى null",
      "يتغير الأصل مباشرة",
      "خطأ تجميع لأن struct لا ينفذ واجهات"
    ],
    "answer": 0,
    "explanation": "تحويل struct إلى interface يسبب boxing لنسخة، والتعديل يقع على النسخة المعبأة."
  },
  {
    "id": "csharp-11-019",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "medium",
    "question": "لماذا قد تُفقد تعديلات method غير readonly تُستدعى على struct داخل حقل readonly؟",
    "options": [
      "لأن الحقل readonly يمنع استدعاء أي method",
      "لأن المترجم يعمل على defensive copy حماية للحقل",
      "لأن struct يتحول إلى class",
      "لأن التعديلات تُرحَّل إلى الكائن التالي"
    ],
    "answer": 1,
    "explanation": "عندما يكون المستقبِل readonly والmethod قد تعدّل، ينسخ المترجم القيمة ويعمل على النسخة."
  },
  {
    "id": "csharp-11-020",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "medium",
    "question": "نسخة with من record تحتوي عضواً مرجعياً مثل List. ما علاقة قائمة النسخة بقائمة الأصل؟",
    "code": "record R(List<int> Items); var a = new R(new List<int> { 1 }); var b = a with { }; b.Items.Add(2);",
    "options": [
      "تصبح قائمة النسخة فارغة",
      "يُرمى استثناء عند النسخ",
      "تشيران إلى القائمة نفسها لأن النسخ سطحي shallow",
      "تُنسخ القائمة وعناصرها بعمق"
    ],
    "answer": 2,
    "explanation": "with ينسخ قيم الأعضاء كما هي، فالمراجع تُشارك ولا تُستنسخ الكائنات المشار إليها."
  },
  {
    "id": "csharp-11-021",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "medium",
    "question": "هل يجوز إسناد (int a, int b) إلى متغير من نوع (int x, int y)؟",
    "options": [
      "لا إلا عبر cast صريح",
      "لا، اختلاف الأسماء يمنع الإسناد",
      "نعم بشرط تطابق القيم",
      "نعم، فالأسماء لا تدخل في هوية النوع"
    ],
    "answer": 3,
    "explanation": "أنواع tuple تتطابق بأنواع العناصر وعددها، والأسماء مجرد تسميات وقت تجميع."
  },
  {
    "id": "csharp-11-022",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "medium",
    "question": "struct له parameterless constructor يعيّن X = 5. ما قيمة X في new S().X وفي default(S).X؟",
    "options": [
      "5 في الأولى و0 في الثانية",
      "5 في كلتيهما",
      "0 في كلتيهما",
      "خطأ تجميع لأن struct لا يقبل constructor بلا معاملات"
    ],
    "answer": 0,
    "explanation": "new S() يستدعي constructor المعلن منذ C# 10، بينما default(S) ينتج قيمة صفرية دون استدعائه."
  },
  {
    "id": "csharp-11-023",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "medium",
    "question": "هل يجوز تحويل الرقم 99 صراحة إلى enum لا يحتوي عضواً بهذه القيمة؟",
    "options": [
      "نعم لكنها تتحول إلى أقرب عضو",
      "نعم، وينتج قيمة enum غير معرفة الاسم",
      "نعم وتُرمى Exception فوراً",
      "لا، خطأ تجميع"
    ],
    "answer": 1,
    "explanation": "enum غلاف عددي؛ cast يقبل أي قيمة من النوع الأساسي ولو لم تقابل عضواً."
  },
  {
    "id": "csharp-11-024",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "hard",
    "question": "لماذا لا يجوز جعل ref struct حقلاً داخل class عادية؟",
    "options": [
      "لأن حجمه غير معروف للمترجم",
      "لأنه لا يقبل أعضاء",
      "لأنه يجب أن يعيش على stack فقط ولا يجوز أن يهرب إلى heap",
      "لأنه يتحول تلقائياً إلى interface"
    ],
    "answer": 2,
    "explanation": "ref struct مثل Span<T> مقيد بالstack، وتخزينه في كائن heap قد يطيل عمره بما يخالف الأمان."
  },
  {
    "id": "csharp-11-025",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "hard",
    "question": "ما الفرق بين positional properties في record struct عادية وفي readonly record struct؟",
    "code": "record struct P(int X); readonly record struct Q(int X);",
    "options": [
      "الأولى init والثانية set",
      "كلتاهما get فقط",
      "الأولى private والثانية public",
      "الأولى get/set قابلة للكتابة والثانية get/init"
    ],
    "answer": 3,
    "explanation": "record struct العادية تولّد خصائص قابلة للتعيين، وإضافة readonly تجعلها init-only."
  },
  {
    "id": "csharp-11-026",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "hard",
    "question": "متغير من نوع record قاعدة يشير إلى كائن مشتق، وطُبق عليه with. ما النوع الفعلي للنتيجة؟",
    "options": [
      "النوع المشتق نفسه لأن النسخ يستخدم clone افتراضياً",
      "نوع object",
      "خطأ تجميع لأن with لا يعمل مع الوراثة",
      "نوع القاعدة دائماً"
    ],
    "answer": 0,
    "explanation": "with يستدعي آلية نسخ افتراضية تحفظ النوع الفعلي للكائن المنسوخ."
  },
  {
    "id": "csharp-11-027",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "hard",
    "question": "مصفوفة من struct له parameterless constructor يعيّن قيمة غير صفرية. ما قيم عناصرها بعد الإنشاء؟",
    "options": [
      "خطأ تجميع",
      "قيم صفرية لأن عناصر المصفوفة تُهيأ بـdefault دون استدعاء constructor",
      "القيمة التي يعينها constructor لكل عنصر",
      "null لكل عنصر"
    ],
    "answer": 1,
    "explanation": "تهيئة المصفوفة تملأ العناصر بالقيمة الافتراضية الصفرية ولا تستدعي constructor بلا معاملات."
  },
  {
    "id": "csharp-11-028",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "hard",
    "question": "ما نتيجة f.HasFlag(F.None) لأي قيمة f في enum موسومة بـFlags وقيمة None فيها صفر؟",
    "options": [
      "false دائماً",
      "true فقط إذا كانت f صفراً",
      "true دائماً لأن فحص بتات الصفر لا يشترط شيئاً",
      "يُرمى استثناء"
    ],
    "answer": 2,
    "explanation": "HasFlag يختبر أن كل بتات العلم موجودة، والصفر لا يطلب أي بت فينجح الاختبار دائماً."
  },
  {
    "id": "csharp-11-029",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "hard",
    "question": "هل يجوز تعديل عنصر tuple عبر var t = (1, 2); t.Item1 = 5; ؟",
    "options": [
      "نعم بشرط وجود أسماء للعناصر",
      "لا إلا بإعادة إسناد tuple كاملة",
      "لا، tuple غير قابلة للتعديل مطلقاً",
      "نعم، لأن ValueTuple حقولها قابلة للكتابة ما لم يكن المتغير readonly"
    ],
    "answer": 3,
    "explanation": "tuple قيمة ValueTuple بحقول عامة قابلة للكتابة، وعدم القابلية يأتي من سياق readonly لا من النوع نفسه."
  },
  {
    "id": "csharp-11-030",
    "topic": "Structs, enums, records and tuples",
    "difficulty": "hard",
    "question": "readonly struct يحتوي حقلاً readonly من نوع List<int>. ما الذي يمنعه readonly فعلاً؟",
    "options": [
      "إعادة إسناد الحقل إلى قائمة أخرى، لا تعديل عناصر القائمة نفسها",
      "تمرير struct كمعامل",
      "إضافة عناصر إلى القائمة",
      "قراءة عناصر القائمة"
    ],
    "answer": 0,
    "explanation": "readonly يحمي المرجع المخزن لا الكائن المشار إليه، فتبقى القائمة قابلة للتعديل من الداخل."
  },
  {
    "id": "csharp-12-001",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "ما delegate في C#؟",
    "options": [
      "صنف يرث من أي صنف آخر",
      "نوع يمثل مرجعاً إلى method بتوقيع محدد قابل للاستدعاء",
      "متغير يخزن نصاً برمجياً",
      "واجهة بلا أعضاء"
    ],
    "answer": 1,
    "explanation": "delegate نوع آمن التوقيع يشير إلى method أو أكثر ويُستدعى كأنه method."
  },
  {
    "id": "csharp-12-002",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "ماذا يمثل Func<int, string>؟",
    "options": [
      "method تعيد int بلا معاملات",
      "مصفوفة من int وstring",
      "delegate يقبل int ويعيد string",
      "delegate يقبل string ويعيد int"
    ],
    "answer": 2,
    "explanation": "آخر معامل نوع في Func هو نوع الإرجاع وما قبله أنواع المدخلات."
  },
  {
    "id": "csharp-12-003",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "ما الفرق بين Action وFunc؟",
    "options": [
      "Action للواجهات فقط",
      "Action يعيد قيمة وFunc لا يعيد",
      "لا فرق إلا الاسم",
      "Action لا يعيد قيمة وFunc يعيد قيمة"
    ],
    "answer": 3,
    "explanation": "Action يمثل عملية بلا نتيجة، بينما Func يمثل عملية ذات قيمة مرجعة."
  },
  {
    "id": "csharp-12-004",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "ماذا يمثل Predicate<T>؟",
    "options": [
      "delegate يقبل T ويعيد bool",
      "delegate يقبل bool ويعيد T",
      "delegate بلا معاملات يعيد T",
      "شرطاً يتحقق وقت التجميع"
    ],
    "answer": 0,
    "explanation": "Predicate مخصص لاختبارات الصدق على قيمة من نوع T."
  },
  {
    "id": "csharp-12-005",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "أي تعبير lambda صحيح لحساب مربع عدد؟",
    "options": [
      "lambda x: x * x",
      "x => x * x",
      "x => { x * x } بلا return في جسم كتلي",
      "x -> x * x"
    ],
    "answer": 1,
    "explanation": "عامل lambda هو =>، والجسم التعبيري يعيد نتيجته ضمنياً."
  },
  {
    "id": "csharp-12-006",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "كيف يشترك معالج في event؟",
    "code": "class Publisher { public event EventHandler? Changed; } var p = new Publisher(); p.Changed += (s, e) => { };",
    "options": [
      "بوراثة الصنف الناشر حتماً",
      "باستخدام عامل = دائماً من الخارج",
      "باستخدام عامل += مع delegate متوافق",
      "باستدعاء event كـmethod"
    ],
    "answer": 2,
    "explanation": "الاشتراك يكون بـ+= وإلغاؤه بـ-=، ولا يجوز الإسناد المباشر من خارج الناشر."
  },
  {
    "id": "csharp-12-007",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "كيف يُلغى اشتراك معالج من event؟",
    "options": [
      "باستخدام += مرة أخرى",
      "بتعيين event إلى null من الخارج",
      "بحذف الصنف الناشر",
      "باستخدام -= مع delegate نفسه"
    ],
    "answer": 3,
    "explanation": "عامل -= يزيل المعالج من قائمة الاستدعاء إن وجد."
  },
  {
    "id": "csharp-12-008",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "عند استدعاء multicast delegate فيه عدة معالجات، ما ترتيب التنفيذ؟",
    "code": "Action a = () => Console.Write(1); a += () => Console.Write(2); a();",
    "options": [
      "بترتيب إضافتها إلى قائمة الاستدعاء",
      "بالتوازي حتماً",
      "بترتيب أبجدي لأسمائها",
      "بترتيب عكسي دائماً"
    ],
    "answer": 0,
    "explanation": "قائمة الاستدعاء مرتبة، وتُنفَّذ المعالجات تسلسلياً بترتيب الاشتراك."
  },
  {
    "id": "csharp-12-009",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "ما anonymous method في صيغة delegate(int x) { return x + 1; }؟",
    "options": [
      "lambda بلا معاملات حتماً",
      "method بلا اسم تُعرَّف في موضع استخدامها كـdelegate",
      "method خاصة داخل صنف",
      "constructor بلا اسم"
    ],
    "answer": 1,
    "explanation": "anonymous method صيغة أقدم لتعريف جسم delegate مباشرة، وحلت lambda محلها غالباً."
  },
  {
    "id": "csharp-12-010",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "ما الفرق بين expression lambda وstatement lambda؟",
    "options": [
      "الأولى لا تقبل معاملات والثانية تقبل",
      "الأولى تعيد قيمة دائماً والثانية لا تعيد أبداً",
      "الأولى جسمها تعبير واحد والثانية جسمها كتلة تعليمات بين قوسين",
      "لا فرق في الصيغة"
    ],
    "answer": 2,
    "explanation": "statement lambda تستخدم أقواساً معقوفة وتحتاج return صريحاً عند إرجاع قيمة."
  },
  {
    "id": "csharp-12-011",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "ماذا يعني أن lambda تلتقط متغيراً محلياً closure؟",
    "options": [
      "تحذف المتغير بعد التعريف",
      "تحوّله إلى static",
      "تنسخ قيمته لحظة التعريف فقط دائماً",
      "تحتفظ بمرجع إلى المتغير نفسه فيبقى حياً بعد خروج النطاق"
    ],
    "answer": 3,
    "explanation": "closure يلتقط المتغير لا قيمته اللحظية، فيمتد عمره ما دام delegate حياً."
  },
  {
    "id": "csharp-12-012",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "من يستطيع إطلاق event معلن داخل صنف؟",
    "options": [
      "كود الصنف المعرِّف نفسه فقط",
      "أي كود يستطيع الاشتراك",
      "أي مشترك في الحدث",
      "أي صنف مشتق مباشرة"
    ],
    "answer": 0,
    "explanation": "من الخارج لا يتوفر إلا الاشتراك وإلغاؤه؛ الإطلاق والتعيين حق الناشر وحده."
  },
  {
    "id": "csharp-12-013",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "ما توقيع EventHandler<TEventArgs> القياسي؟",
    "code": "class Publisher { public event EventHandler<int>? Changed; }",
    "options": [
      "void Handler(TEventArgs e) فقط",
      "void Handler(object? sender, TEventArgs e)",
      "bool Handler(object sender)",
      "void Handler() بلا معاملات"
    ],
    "answer": 1,
    "explanation": "النمط القياسي يمرر مرسل الحدث وبياناته المشتقة عادة من EventArgs."
  },
  {
    "id": "csharp-12-014",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "easy",
    "question": "لماذا يُكتب إطلاق الحدث بصيغة Changed?.Invoke(this, e)؟",
    "options": [
      "لتحويل الحدث إلى static",
      "لمنع المشتركين من التنفيذ",
      "لتجنب NullReferenceException إذا لم يوجد مشتركون",
      "لإطلاق الحدث مرتين"
    ],
    "answer": 2,
    "explanation": "إذا لم يشترك أحد تكون قيمة delegate مساوية null، وعامل ?. يتخطى الاستدعاء بأمان."
  },
  {
    "id": "csharp-12-015",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "int n = 1; Func<int> f = () => n; n = 5; Console.WriteLine(f());",
    "options": [
      "خطأ تجميع لأن n تغيرت بعد التعريف",
      "1",
      "0",
      "5"
    ],
    "answer": 3,
    "explanation": "closure يلتقط المتغير نفسه، فقراءته عند الاستدعاء ترى القيمة الأحدث 5."
  },
  {
    "id": "csharp-12-016",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "var list = new List<Func<int>>(); for (int i = 0; i < 3; i++) list.Add(() => i); Console.WriteLine(list[0]());",
    "options": [
      "3",
      "0",
      "1",
      "2"
    ],
    "answer": 0,
    "explanation": "متغير حلقة for واحد مشترك تلتقطه كل lambdas، وقيمته النهائية بعد الحلقة 3."
  },
  {
    "id": "csharp-12-017",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي؟",
    "code": "var list = new List<Func<int>>(); foreach (int i in new[] { 0, 1, 2 }) list.Add(() => i); Console.WriteLine(list[0]());",
    "options": [
      "2",
      "0",
      "خطأ تجميع",
      "3"
    ],
    "answer": 1,
    "explanation": "منذ C# 5 متغير foreach جديد في كل تكرار، فتلتقط كل lambda نسختها الخاصة."
  },
  {
    "id": "csharp-12-018",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "delegate متعدد المعالجات يعيد int وفيه معالجان يعيدان 1 ثم 2. ما قيمة الاستدعاء؟",
    "code": "Func<int> f = () => 1; f += () => 2; Console.WriteLine(f());",
    "options": [
      "خطأ تجميع لأن multicast لا يعيد قيمة",
      "1 لأن أول قيمة تثبت",
      "2 لأن قيمة آخر معالج هي المعادة",
      "3 مجموع القيمتين"
    ],
    "answer": 2,
    "explanation": "في multicast delegate تُهمل قيم كل المعالجات عدا الأخير."
  },
  {
    "id": "csharp-12-019",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "إذا رمى معالج في وسط قائمة multicast استثناء، ماذا يحدث لبقية المعالجات؟",
    "code": "Action a = () => throw new Exception(); a += () => Console.Write(2); a();",
    "options": [
      "تُنفَّذ كلها ثم يُرمى الاستثناء",
      "يُبتلع الاستثناء ويستمر التنفيذ",
      "تُعاد القائمة من البداية",
      "لا تُنفَّذ وينتشر الاستثناء إلى المستدعي"
    ],
    "answer": 3,
    "explanation": "الاستدعاء تسلسلي، والاستثناء يوقف السلسلة ما لم يعالجه كل معالج بنفسه."
  },
  {
    "id": "csharp-12-020",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "عند تعريف event بـcustom accessors، ما المطلوب؟",
    "options": [
      "تعريف add وremove معاً وإدارة delegate خلفي يدوياً",
      "تعريف get وset",
      "جعل event من نوع static حتماً",
      "تعريف add فقط"
    ],
    "answer": 0,
    "explanation": "custom event accessors تأتي زوجاً مثل property، ويتحمل الكود تخزين المعالجات بنفسه."
  },
  {
    "id": "csharp-12-021",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "أي إسناد صحيح بفضل تباين delegate؟",
    "code": "Func<string> f = () => \"x\"; Func<object> g = f; Action<object> h = o => { }; Action<string> i = h;",
    "options": [
      "لا تباين في delegates إطلاقاً",
      "Func<string> إلى Func<object> وAction<object> إلى Action<string>",
      "Func<object> إلى Func<string>",
      "Action<string> إلى Action<object>"
    ],
    "answer": 1,
    "explanation": "الإرجاع covariant فيقبل الأخص مكان الأعم، والمعامل contravariant فيقبل الأعم مكان الأخص."
  },
  {
    "id": "csharp-12-022",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "لماذا يُنصح بحفظ delegate في متغير عند الاشتراك إذا أردنا إلغاءه لاحقاً؟",
    "options": [
      "لأن -= لا تعمل مع lambda إطلاقاً",
      "لأن الاشتراك بلا متغير يسبب خطأ تجميع",
      "لأن كتابة lambda جديدة عند -= قد لا تطابق المعالج المشترك فلا تزيله",
      "لأن المتغير يجعل الحدث static"
    ],
    "answer": 2,
    "explanation": "إلغاء الاشتراك يحتاج delegate مساوياً في الهدف والmethod، وحفظ المرجع يضمن التطابق."
  },
  {
    "id": "csharp-12-023",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "ما ميزة event على حقل delegate عام؟",
    "options": [
      "يمنع الاشتراك من أكثر من معالج",
      "يلغي الحاجة إلى delegate أصلاً",
      "يجعل المعالجات أسرع حتماً",
      "يمنع الخارج من إطلاقه أو استبدال قائمة معالجيه ويقصرهم على الاشتراك والإلغاء"
    ],
    "answer": 3,
    "explanation": "event يغلّف delegate فيحمي قائمة الاستدعاء من العبث الخارجي."
  },
  {
    "id": "csharp-12-024",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "هل يجوز إسناد Func<int, bool> مباشرة إلى متغير Predicate<int>؟",
    "code": "Func<int, bool> f = x => x > 0; Predicate<int> p = f;",
    "options": [
      "لا، لأن أنواع delegate اسمية رغم تطابق التوقيع",
      "لا إلا إذا كانا static",
      "نعم، التوقيع المتطابق يكفي",
      "نعم بشرط التحويل الضمني العددي"
    ],
    "answer": 0,
    "explanation": "تطابق التوقيع لا يجعل نوعي delegate متماثلين؛ يلزم تغليف مثل x => f(x)."
  },
  {
    "id": "csharp-12-025",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "إلى أي نوعين يمكن أن تتحول lambda نفسها بحسب سياق الإسناد؟",
    "options": [
      "class أو interface",
      "delegate قابل للتنفيذ أو Expression tree يصف بنيتها",
      "enum أو struct",
      "مصفوفة أو قائمة"
    ],
    "answer": 1,
    "explanation": "lambda قابلة للتحول إلى Func أو إلى Expression<Func<>> التي تمثلها كبيانات قابلة للفحص والترجمة."
  },
  {
    "id": "csharp-12-026",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "medium",
    "question": "ماذا يعني method group conversion مثل Func<int, int> f = Math.Abs;؟",
    "options": [
      "إنشاء صنف جديد باسم Abs",
      "نسخ كود method إلى المتغير",
      "تحويل اسم method متوافقة التوقيع إلى delegate دون كتابة lambda",
      "استدعاء Math.Abs فوراً"
    ],
    "answer": 2,
    "explanation": "اسم method وحده يتحول إلى delegate إذا طابق توقيعها النوع الهدف."
  },
  {
    "id": "csharp-12-027",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "hard",
    "question": "معالج أُضيف مرتين إلى multicast delegate ثم أُزيل مرة واحدة بـ-= . كم مرة يبقى؟",
    "options": [
      "خطأ تجميع",
      "صفر لأن الإزالة تحذف كل الظهورات",
      "مرتين لأن الإزالة لا تعمل مع التكرار",
      "مرة واحدة لأن الإزالة تحذف آخر ظهور مطابق"
    ],
    "answer": 3,
    "explanation": "Delegate.Remove يزيل آخر ظهور لقائمة المعالج المطابقة لا كل ظهوراتها."
  },
  {
    "id": "csharp-12-028",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "hard",
    "question": "متى يتساوى delegateان بمعنى عامل ==؟",
    "options": [
      "إذا تطابق الهدف والmethod وقائمة الاستدعاء بالترتيب",
      "إذا تطابق نوعاهما فقط",
      "إذا أعيدا القيمة نفسها",
      "لا يتساوى delegateان أبداً"
    ],
    "answer": 0,
    "explanation": "مساواة delegate تقارن قائمة الاستدعاء: الأهداف والmethods بالترتيب نفسه."
  },
  {
    "id": "csharp-12-029",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "hard",
    "question": "ماذا يمنع وصف lambda بكلمة static مثل static x => x + captured؟",
    "code": "int captured = 1; Func<int, int> f = static x => x + captured;",
    "options": [
      "إرجاع قيمة من lambda",
      "التقاط أي متغير محلي أو this، فيفشل التجميع عند محاولة الالتقاط",
      "تمرير معاملات إليها",
      "استدعاء lambda أكثر من مرة"
    ],
    "answer": 1,
    "explanation": "static lambda تعلن أنها لا تلتقط شيئاً، فيتحقق المترجم ويتجنب تخصيص closure غير مقصود."
  },
  {
    "id": "csharp-12-030",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "hard",
    "question": "ما نوع المتغير في var add = (int a, int b) => a + b; منذ C# 10؟",
    "code": "var add = (int a, int b) => a + b;",
    "options": [
      "خطأ تجميع لأن var لا يقبل lambda",
      "object",
      "Func<int, int, int> بفضل natural type للـlambda",
      "dynamic"
    ],
    "answer": 2,
    "explanation": "عند توفر أنواع المعاملات ونوع إرجاع واضح يستنتج المترجم نوع delegate طبيعياً."
  },
  {
    "id": "csharp-12-031",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "hard",
    "question": "لماذا يُفضَّل نسخ event إلى متغير محلي قبل فحص null وإطلاقه في كود متعدد الخيوط؟",
    "options": [
      "لمنع المعالجات من التنفيذ بالتوازي",
      "لتحويل الحدث إلى نسخة static",
      "لإلغاء اشتراك الجميع بعد الإطلاق",
      "لالتقاط لقطة ثابتة من قائمة المعالجات فلا يتغير بين الفحص والاستدعاء"
    ],
    "answer": 3,
    "explanation": "النسخ المحلي يجمد اللقطة، فإلغاء اشتراك متزامن لا يسبب null بعد الفحص."
  },
  {
    "id": "csharp-12-032",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "hard",
    "question": "ما الفرق في أمان الخيوط بين field-like event وcustom add يكتب _handlers += value; ببساطة؟",
    "options": [
      "الأول يولّد تحديثاً ذرياً بـInterlocked والثاني قد يفقد اشتراكات عند التزامن",
      "كلاهما يمنع التزامن تلقائياً",
      "لا علاقة للاشتراك بالخيوط",
      "الثاني آمن دائماً والأول لا"
    ],
    "answer": 0,
    "explanation": "المترجم يجعل اشتراك field-like event ذرياً، بينما الجمع البسيط قراءة وتعديل وكتابة غير ذرية."
  },
  {
    "id": "csharp-12-033",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "hard",
    "question": "كيف يُنفَّذ event من واجهة تنفيذاً صريحاً داخل صنف؟",
    "options": [
      "لا يمكن تنفيذ event صراحة",
      "event EventHandler I.Changed { add { } remove { } } دون محدد وصول",
      "public event EventHandler I.Changed;",
      "private event EventHandler Changed; فقط"
    ],
    "answer": 1,
    "explanation": "التنفيذ الصريح للحدث يستخدم اسم الواجهة مع add وremove وبلا accessibility."
  },
  {
    "id": "csharp-12-034",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "hard",
    "question": "لماذا يُعد إسناد async lambda إلى Action ممارسة خطرة؟",
    "options": [
      "لأن Action لا يقبل lambda إطلاقاً",
      "لأنها تتحول إلى حدث تلقائياً",
      "لأنها تصبح async void فلا يمكن انتظارها وقد تضيع استثناءاتها",
      "لأنها تمنع استخدام await داخلها"
    ],
    "answer": 2,
    "explanation": "Action بلا إرجاع يجعل lambda من نوع async void؛ الأفضل Func<Task> لانتظارها ومعالجة أخطائها."
  },
  {
    "id": "csharp-12-035",
    "topic": "Delegates, events and lambda expressions",
    "difficulty": "hard",
    "question": "لماذا يفشل إسناد Func<int> إلى Func<object> رغم أن int يتحول إلى object؟",
    "options": [
      "لأن الإرجاع contravariant لا covariant",
      "لأن int نوع مرجعي مخفي",
      "لأن Func لا يقبل object",
      "لأن تباين delegate لا ينطبق على الأنواع القيمية"
    ],
    "answer": 3,
    "explanation": "variance في generics مقصورة على الأنواع المرجعية، والأنواع القيمية ثابتة invariant."
  },
  {
    "id": "csharp-13-001",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "ما الفائدة الأساسية من Generic Class مثل Box<T>؟",
    "code": "class Box<T> { public T Value { get; set; } }",
    "options": [
      "Type Safety مع إعادة استخدام الكود لأنواع مختلفة دون Cast",
      "تحويل كل القيم تلقائياً إلى string",
      "إلغاء الحاجة إلى Constructors",
      "جعل الكلاس Static دائماً"
    ],
    "answer": 0,
    "explanation": "Generics تتحقق من النوع وقت Compile وتعيد استخدام التعريف نفسه لأنواع متعددة."
  },
  {
    "id": "csharp-13-002",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "لماذا تُفضَّل List<int> على ArrayList عند تخزين أعداد صحيحة؟",
    "options": [
      "لأن ArrayList لا تستطيع النمو ديناميكياً",
      "تتجنب Boxing وUnboxing وتكشف أخطاء النوع وقت Compile",
      "لأن List<int> تخزن العناصر مرتبة دائماً",
      "لأن ArrayList تعمل فقط مع string"
    ],
    "answer": 1,
    "explanation": "List<T> مخصصة للنوع، بينما ArrayList تخزن object وتسبب Boxing ومخاطر Cast."
  },
  {
    "id": "csharp-13-003",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "ماذا يحدث عند إضافة مفتاح موجود أصلاً باستخدام dictionary[key] = value في Dictionary<TKey,TValue>؟",
    "code": "var d = new Dictionary<string,int>{[\"a\"]=1};\nd[\"a\"]=2;",
    "options": [
      "يُرمى ArgumentException دائماً",
      "تُحفظ قيمتان للمفتاح نفسه",
      "تُستبدل القيمة القديمة بـ 2",
      "يُحذف المفتاح"
    ],
    "answer": 2,
    "explanation": "Indexer setter يضيف المفتاح إن غاب ويستبدل قيمته إن وُجد، بخلاف Add التي ترمي عند التكرار."
  },
  {
    "id": "csharp-13-004",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "ما الخاصية الجوهرية لـ HashSet<T>؟",
    "code": "var s = new HashSet<int> { 1, 1, 2 };",
    "options": [
      "يحتفظ بالعناصر مرتبة تصاعدياً دائماً",
      "يسمح بالوصول بالفهرس Index",
      "يخزن أزواج مفتاح وقيمة",
      "لا يحتفظ بعناصر مكررة وفق Equality Comparer"
    ],
    "answer": 3,
    "explanation": "HashSet مجموعة بلا تكرار، ولا يضمن ترتيب تعداد معيناً."
  },
  {
    "id": "csharp-13-005",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "أي عملية تزيل وتعيد آخر عنصر أُضيف إلى Stack<T>؟",
    "options": [
      "Pop",
      "Dequeue",
      "Peek",
      "RemoveAt"
    ],
    "answer": 0,
    "explanation": "Stack يعمل بمبدأ LIFO، وPop يزيل العنصر الأعلى ويعيده، بينما Peek يعيده دون إزالة."
  },
  {
    "id": "csharp-13-006",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "ما ترتيب خروج العناصر من Queue<T>؟",
    "options": [
      "LIFO: آخر عنصر دخل يخرج أولاً",
      "FIFO: أول عنصر دخل يخرج أولاً",
      "حسب Hash Code",
      "حسب الحجم تصاعدياً"
    ],
    "answer": 1,
    "explanation": "Queue طابور FIFO، تضيف Enqueue في النهاية وتزيل Dequeue من المقدمة."
  },
  {
    "id": "csharp-13-007",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "ماذا يعني القيد where T : class؟",
    "code": "void M<T>(T x) where T : class { }",
    "options": [
      "يجب أن يكون T كلاساً مجرداً Abstract فقط",
      "يجب أن يرث T من كلاس اسمه class",
      "يجب أن يكون T نوعاً مرجعياً Reference Type",
      "يمنع استخدام T داخل الكلاس"
    ],
    "answer": 2,
    "explanation": "قيد class يسمح بالأنواع المرجعية، بما فيها Interfaces وDelegates وArrays."
  },
  {
    "id": "csharp-13-008",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "ماذا يعني القيد where T : struct؟",
    "options": [
      "يجب أن يكون T من نوع string",
      "يجب أن يملك T Constructor بلا معاملات فقط",
      "يجب أن يكون T مرجعياً",
      "يجب أن يكون T نوع قيمة غير قابل لـ Nullable"
    ],
    "answer": 3,
    "explanation": "struct يقيد T بأنواع القيمة، ويستبعد الأنواع القابلة لـ null مثل int?."
  },
  {
    "id": "csharp-13-009",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "متى يلزم القيد where T : new()؟",
    "code": "T Create<T>() where T : new() => new T();",
    "options": [
      "عند إنشاء new T() داخل الكود العام",
      "عند مقارنة قيمتين من T",
      "عند تخزين T في List",
      "عند تحويل T إلى string"
    ],
    "answer": 0,
    "explanation": "new() يضمن وجود Public Parameterless Constructor يسمح بـ new T()."
  },
  {
    "id": "csharp-13-010",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "ما الذي يتيحه القيد where T : IComparable<T> داخل الدالة؟",
    "options": [
      "إنشاء نسخة من T دائماً",
      "استدعاء CompareTo على قيم T بأمان نوعي",
      "استخدام T كمفتاح Dictionary حتماً",
      "تحويل T إلى رقم"
    ],
    "answer": 1,
    "explanation": "القيد يضمن تنفيذ الواجهة، فيصبح CompareTo متاحاً دون Cast."
  },
  {
    "id": "csharp-13-011",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "ما قيمة default(T) عندما يكون T هو int؟",
    "options": [
      "null",
      "قيمة عشوائية",
      "0",
      "يُرمى استثناء"
    ],
    "answer": 2,
    "explanation": "default لأنواع القيمة هو تصفيرها، فلـ int تكون 0، وللأنواع المرجعية تكون null."
  },
  {
    "id": "csharp-13-012",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "ماذا يوفر IReadOnlyList<T> للمستهلك؟",
    "code": "IReadOnlyList<int> r = new List<int> { 1, 2 };",
    "options": [
      "ضمان أن البيانات لن تتغير أبداً من أي مصدر",
      "فرزاً تلقائياً للعناصر",
      "بحثاً بمفتاح",
      "Count وIndexer للقراءة دون عمليات إضافة أو حذف في الواجهة"
    ],
    "answer": 3,
    "explanation": "الواجهة تعرض القراءة والفهرسة فقط، لكنها لا تضمن Immutability للمصدر الخلفي."
  },
  {
    "id": "csharp-13-013",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "ما ميزة LinkedList<T> عند إدخال عنصر بعد Node معروف لديك؟",
    "options": [
      "الإدخال O(1) دون إزاحة عناصر أخرى",
      "الوصول بالفهرس O(1)",
      "فرز تلقائي بعد الإدخال",
      "استهلاك ذاكرة أقل دائماً من Array"
    ],
    "answer": 0,
    "explanation": "مع وجود العقدة، يعدّل AddAfter روابط الجيران فقط، بينما List قد تزيح عناصر كثيرة."
  },
  {
    "id": "csharp-13-014",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "كيف تُرتَّب مفاتيح SortedDictionary<TKey,TValue> عند التعداد؟",
    "code": "var d = new SortedDictionary<string,int> { [\"b\"]=2, [\"a\"]=1 };",
    "options": [
      "وفق ترتيب الإدخال دائماً",
      "وفق Comparer الخاص بالمفاتيح",
      "وفق Hash Code",
      "عشوائياً"
    ],
    "answer": 1,
    "explanation": "SortedDictionary يحافظ على المفاتيح مرتبة بالـ Comparer الافتراضي أو الممرر."
  },
  {
    "id": "csharp-13-015",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "عند تعداد Dictionary<string,int> ما نوع كل عنصر؟",
    "options": [
      "Tuple<string,string>",
      "int فقط",
      "KeyValuePair<string,int>",
      "object[]"
    ],
    "answer": 2,
    "explanation": "تعداد القاموس يعطي أزواجاً فيها Key وValue."
  },
  {
    "id": "csharp-13-016",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "كيف تستنتج الدالة العامة نوع T في الاستدعاء التالي؟",
    "code": "void Print<T>(T value) {}\nPrint(42);",
    "options": [
      "من اسم الدالة",
      "يكون دائماً object",
      "من نوع المتغير المستقبِل فقط",
      "من نوع الوسيط الممرر، فيكون int"
    ],
    "answer": 3,
    "explanation": "Type Inference يستنتج T من الوسائط، وهنا الوسيط int."
  },
  {
    "id": "csharp-13-017",
    "topic": "Generics and advanced collections",
    "difficulty": "easy",
    "question": "أي عبارة صحيحة عن List<T>.Count وCapacity؟",
    "options": [
      "Count عدد العناصر الفعلي، وCapacity سعة المخزن الداخلي الحالية",
      "هما متساويان دائماً",
      "Capacity عدد العناصر وCount السعة",
      "Capacity لا تتغير أبداً بعد الإنشاء"
    ],
    "answer": 0,
    "explanation": "قد تكون السعة أكبر من العدد لتقليل إعادة التخصيص عند النمو."
  },
  {
    "id": "csharp-13-018",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "ما الترتيب الصحيح للقيود في where T : class, IDisposable, new()؟",
    "options": [
      "new() أولاً دائماً",
      "قيد النوع المرجعي أولاً وnew() أخيراً",
      "الواجهات قبل class دائماً",
      "الترتيب حر تماماً"
    ],
    "answer": 1,
    "explanation": "قواعد C# تشترط Primary Constraint أولاً وConstructor Constraint أخيراً."
  },
  {
    "id": "csharp-13-019",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "ماذا يضمن القيد where T : Animal؟",
    "options": [
      "T يساوي Animal حصراً دون مشتقات",
      "Animal مشتق من T",
      "T هو Animal أو مشتق منه، فتتاح أعضاؤه",
      "T يملك Constructor فارغاً"
    ],
    "answer": 2,
    "explanation": "Base Class Constraint يسمح بالنوع الأساسي ومشتقاته ويتيح أعضاء الأساسي."
  },
  {
    "id": "csharp-13-020",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "لماذا يمكن إسناد IEnumerable<string> إلى IEnumerable<object>؟",
    "code": "IEnumerable<string> s = new[] { \"a\" };\nIEnumerable<object> o = s;",
    "options": [
      "لأن List<string> ترث List<object>",
      "لأن string وobject نوع واحد",
      "لأن Generics تُمحى وقت التشغيل",
      "لأن IEnumerable<out T> Covariant وT يظهر في موضع إخراج فقط"
    ],
    "answer": 3,
    "explanation": "out تعني أن T يُنتَج ولا يُستهلَك، فيكون التحويل آمناً لأن كل string هو object."
  },
  {
    "id": "csharp-13-021",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "لماذا يمكن إسناد Action<object> إلى Action<string>؟",
    "options": [
      "لأن Action<in T> Contravariant: من يقبل object يقبل string",
      "لأن Action Covariant دائماً",
      "لأن string يرث من Action",
      "لأن Delegates بلا أنواع"
    ],
    "answer": 0,
    "explanation": "in تعني أن T يُستهلَك كمدخل، فالدالة القادرة على معالجة object آمنة لمعالجة string."
  },
  {
    "id": "csharp-13-022",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "لماذا لا يُسمح بإسناد List<string> إلى List<object> رغم أن string مشتق من object؟",
    "code": "List<string> s = new();\nList<object> o = s; // ?",
    "options": [
      "لأن List لا تقبل string",
      "لأن List<T> Invariant، وإلا أمكن إضافة int عبر مرجع object",
      "لأن التحويل يحتاج async",
      "لأن object نوع قيمة"
    ],
    "answer": 1,
    "explanation": "List<T> تنتج T وتستهلكه معاً عبر Add، فتغيير النوع غير آمن ويُمنع وقت Compile."
  },
  {
    "id": "csharp-13-023",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "ما نتيجة الكود التالي؟",
    "code": "string[] a = {\"x\"};\nobject[] b = a;\nb[0] = 42;",
    "options": [
      "ينجح ويصبح العنصر 42",
      "خطأ Compile عند الإسناد الثاني",
      "ArrayTypeMismatchException وقت التشغيل",
      "NullReferenceException"
    ],
    "answer": 2,
    "explanation": "Arrays في C# Covariant للأنواع المرجعية، لكن فحص نوع التخزين وقت التشغيل يمنع وضع int في string[]."
  },
  {
    "id": "csharp-13-024",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "ماذا تفعل HashSet<T>.UnionWith(other)؟",
    "code": "var s = new HashSet<int> { 1, 2 };\ns.UnionWith(new[] { 2, 3 });",
    "options": [
      "تعيد مجموعة جديدة وتترك الأصلية دون تغيير",
      "تحذف العناصر المشتركة",
      "تفرز المجموعة",
      "تضيف عناصر other غير الموجودة إلى المجموعة نفسها في مكانها"
    ],
    "answer": 3,
    "explanation": "UnionWith عملية معدِّلة In-place، بخلاف LINQ Union التي تعيد تسلسلاً جديداً."
  },
  {
    "id": "csharp-13-025",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "عند استخدام كلاس مخصص داخل HashSet<T> دون Comparer مخصص، على ماذا تعتمد المساواة؟",
    "options": [
      "على Equals وGetHashCode الخاصين بالنوع",
      "على ترتيب الإدخال",
      "على اسم الكلاس",
      "على ToString فقط"
    ],
    "answer": 0,
    "explanation": "HashSet يستخدم EqualityComparer<T>.Default الذي يعتمد على Equals وGetHashCode."
  },
  {
    "id": "csharp-13-026",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "ما الفرق العملي الأهم بين Dictionary وSortedDictionary في البحث؟",
    "options": [
      "كلاهما O(n) دائماً",
      "Dictionary متوسط O(1) تقريباً، وSortedDictionary ‏O(log n) مع ترتيب بالمفتاح",
      "SortedDictionary أسرع دائماً لأنه مرتب",
      "Dictionary يرتب المفاتيح أيضاً"
    ],
    "answer": 1,
    "explanation": "القاموس العادي يعتمد Hashing، بينما المرتب شجرة متوازنة توفر تعداداً مرتباً مقابل بحث لوغاريتمي."
  },
  {
    "id": "csharp-13-027",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "لماذا الوصول إلى العنصر رقم 5000 في LinkedList<T> بطيء نسبياً؟",
    "options": [
      "لأنه يفرز القائمة أولاً",
      "لأنه ينسخ القائمة كلها",
      "لأنه يتنقل عبر العقد من البداية أو النهاية O(n)",
      "لأنه يستخدم Hashing"
    ],
    "answer": 2,
    "explanation": "لا يوجد Indexer فعّال؛ الوصول الموضعي يتطلب عبور الروابط."
  },
  {
    "id": "csharp-13-028",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "ما فائدة ConcurrentDictionary<TKey,TValue>.GetOrAdd؟",
    "options": [
      "فرز القاموس أثناء الإضافة",
      "حذف القيم القديمة تلقائياً",
      "تحويل القاموس إلى List",
      "الحصول على القيمة أو إضافتها بعملية آمنة للخيوط دون قفل خارجي"
    ],
    "answer": 3,
    "explanation": "GetOrAdd مصممة للوصول المتزامن وتتجنب سباقات الفحص ثم الإضافة اليدوية."
  },
  {
    "id": "csharp-13-029",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "لماذا يُفضَّل TryDequeue على فحص IsEmpty ثم Dequeue في ConcurrentQueue<T>؟",
    "options": [
      "لأن الفحص والإزالة خطوتان قد يتغير بينهما حال الطابور بخيط آخر",
      "لأن TryDequeue تفرز العناصر",
      "لأن Dequeue غير موجودة إطلاقاً في أي Queue",
      "لأن TryDequeue تعمل فقط على الخيط الرئيسي"
    ],
    "answer": 0,
    "explanation": "TryDequeue عملية ذرية نسبياً تعيد bool وتتجنب Race Condition بين الفحص والإزالة."
  },
  {
    "id": "csharp-13-030",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "أي عبارة صحيحة عن ConcurrentBag<T>؟",
    "options": [
      "تضمن FIFO دائماً",
      "مجموعة آمنة للخيوط دون ضمان ترتيب خروج العناصر",
      "تضمن LIFO دائماً",
      "تمنع التكرار مثل HashSet"
    ],
    "answer": 1,
    "explanation": "Bag لا تعد بترتيب، بخلاف ConcurrentQueue وConcurrentStack."
  },
  {
    "id": "csharp-13-031",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "ماذا يمنع IReadOnlyDictionary<TKey,TValue> مقارنة بـ Dictionary؟",
    "options": [
      "يمنع قراءة القيم",
      "يمنع تعداد المفاتيح",
      "لا يعرض Add أو Remove أو Setter للـ Indexer عبر الواجهة",
      "يجعل المفاتيح مرتبة"
    ],
    "answer": 2,
    "explanation": "الواجهة للقراءة فقط: بحث وقيم ومفاتيح دون تعديل معلن."
  },
  {
    "id": "csharp-13-032",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "أي إسناد صحيح بفضل Contravariance؟",
    "options": [
      "IComparer<string> إلى IComparer<object>",
      "List<object> إلى List<string>",
      "IEnumerable<object> إلى IEnumerable<string>",
      "IComparer<object> إلى IComparer<string>"
    ],
    "answer": 3,
    "explanation": "IComparer<in T> يستهلك T، فمقارِن object يستطيع مقارنة string."
  },
  {
    "id": "csharp-13-033",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "ما فائدة القيد where T : IEquatable<T> مقارنة بالاعتماد على object.Equals؟",
    "options": [
      "مساواة مخصصة للنوع نفسه دون Boxing لأنواع القيمة غالباً",
      "يمنع استخدام T في HashSet",
      "يجعل T قابلاً للفرز",
      "يضمن Constructor فارغاً"
    ],
    "answer": 0,
    "explanation": "IEquatable<T>.Equals(T) تتجنب تحويل أنواع القيمة إلى object."
  },
  {
    "id": "csharp-13-034",
    "topic": "Generics and advanced collections",
    "difficulty": "medium",
    "question": "إذا مررت List<int> كـ IReadOnlyList<int> ثم أضفت عنصراً عبر مرجع List الأصلي، ماذا يرى المستهلك؟",
    "options": [
      "لا يراه أبداً لأن الواجهة تجمّد البيانات",
      "يرى العنصر الجديد لأن الواجهة لا تنسخ البيانات",
      "يُرمى استثناء عند الإضافة",
      "تُنسخ القائمة تلقائياً"
    ],
    "answer": 1,
    "explanation": "IReadOnlyList واجهة عرض لا نسخة ولا تجميد، فتغيير المصدر ينعكس عليها."
  },
  {
    "id": "csharp-13-035",
    "topic": "Generics and advanced collections",
    "difficulty": "hard",
    "question": "أين يمكن إعلان Variance بـ in/out في C#؟",
    "options": [
      "في أي Generic Type",
      "في Classes فقط",
      "في Interfaces وDelegates فقط، لا في Classes أو Structs",
      "في الدوال العامة فقط"
    ],
    "answer": 2,
    "explanation": "Variance خاصية واجهات وDelegates لأن سلامتها تعتمد على مواضع ظهور T."
  },
  {
    "id": "csharp-13-036",
    "topic": "Generics and advanced collections",
    "difficulty": "hard",
    "question": "لماذا يُمنع استخدام out T كمعامل إدخال في دالة داخل الواجهة؟",
    "options": [
      "لأن out تعني static",
      "لأن المعاملات لا تقبل Generics",
      "لأن الواجهات لا تحتوي دوال",
      "لأنه قد يسمح بإدخال نوع غير متوافق عبر مرجع Covariant"
    ],
    "answer": 3,
    "explanation": "out T يجب أن يظهر في مواضع إخراج فقط حفاظاً على Type Safety."
  },
  {
    "id": "csharp-13-037",
    "topic": "Generics and advanced collections",
    "difficulty": "hard",
    "question": "لماذا يُمنع إرجاع in T من دالة في واجهة Contravariant؟",
    "options": [
      "لأن المستهلك قد يتوقع نوعاً أضيق مما يعيده التنفيذ فعلياً",
      "لأن in تعني private",
      "لأن الإرجاع يحتاج new()",
      "لأن Delegates لا تعيد قيماً"
    ],
    "answer": 0,
    "explanation": "in T للاستهلاك فقط، وإخراجه يكسر ضمان النوع."
  },
  {
    "id": "csharp-13-038",
    "topic": "Generics and advanced collections",
    "difficulty": "hard",
    "question": "ماذا يحدث لحقل Static داخل كلاس عام عند استخدام Counter<int> وCounter<string>؟",
    "code": "class Counter<T>{ public static int N; }",
    "options": [
      "يتشاركان الحقل نفسه دائماً",
      "لكل Closed Type نسخته المستقلة من الحقل",
      "يُمنع Static داخل Generics",
      "تتصفر القيمة عند كل استخدام"
    ],
    "answer": 1,
    "explanation": "كل تركيبة أنواع مغلقة نوع مستقل وقت التشغيل وله Static Fields خاصة به."
  },
  {
    "id": "csharp-13-039",
    "topic": "Generics and advanced collections",
    "difficulty": "hard",
    "question": "كيف يرث كلاس مشتق غير عام من قاعدة عامة مقيدة؟",
    "options": [
      "يحذف القيد من القاعدة",
      "يرث دون تحديد أي نوع",
      "يحدد نوعاً ملموساً مثل class StringBox : Box<string> فيستوفي القيد",
      "يحوّل T إلى object تلقائياً دائماً"
    ],
    "answer": 2,
    "explanation": "عند إغلاق النوع بنوع ملموس يجب أن يستوفي ذلك النوع قيود القاعدة."
  },
  {
    "id": "csharp-13-040",
    "topic": "Generics and advanced collections",
    "difficulty": "hard",
    "question": "ما خطر تغيير خاصية تدخل في GetHashCode بعد وضع الكائن في HashSet؟",
    "options": [
      "يُفرز الكائن تلقائياً",
      "يتحول الكائن إلى null",
      "يُحذف الكائن فوراً",
      "قد لا يعثر البحث على الكائن لأنه في Bucket مختلف عن Hash الجديد"
    ],
    "answer": 3,
    "explanation": "HashSet يضع العنصر وفق Hash وقت الإدخال، فتغييره يكسر البحث والحذف."
  },
  {
    "id": "csharp-13-041",
    "topic": "Generics and advanced collections",
    "difficulty": "hard",
    "question": "في ConcurrentDictionary.GetOrAdd مع Value Factory، ما التحذير الدقيق؟",
    "options": [
      "قد تُستدعى Factory أكثر من مرة تحت التنافس، لكن قيمة واحدة فقط تُخزَّن",
      "Factory تُستدعى مرة واحدة مضموناً دائماً",
      "Factory لا تُستدعى أبداً",
      "تُخزَّن كل القيم المنتجة"
    ],
    "answer": 0,
    "explanation": "التوثيق لا يضمن استدعاءً واحداً للـ Factory، فلا تضع فيها آثاراً جانبية غير قابلة للتكرار."
  },
  {
    "id": "csharp-13-042",
    "topic": "Generics and advanced collections",
    "difficulty": "hard",
    "question": "إذا أُنشئ SortedDictionary بمقارِن StringComparer.OrdinalIgnoreCase، فما مصير المفتاحين \"Key\" و\"KEY\"؟",
    "options": [
      "يُحفظان منفصلين دائماً",
      "يُعدّان مفتاحاً واحداً لأن Comparer يحدد الهوية والترتيب معاً",
      "يُرمى خطأ Compile",
      "يتحولان إلى أحرف صغيرة في التخزين"
    ],
    "answer": 1,
    "explanation": "في البنى المرتبة، تساوي المقارِن بصفر يعني المفتاح نفسه."
  },
  {
    "id": "csharp-13-043",
    "topic": "Generics and advanced collections",
    "difficulty": "hard",
    "question": "ماذا يحدث عند AddAfter بعقدة تنتمي إلى LinkedList أخرى؟",
    "options": [
      "تُنقل العقدة تلقائياً إلى القائمة الجديدة",
      "تُنسخ العقدة بصمت",
      "InvalidOperationException",
      "لا يحدث شيء"
    ],
    "answer": 2,
    "explanation": "العقدة مرتبطة بقائمتها المالكة، واستخدامها في قائمة أخرى غير صالح."
  },
  {
    "id": "csharp-13-044",
    "topic": "Generics and advanced collections",
    "difficulty": "hard",
    "question": "لماذا Covariance في IReadOnlyList<T> آمن بينما Array Covariance قد يفشل وقت التشغيل؟",
    "options": [
      "لأن IReadOnlyList ينسخ العناصر",
      "لأن Arrays لا تعرف أنواعها",
      "لأن object لا يقبل string",
      "لأن الواجهة لا تسمح بكتابة عناصر، بينما Array يسمح بالتخزين فيحتاج فحصاً وقت التشغيل"
    ],
    "answer": 3,
    "explanation": "غياب عمليات الإدخال يجعل قراءة string كـ object آمنة دائماً."
  },
  {
    "id": "csharp-13-045",
    "topic": "Generics and advanced collections",
    "difficulty": "hard",
    "question": "ما نتيجة مقارنة قيمتين من T غير مقيد باستخدام == داخل دالة عامة؟",
    "code": "bool Same<T>(T a,T b)=> a==b;",
    "options": [
      "تُقارَن كمراجع object، فلا تُستخدم مساواة القيمة المخصصة لأنواع القيمة",
      "تستدعي IEquatable<T> تلقائياً",
      "خطأ Compile دائماً",
      "تقارن Hash Code فقط"
    ],
    "answer": 0,
    "explanation": "دون قيد، يُربط == بمساواة المراجع بعد التحويل إلى object، لذا يُفضَّل EqualityComparer<T>.Default."
  },
  {
    "id": "csharp-14-001",
    "topic": "LINQ",
    "difficulty": "easy",
    "question": "ماذا تفعل Where في LINQ؟",
    "code": "var r = new[] { 1, 2, 3 }.Where(x => x > 1);",
    "options": [
      "تحوّل كل عنصر إلى نوع آخر",
      "تُبقي العناصر المحققة للشرط فقط",
      "تفرز العناصر",
      "تجمع العناصر في مجموعات"
    ],
    "answer": 1,
    "explanation": "Where عملية Filtering تعيد تسلسلاً بالعناصر المطابقة للـ Predicate."
  },
  {
    "id": "csharp-14-002",
    "topic": "LINQ",
    "difficulty": "easy",
    "question": "ماذا تفعل Select؟",
    "code": "var r = new[]{1,2}.Select(x=>x*10);",
    "options": [
      "تحذف العناصر الفردية",
      "تجمع الأعداد في قيمة واحدة",
      "تُسقط كل عنصر إلى قيمة جديدة، فالناتج 10 ثم 20",
      "تفرز تنازلياً"
    ],
    "answer": 2,
    "explanation": "Select هي Projection تطبق الدالة على كل عنصر."
  },
  {
    "id": "csharp-14-003",
    "topic": "LINQ",
    "difficulty": "easy",
    "question": "ما اتجاه الفرز الافتراضي في OrderBy؟",
    "code": "var r = new[] { 3, 1, 2 }.OrderBy(x => x);",
    "options": [
      "تنازلي دائماً",
      "حسب ترتيب الإدخال",
      "حسب Hash Code",
      "تصاعدي وفق Comparer الافتراضي"
    ],
    "answer": 3,
    "explanation": "OrderBy يفرز تصاعدياً بمفتاح الاختيار، وOrderByDescending عكسه."
  },
  {
    "id": "csharp-14-004",
    "topic": "LINQ",
    "difficulty": "easy",
    "question": "ماذا يعيد Count(predicate)؟",
    "code": "int n = new[] { 1, 2, 3, 4 }.Count(x => x % 2 == 0);",
    "options": [
      "عدد العناصر المحققة للشرط",
      "أول عنصر محقق",
      "مجموع العناصر",
      "bool يدل على الوجود"
    ],
    "answer": 0,
    "explanation": "Count مع Predicate يعدّ المطابقات فقط."
  },
  {
    "id": "csharp-14-005",
    "topic": "LINQ",
    "difficulty": "easy",
    "question": "متى يعيد Any() القيمة true؟",
    "code": "bool ok = new[] { 1, 2, 3 }.Any(x => x > 2);",
    "options": [
      "إذا حققت كل العناصر الشرط",
      "إذا وُجد عنصر واحد على الأقل، أو عنصر محقق للشرط عند تمريره",
      "إذا كان التسلسل فارغاً",
      "إذا كان العدد زوجياً"
    ],
    "answer": 1,
    "explanation": "Any اختبار وجود، ويتوقف عند أول مطابقة."
  },
  {
    "id": "csharp-14-006",
    "topic": "LINQ",
    "difficulty": "easy",
    "question": "ماذا يفعل First() على تسلسل فارغ؟",
    "options": [
      "يعيد null دائماً",
      "يعيد 0 دائماً",
      "يرمي InvalidOperationException",
      "يعيد تسلسلاً فارغاً"
    ],
    "answer": 2,
    "explanation": "First يشترط وجود عنصر، بينما FirstOrDefault يعيد القيمة الافتراضية."
  },
  {
    "id": "csharp-14-007",
    "topic": "LINQ",
    "difficulty": "easy",
    "question": "ما ناتج FirstOrDefault على int[] فارغ؟",
    "code": "int[] a={}; var r=a.FirstOrDefault();",
    "options": [
      "null",
      "استثناء",
      "-1 دائماً",
      "0"
    ],
    "answer": 3,
    "explanation": "القيمة الافتراضية لـ int هي 0."
  },
  {
    "id": "csharp-14-008",
    "topic": "LINQ",
    "difficulty": "easy",
    "question": "كيف ترتبط Query Syntax بـ Method Syntax؟",
    "code": "var q = from x in new[] { 1, 2, 3 }\n        where x > 1\n        select x * 10;",
    "options": [
      "يترجمها Compiler إلى استدعاءات دوال مثل Where وSelect",
      "هي لغة SQL منفصلة تُنفذ في قاعدة البيانات دائماً",
      "لا يمكن خلطهما أبداً",
      "Query Syntax أسرع دائماً"
    ],
    "answer": 0,
    "explanation": "الصيغتان متكافئتان غالباً، والاستعلام يُترجم لاستدعاءات Extension Methods."
  },
  {
    "id": "csharp-14-009",
    "topic": "LINQ",
    "difficulty": "easy",
    "question": "ما أثر استدعاء ToList() على استعلام LINQ؟",
    "code": "var q = new[] { 1, 2, 3 }.Where(x => x > 1);\nvar list = q.ToList();",
    "options": [
      "يؤجل التنفيذ أكثر",
      "يُنفِّذ الاستعلام فوراً ويخزن النتائج في List",
      "يحذف التكرار",
      "يفرز النتائج"
    ],
    "answer": 1,
    "explanation": "ToList عملية Materialization تجبر التعداد وتخزن النتيجة."
  },
  {
    "id": "csharp-14-010",
    "topic": "LINQ",
    "difficulty": "easy",
    "question": "ما ناتج الاستعلام؟",
    "code": "var r=new[]{1,2,3,4}.Where(x=>x%2==0).Select(x=>x+1).ToList();",
    "options": [
      "2, 4",
      "1, 3",
      "3, 5",
      "3, 4, 5"
    ],
    "answer": 2,
    "explanation": "الزوجيان 2 و4، وبعد إضافة 1 يصبحان 3 و5."
  },
  {
    "id": "csharp-14-011",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "ماذا يحدث هنا بسبب Deferred Execution؟",
    "code": "var list=new List<int>{1,2};\nvar q=list.Where(x=>x>1);\nlist.Add(3);\nvar r=q.ToList();",
    "options": [
      "r تحتوي 2 فقط لأن الاستعلام نُفذ عند تعريفه",
      "يُرمى استثناء لتعديل القائمة",
      "r فارغة",
      "r تحتوي 2 و3 لأن الاستعلام نُفذ عند ToList بعد الإضافة"
    ],
    "answer": 3,
    "explanation": "تعريف الاستعلام لا ينفذه؛ التنفيذ عند التعداد فيرى حالة المصدر وقتها."
  },
  {
    "id": "csharp-14-012",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "ما خطر تعداد استعلام مؤجل مرتين إذا كان مصدره مكلفاً أو متغيراً؟",
    "options": [
      "يُعاد تنفيذ الاستعلام في كل تعداد وقد تختلف النتائج",
      "يُخزَّن تلقائياً بعد أول تعداد",
      "يتحول إلى Array دائماً",
      "يُمنع التعداد الثاني"
    ],
    "answer": 0,
    "explanation": "LINQ لا يخزن النتائج ضمنياً؛ استخدم ToList عند الحاجة لإعادة الاستخدام."
  },
  {
    "id": "csharp-14-013",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "ماذا تفعل SelectMany؟",
    "code": "var r=new[]{new[]{1,2},new[]{3}}.SelectMany(x=>x).ToList();",
    "options": [
      "تعيد تسلسلاً من المصفوفات كما هو",
      "تسطّح التسلسلات الداخلية إلى 1,2,3",
      "تجمع الأعداد في مجموع",
      "تحذف التكرار"
    ],
    "answer": 1,
    "explanation": "SelectMany تدمج كل تسلسل داخلي في تسلسل واحد مسطح."
  },
  {
    "id": "csharp-14-014",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "في GroupBy، ما الذي يمثله كل عنصر في الناتج؟",
    "code": "var groups = new[] { \"a\", \"bb\", \"c\" }.GroupBy(s => s.Length);",
    "options": [
      "عنصر واحد فقط من كل مجموعة",
      "عدد عناصر المجموعة فقط",
      "مجموعة IGrouping لها Key وعناصرها",
      "مفتاح دون عناصر"
    ],
    "answer": 2,
    "explanation": "كل مجموعة تحمل مفتاح التجميع وقابلة لتعداد عناصرها."
  },
  {
    "id": "csharp-14-015",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "ماذا يفعل Join الداخلي بعنصر لا يجد مقابلاً في التسلسل الآخر؟",
    "options": [
      "يظهر مع قيم null",
      "يُكرر مرة واحدة",
      "يرمي استثناء",
      "يُستبعد من الناتج"
    ],
    "answer": 3,
    "explanation": "Inner Join يُبقي المطابقات فقط، بخلاف Left Join المبني بـ GroupJoin وDefaultIfEmpty."
  },
  {
    "id": "csharp-14-016",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "كيف تفرز حسب القسم ثم الاسم داخل القسم؟",
    "code": "var people = new[] { (Dept:\"B\", Name:\"Zed\"), (Dept:\"A\", Name:\"Ann\") };\nvar r = people.OrderBy(p => p.Dept).ThenBy(p => p.Name);",
    "options": [
      "OrderBy(dept).ThenBy(name)",
      "OrderBy(dept).OrderBy(name)",
      "ThenBy(dept).OrderBy(name)",
      "OrderBy(name, dept)"
    ],
    "answer": 0,
    "explanation": "ThenBy يضيف مفتاحاً ثانوياً، بينما OrderBy ثانية تبدأ فرزاً جديداً يلغي أسبقية الأول."
  },
  {
    "id": "csharp-14-017",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "ما الفرق بين First وSingle عند وجود مطابقتين؟",
    "options": [
      "كلاهما يعيد الأولى",
      "First يعيد الأولى، وSingle يرمي InvalidOperationException",
      "Single يعيد الأخيرة",
      "First يرمي وSingle يعيد الأولى"
    ],
    "answer": 1,
    "explanation": "Single يشترط عنصراً واحداً بالضبط."
  },
  {
    "id": "csharp-14-018",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "ماذا يفعل SingleOrDefault عند وجود عنصرين؟",
    "options": [
      "يعيد الأول",
      "يعيد القيمة الافتراضية",
      "يرمي InvalidOperationException رغم OrDefault",
      "يعيد الأخير"
    ],
    "answer": 2,
    "explanation": "OrDefault تعالج الفراغ فقط، لا التعدد."
  },
  {
    "id": "csharp-14-019",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "أي تركيب يجلب الصفحة الثانية بحجم 10؟",
    "code": "var page = Enumerable.Range(1, 100).Skip(10).Take(10);",
    "options": [
      "Take(10).Skip(10)",
      "Skip(2).Take(10)",
      "Take(20).Skip(0)",
      "Skip(10).Take(10)"
    ],
    "answer": 3,
    "explanation": "نتخطى عناصر الصفحة الأولى العشرة ثم نأخذ عشرة."
  },
  {
    "id": "csharp-14-020",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "ما ناتج Aggregate هنا؟",
    "code": "var r=new[]{1,2,3}.Aggregate(10,(acc,x)=>acc+x);",
    "options": [
      "16",
      "6",
      "10",
      "60"
    ],
    "answer": 0,
    "explanation": "يبدأ التراكم من البذرة 10 ثم يجمع 1 و2 و3."
  },
  {
    "id": "csharp-14-021",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "ما الفرق بين Sum وAverage على تسلسل int فارغ؟",
    "options": [
      "كلاهما يعيد 0",
      "Sum يعيد 0 وAverage يرمي InvalidOperationException",
      "كلاهما يرمي",
      "Sum يرمي وAverage يعيد 0"
    ],
    "answer": 1,
    "explanation": "مجموع الفراغ معرف بصفر، بينما المتوسط غير معرف."
  },
  {
    "id": "csharp-14-022",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "ماذا يمرر الشكل Where((x,i)=>...) في i؟",
    "code": "var r = new[] { \"a\", \"b\", \"c\" }.Where((x, i) => i % 2 == 0);",
    "options": [
      "عدد العناصر المطابقة حتى الآن",
      "قيمة العنصر السابق",
      "فهرس العنصر الحالي في المصدر",
      "مفتاح الفرز"
    ],
    "answer": 2,
    "explanation": "بعض Overloads تمرر Index العنصر إلى الدالة."
  },
  {
    "id": "csharp-14-023",
    "topic": "LINQ",
    "difficulty": "medium",
    "question": "ما ناتج All على تسلسل فارغ مع أي شرط؟",
    "code": "bool r=new int[0].All(x=>x>0);",
    "options": [
      "false",
      "استثناء",
      "null",
      "true"
    ],
    "answer": 3,
    "explanation": "All صحيحة فراغياً Vacuous Truth لعدم وجود عنصر مخالف، بينما Any على الفراغ false."
  },
  {
    "id": "csharp-14-024",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "لماذا قد يعطي الاستعلام نتيجة غير متوقعة هنا؟",
    "code": "int limit=1;\nvar q=new[]{1,2,3}.Where(x=>x>limit);\nlimit=2;\nvar r=q.ToList();",
    "options": [
      "r هي 3 فقط لأن Lambda تلتقط المتغير نفسه ويُنفذ الاستعلام بعد تغييره",
      "r هي 2,3 لأن قيمة limit نُسخت عند التعريف",
      "يُرمى استثناء",
      "r فارغة"
    ],
    "answer": 0,
    "explanation": "Closure يلتقط المتغير لا قيمته، ومع Deferred Execution تُقرأ القيمة الجديدة."
  },
  {
    "id": "csharp-14-025",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "كيف تبني Left Outer Join في LINQ؟",
    "options": [
      "Join وحده يكفي دائماً",
      "GroupJoin ثم SelectMany مع DefaultIfEmpty للطرف الأيمن",
      "Union بين التسلسلين",
      "Except بين التسلسلين"
    ],
    "answer": 1,
    "explanation": "GroupJoin يحتفظ بكل عنصر أيسر، وDefaultIfEmpty يمثل غياب المقابل."
  },
  {
    "id": "csharp-14-026",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "ما ضمان OrderBy عند تساوي مفاتيح عنصرين؟",
    "options": [
      "يُعكس ترتيبهما دائماً",
      "ترتيبهما عشوائي",
      "فرز مستقر Stable يحافظ على ترتيبهما الأصلي النسبي",
      "يُحذف أحدهما"
    ],
    "answer": 2,
    "explanation": "توثيق LINQ يضمن Stability لعمليات الفرز."
  },
  {
    "id": "csharp-14-027",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "ماذا يفعل Aggregate دون بذرة على تسلسل فارغ؟",
    "options": [
      "يعيد default دائماً",
      "يعيد 0 لأي نوع",
      "يعيد تسلسلاً فارغاً",
      "يرمي InvalidOperationException"
    ],
    "answer": 3,
    "explanation": "دون Seed يحتاج عنصراً أول ليبدأ التراكم."
  },
  {
    "id": "csharp-14-028",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "ما الفرق الدلالي بين Except وWhere مع Contains لبناء الفرق؟",
    "options": [
      "Except عملية مجموعات تزيل التكرار من الناتج أيضاً",
      "Except تُبقي التكرار دائماً",
      "لا فرق إطلاقاً",
      "Except تفرز الناتج"
    ],
    "answer": 0,
    "explanation": "عمليات المجموعات مثل Except وIntersect وUnion تعيد عناصر مميزة."
  },
  {
    "id": "csharp-14-029",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "ماذا تفعل DistinctBy في .NET الحديث؟",
    "options": [
      "تفرز وفق المفتاح",
      "تزيل التكرار وفق مفتاح مختار من كل عنصر",
      "تجمع وفق المفتاح",
      "تحذف العناصر ذات المفتاح null فقط"
    ],
    "answer": 1,
    "explanation": "DistinctBy(keySelector) تقارن المفاتيح بدل العناصر كاملة."
  },
  {
    "id": "csharp-14-030",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "ما الفرق بين TakeWhile وWhere بشرط x<3 على 1,2,5,1؟",
    "code": "var a = new[] { 1, 2, 5, 1 };\nvar r1 = a.TakeWhile(x => x < 3);\nvar r2 = a.Where(x => x < 3);",
    "options": [
      "كلاهما يعطي 1,2,1",
      "TakeWhile يعطي 1,2,1 وWhere يعطي 1,2",
      "TakeWhile يعطي 1,2 ويتوقف عند 5، وWhere يعطي 1,2,1",
      "كلاهما فارغ"
    ],
    "answer": 2,
    "explanation": "TakeWhile يتوقف نهائياً عند أول فشل، وWhere يفحص كل عنصر."
  },
  {
    "id": "csharp-14-031",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "ما الفرق بين OfType<T> وCast<T> عند وجود عنصر غير متوافق؟",
    "options": [
      "كلاهما يتخطاه",
      "كلاهما يرمي",
      "OfType يرمي وCast يتخطى",
      "OfType يتخطاه وCast يرمي InvalidCastException"
    ],
    "answer": 3,
    "explanation": "OfType عملية تصفية بالنوع، وCast تحويل صارم لكل عنصر."
  },
  {
    "id": "csharp-14-032",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "لماذا قد يفشل استعلام IQueryable عند استخدام دالة C# مخصصة داخل Where؟",
    "options": [
      "لأن Expression Tree يجب أن تُترجم إلى لغة المصدر كـ SQL وقد لا يوجد مقابل للدالة",
      "لأن Where لا تقبل Lambda أصلاً",
      "لأن IQueryable ينفذ دائماً في الذاكرة",
      "لأن الدوال المخصصة ممنوعة في C#"
    ],
    "answer": 0,
    "explanation": "مزود الاستعلام يترجم التعبير، والدالة غير المعروفة قد لا تكون قابلة للترجمة."
  },
  {
    "id": "csharp-14-033",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "ماذا يغيّر AsEnumerable() في منتصف سلسلة IQueryable؟",
    "options": [
      "يحوّل الاستعلام إلى SQL أكثر كفاءة",
      "العمليات التالية تُنفذ كـ LINQ to Objects في الذاكرة",
      "يفرز النتائج",
      "يحذف التكرار"
    ],
    "answer": 1,
    "explanation": "AsEnumerable يبدّل ربط الدوال إلى Enumerable، فيُجلب ما قبله ويُعالج الباقي محلياً."
  },
  {
    "id": "csharp-14-034",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "في Query Syntax، ما فائدة let؟",
    "options": [
      "إنهاء الاستعلام",
      "تجميع العناصر",
      "إدخال متغير وسيط محسوب لكل عنصر لاستخدامه لاحقاً في الاستعلام",
      "فرز تنازلي"
    ],
    "answer": 2,
    "explanation": "let يعرّف قيمة وسيطة داخل الاستعلام دون إعادة حساب التعبير نصياً."
  },
  {
    "id": "csharp-14-035",
    "topic": "LINQ",
    "difficulty": "hard",
    "question": "ما ناتج Zip على تسلسلين مختلفي الطول؟",
    "code": "var r = new[] { 1, 2, 3 }.Zip(new[] { \"a\", \"b\" });",
    "options": [
      "يملأ الأقصر بقيم افتراضية",
      "يرمي استثناء دائماً",
      "يدمج كل عنصر بكل عنصر",
      "يقترن العناصر بالموضع ويتوقف عند نهاية الأقصر"
    ],
    "answer": 3,
    "explanation": "Zip ينتج أزواجاً موضعية بعدد عناصر التسلسل الأقصر."
  },
  {
    "id": "csharp-15-001",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما دور كتلة catch؟",
    "code": "try { int.Parse(\"x\"); }\ncatch (FormatException) { }",
    "options": [
      "معالجة استثناء من نوع محدد رُمي داخل try",
      "تنفيذ كود التنظيف دائماً",
      "منع أي استثناء من الحدوث",
      "إعادة تشغيل البرنامج"
    ],
    "answer": 0,
    "explanation": "catch تلتقط الاستثناءات المطابقة لنوعها وفلترها."
  },
  {
    "id": "csharp-15-002",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "متى تُنفذ كتلة finally في المسار الطبيعي؟",
    "code": "try { DoWork(); }\nfinally { Cleanup(); }",
    "options": [
      "فقط عند حدوث استثناء",
      "بعد try أو catch سواء حدث استثناء أم لا، ما لم ينتهِ Process فجأة",
      "فقط عند عدم حدوث استثناء",
      "قبل try دائماً"
    ],
    "answer": 1,
    "explanation": "finally مخصصة للتنظيف وتُنفذ عند مغادرة try بأي طريق عادي."
  },
  {
    "id": "csharp-15-003",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "كيف ترمي استثناءً جديداً لوسيط غير صالح؟",
    "options": [
      "return new ArgumentException();",
      "catch ArgumentException",
      "throw new ArgumentException(\"msg\");",
      "raise ArgumentException;"
    ],
    "answer": 2,
    "explanation": "throw مع نسخة استثناء جديدة تنقل التحكم لأقرب catch مطابقة."
  },
  {
    "id": "csharp-15-004",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "لماذا يجب وضع catch الخاصة قبل العامة؟",
    "options": [
      "لأن الترتيب يؤثر في السرعة فقط",
      "لأن الخاصة لا تعمل إلا أولاً وقت التشغيل دون خطأ",
      "لا أهمية للترتيب",
      "لأن العامة تلتقط كل شيء فتصبح الخاصة غير قابلة للوصول وخطأ Compile"
    ],
    "answer": 3,
    "explanation": "يُفحص ترتيب catch بالتسلسل، والكلاس المشتق يجب أن يسبق الأساسي."
  },
  {
    "id": "csharp-15-005",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ماذا تحتوي Exception.Message؟",
    "options": [
      "وصفاً نصياً للخطأ",
      "Stack Trace كاملاً فقط",
      "اسم الدالة المتصلة حتماً",
      "رمز خروج Process"
    ],
    "answer": 0,
    "explanation": "Message رسالة وصفية، بينما StackTrace يصف مسار الاستدعاءات."
  },
  {
    "id": "csharp-15-006",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ماذا يضمن using مع IDisposable؟",
    "code": "using var stream = File.OpenRead(\"data.txt\");",
    "options": [
      "منع الاستثناءات داخل النطاق",
      "استدعاء Dispose عند مغادرة النطاق حتى عند حدوث استثناء",
      "تشغيل الكود على خيط آخر",
      "إغلاق البرنامج بعد النطاق"
    ],
    "answer": 1,
    "explanation": "using يترجم إلى try/finally يستدعي Dispose."
  },
  {
    "id": "csharp-15-007",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "أي استثناء مناسب لوسيط null غير مسموح؟",
    "options": [
      "NullReferenceException ترميه يدوياً دائماً",
      "IndexOutOfRangeException",
      "ArgumentNullException",
      "FormatException"
    ],
    "answer": 2,
    "explanation": "ArgumentNullException يعبّر بدقة عن وسيط null ويمكن تمرير اسم المعامل."
  },
  {
    "id": "csharp-15-008",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "متى يناسب InvalidOperationException؟",
    "options": [
      "عند فشل تحويل نص إلى رقم",
      "عند غياب ملف",
      "عند قسمة عدد صحيح على صفر",
      "عندما تكون حالة الكائن الحالية غير صالحة للعملية المطلوبة"
    ],
    "answer": 3,
    "explanation": "هو خطأ حالة وتوقيت عملية، لا خطأ قيمة وسيط بالضرورة."
  },
  {
    "id": "csharp-15-009",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما نتيجة قسمة double على صفر في C#؟",
    "code": "double r = 1.0/0.0;",
    "options": [
      "PositiveInfinity دون استثناء",
      "DivideByZeroException",
      "NaN دائماً",
      "خطأ Compile"
    ],
    "answer": 0,
    "explanation": "حساب الفاصلة العائمة يتبع IEEE 754، بخلاف قسمة الأعداد الصحيحة التي ترمي."
  },
  {
    "id": "csharp-15-010",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "أي استثناء يرميه الوصول لفهرس خارج حدود Array؟",
    "options": [
      "ArgumentOutOfRangeException دائماً من Array نفسه",
      "IndexOutOfRangeException",
      "KeyNotFoundException",
      "InvalidCastException"
    ],
    "answer": 1,
    "explanation": "فهرسة Array خارج الحدود ترمي IndexOutOfRangeException."
  },
  {
    "id": "csharp-15-011",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما ميزة int.TryParse على int.Parse لإدخال مستخدم غير موثوق؟",
    "code": "bool ok = int.TryParse(input, out int value);",
    "options": [
      "يحوّل أي نص إلى رقم دائماً",
      "أسرع لأنه يتجاهل الأرقام",
      "يعيد false عند الفشل بدل رمي FormatException",
      "يرمي استثناء أوضح"
    ],
    "answer": 2,
    "explanation": "TryParse مناسب للفشل المتوقع دون تكلفة وتحكم الاستثناءات."
  },
  {
    "id": "csharp-15-012",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ماذا يفيد StackTrace عند تشخيص خطأ؟",
    "options": [
      "يعرض قيم كل المتغيرات تلقائياً",
      "يصلح الخطأ تلقائياً",
      "يمنع تكرار الاستثناء",
      "يُظهر سلسلة الاستدعاءات التي أدت إلى رمي الاستثناء"
    ],
    "answer": 3,
    "explanation": "StackTrace يحدد مسار التنفيذ ومواضع الاستدعاء."
  },
  {
    "id": "csharp-15-013",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما الفرق بين throw; وthrow ex; داخل catch؟",
    "code": "catch (IOException) { throw; }",
    "options": [
      "throw; يحافظ على Stack Trace الأصلي، وthrow ex; يعيد ضبطه من موضع إعادة الرمي",
      "لا فرق إطلاقاً",
      "throw ex; يحافظ على الأصل وthrow; يمسحه",
      "throw; يبتلع الاستثناء"
    ],
    "answer": 0,
    "explanation": "إعادة الرمي دون وسيط تحفظ معلومات المنشأ، لذا تُفضَّل عند عدم التغليف."
  },
  {
    "id": "csharp-15-014",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ماذا يحدث إذا أعاد Exception Filter الشرط false؟",
    "code": "catch (IOException ex) when (ex.Message.Contains(\"disk\")) {}",
    "options": [
      "يُلتقط ثم يُعاد رميه تلقائياً",
      "لا تُلتقط بهذه catch ويستمر البحث عن معالج آخر",
      "يتحول إلى استثناء آخر",
      "يُنفذ finally فقط وينتهي البرنامج"
    ],
    "answer": 1,
    "explanation": "الفلتر جزء من مطابقة catch، وفشله يعني عدم اختيارها."
  },
  {
    "id": "csharp-15-015",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "كيف تُعرَّف Custom Exception بطريقة سليمة أساساً؟",
    "code": "class OrderException : Exception\n{\n    public OrderException(string msg, Exception inner)\n        : base(msg, inner) { }\n}",
    "options": [
      "كلاس يرث object فقط",
      "واجهة ترث IDisposable",
      "كلاس يرث Exception ويمرر Message وInnerException إلى Base",
      "كلاس Static فيه رسالة"
    ],
    "answer": 2,
    "explanation": "الاشتقاق من Exception يجعله قابلاً للرمي والالتقاط، مع Constructors قياسية."
  },
  {
    "id": "csharp-15-016",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ماذا تعني catch دون تحديد نوع أو متغير؟",
    "options": [
      "تلتقط IOException فقط",
      "لا تلتقط شيئاً",
      "تلتقط أخطاء Compile",
      "تلتقط أي استثناء CLR دون إتاحة نسخته للمعالج"
    ],
    "answer": 3,
    "explanation": "catch العامة تلتقط كل الاستثناءات لكن لا تمنحك كائن الاستثناء."
  },
  {
    "id": "csharp-15-017",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "عند تغليف استثناء داخل آخر، لماذا تمرر الأصلي كـ InnerException؟",
    "options": [
      "للحفاظ على السبب الجذري وسلسلة التشخيص",
      "لمنع تنفيذ finally",
      "لتحويله إلى تحذير",
      "لإخفاء الخطأ عن المستخدم حتماً"
    ],
    "answer": 0,
    "explanation": "InnerException يحتفظ بالسبب الأصلي وStack Trace الخاص به."
  },
  {
    "id": "csharp-15-018",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما حكم كتابة return داخل finally في C#؟",
    "options": [
      "يسمح ويتجاوز قيمة try دائماً",
      "خطأ Compile",
      "يسمح فقط مع void",
      "يسمح عند وجود catch"
    ],
    "answer": 1,
    "explanation": "C# يمنع مغادرة finally بـ return أو break أو continue حفاظاً على وضوح التحكم."
  },
  {
    "id": "csharp-15-019",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "متى يُستدعى Dispose في using declaration دون أقواس؟",
    "code": "using var r = GetResource();\nUse(r);",
    "options": [
      "فور إنشاء المتغير",
      "عند بداية الدالة التالية حتماً",
      "عند نهاية النطاق المحيط الحالي",
      "لا يُستدعى أبداً"
    ],
    "answer": 2,
    "explanation": "using declaration يربط التخلص بنهاية Block المحيط."
  },
  {
    "id": "csharp-15-020",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "كيف تلتقط النوع نفسه بمعالجتين مختلفتين حسب خاصية؟",
    "options": [
      "لا يمكن ذلك إطلاقاً",
      "بترتيب الأبجدية",
      "باستخدام finally فقط",
      "catch متكررة للنوع نفسه مع Exception Filters مختلفة"
    ],
    "answer": 3,
    "explanation": "الفلاتر تميّز حالات النوع الواحد، ويُختار أول فلتر ناجح."
  },
  {
    "id": "csharp-15-021",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "إذا رمت finally استثناءً أثناء انتشار استثناء أصلي، ماذا يحدث؟",
    "options": [
      "يستبدل استثناء finally الأصليَ ويضيع الأصلي ما لم يُحفظ",
      "يندمجان تلقائياً في AggregateException",
      "يُلغى استثناء finally",
      "يعود التنفيذ إلى try"
    ],
    "answer": 0,
    "explanation": "استثناء جديد أثناء الفك يحل محل المنتشر، لذا يجب ألا ترمي finally عادة."
  },
  {
    "id": "csharp-15-022",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما الفرق بين ArgumentException وArgumentOutOfRangeException؟",
    "options": [
      "الثاني لوسيط null فقط",
      "الثاني أخص: قيمة خارج النطاق المسموح، ويرث الأول",
      "الأول يرث الثاني",
      "لا علاقة بينهما"
    ],
    "answer": 1,
    "explanation": "ArgumentOutOfRangeException تخصص لقيم خارج مدى مقبول."
  },
  {
    "id": "csharp-15-023",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما الفرق بين NotImplementedException وNotSupportedException؟",
    "options": [
      "كلاهما لملف مفقود",
      "الأول خطأ Compile",
      "الأول لميزة لم تُنفذ بعد، والثاني لعملية غير مدعومة بطبيعتها في هذا النوع",
      "الثاني يعني كوداً مؤقتاً فقط"
    ],
    "answer": 2,
    "explanation": "NotSupported قرار تصميمي دائم غالباً، وNotImplemented يشير لعمل غير مكتمل."
  },
  {
    "id": "csharp-15-024",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما نتيجة وضع catch (Exception) قبل catch (IOException)؟",
    "options": [
      "تُنفذ الثانية أولاً",
      "تُنفذ كلتاهما",
      "يُختار الأقصر اسماً",
      "خطأ Compile لأن الثانية Unreachable"
    ],
    "answer": 3,
    "explanation": "المترجم يمنع catch لا يمكن الوصول إليها بسبب سابقة أعم."
  },
  {
    "id": "csharp-15-025",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "لماذا يُعد ابتلاع الاستثناء في catch فارغة ممارسة خطرة؟",
    "code": "try { Save(); } catch { }",
    "options": [
      "يخفي الفشل ويجعل البرنامج يكمل بحالة غير معروفة دون أثر للتشخيص",
      "لأنه يمنع تنفيذ finally",
      "لأنه خطأ Compile دائماً",
      "لأنه يحوّل الاستثناء إلى تحذير"
    ],
    "answer": 0,
    "explanation": "Catch الفارغة تخفي الأخطاء؛ عالجها أو سجلها أو أعد رميها بسياق."
  },
  {
    "id": "csharp-15-026",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "ما ميزة Exception Filter مقارنة بالالتقاط ثم إعادة الرمي عند عدم تحقق الشرط؟",
    "options": [
      "يمنع تنفيذ finally",
      "يُقيَّم قبل فك Stack، فلا تُفك الإطارات إذا لم يطابق ويبقى سياق التشخيص أفضل",
      "يحوّل الاستثناء إلى قيمة إرجاع",
      "يعمل فقط مع async"
    ],
    "answer": 1,
    "explanation": "الفلاتر تُقيَّم في مرحلة البحث عن معالج قبل Unwinding."
  },
  {
    "id": "csharp-15-027",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "أين يجوز استخدام throw; دون وسيط؟",
    "options": [
      "في أي دالة",
      "داخل finally فقط",
      "داخل catch فقط لإعادة رمي الاستثناء الحالي",
      "داخل Constructor فقط"
    ],
    "answer": 2,
    "explanation": "throw; بلا تعبير يعيد رمي استثناء catch الحالي حصراً."
  },
  {
    "id": "csharp-15-028",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "عند await لمهمة فاشلة، ماذا يحدث للاستثناء؟",
    "options": [
      "يتحول دائماً إلى AggregateException ظاهر",
      "يُبتلع تلقائياً",
      "يتحول إلى null",
      "يُعاد رميه بنوعه الأصلي في موضع await مع حفظ سياقه"
    ],
    "answer": 3,
    "explanation": "Task يخزن الاستثناء، وawait يعيد رميه دون تغليف Aggregate."
  },
  {
    "id": "csharp-15-029",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "ما الفرق بين Task.Wait() وawait عند فشل المهمة؟",
    "options": [
      "Wait يرمي AggregateException، وawait يرمي الاستثناء الأصلي الأول",
      "كلاهما يرمي AggregateException دائماً",
      "await يبتلع الخطأ",
      "Wait يعيد قيمة افتراضية"
    ],
    "answer": 0,
    "explanation": "Wait يحجب الخيط ويغلّف الأخطاء، بينما await غير حاجب ويفك أول خطأ."
  },
  {
    "id": "csharp-15-030",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "لماذا لا يُنصح باشتقاق Custom Exception من ApplicationException؟",
    "options": [
      "لأنها لا يمكن رميها",
      "لأنها لا تضيف قيمة عملية والإرشادات الحديثة تفضل الاشتقاق من Exception مباشرة",
      "لأنها خطأ Compile في C# الحديث",
      "لأنها مخصصة للملفات فقط"
    ],
    "answer": 1,
    "explanation": "ApplicationException تمييز تاريخي لم يثبت فائدته في التصميم."
  },
  {
    "id": "csharp-15-031",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "هل يمكن استخدام await داخل Exception Filter؟",
    "options": [
      "نعم دائماً",
      "نعم إذا كانت الدالة async فقط",
      "لا، الفلتر تعبير متزامن لا يقبل await",
      "نعم داخل finally"
    ],
    "answer": 2,
    "explanation": "شروط when تُقيَّم متزامناً أثناء البحث عن معالج."
  },
  {
    "id": "csharp-15-032",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "ما ترتيب Dispose عند تداخل using خارجي وداخلي؟",
    "options": [
      "الخارجي أولاً دائماً",
      "معاً بالتوازي",
      "حسب الحجم",
      "الداخلي أولاً ثم الخارجي، عكس ترتيب الإنشاء"
    ],
    "answer": 3,
    "explanation": "التخلص يتبع ترتيب LIFO لمغادرة النطاقات المتداخلة."
  },
  {
    "id": "csharp-15-033",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "إذا رمى Exception Filter نفسه استثناءً، كيف يتعامل Runtime عموماً؟",
    "options": [
      "يتجاهله ويعامل الفلتر كأنه أعاد false",
      "يستبدل الاستثناء الأصلي به دائماً",
      "ينهي Process فوراً دائماً",
      "ينفذ catch رغم ذلك"
    ],
    "answer": 0,
    "explanation": "استثناءات الفلاتر تُبتلع وتُعد عدم مطابقة، حماية لآلية البحث عن معالج."
  },
  {
    "id": "csharp-15-034",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "هل تضمن finally التنفيذ عند Environment.FailFast؟",
    "options": [
      "نعم دائماً",
      "لا، FailFast ينهي Process فوراً دون ضمان finally أو Dispose",
      "نعم إذا وُجد catch",
      "نعم في Release فقط"
    ],
    "answer": 1,
    "explanation": "FailFast إنهاء قسري للعملية يتجاوز التنظيف المعتاد."
  },
  {
    "id": "csharp-15-035",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "ما فائدة ExceptionDispatchInfo.Capture(ex).Throw()؟",
    "options": [
      "تحويل الاستثناء إلى رسالة",
      "ابتلاع الاستثناء",
      "إعادة رمي الاستثناء لاحقاً مع الحفاظ على Stack Trace الأصلي",
      "تشغيله على خيط محدد"
    ],
    "answer": 2,
    "explanation": "يلتقط سياق الاستثناء ويعيد رميه دون فقدان منشئه، كما يفعل await داخلياً."
  },
  {
    "id": "csharp-16-001",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "ماذا تفعل File.ReadAllText(path)؟",
    "code": "string text = File.ReadAllText(\"notes.txt\");",
    "options": [
      "تقرأ أول سطر فقط",
      "تنشئ مجلداً",
      "تحذف الملف بعد القراءة",
      "تقرأ الملف كاملاً وتعيده string واحداً"
    ],
    "answer": 3,
    "explanation": "ReadAllText مناسبة للملفات الصغيرة التي تُقرأ دفعة واحدة."
  },
  {
    "id": "csharp-16-002",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "ما الفرق بين File.WriteAllText وFile.AppendAllText عند وجود الملف؟",
    "options": [
      "الأولى تستبدل المحتوى والثانية تضيف في النهاية",
      "الأولى تضيف والثانية تستبدل",
      "كلاهما يرمي استثناء",
      "كلاهما يقرأ فقط"
    ],
    "answer": 0,
    "explanation": "WriteAllText تنشئ أو تستبدل، وAppendAllText تلحق بالمحتوى."
  },
  {
    "id": "csharp-16-003",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "ماذا يحدث عند Directory.CreateDirectory لمسار موجود أصلاً؟",
    "options": [
      "يرمي IOException دائماً",
      "لا يرمي استثناء ويبقى المجلد كما هو",
      "يحذف محتويات المجلد",
      "يحوّله إلى ملف"
    ],
    "answer": 1,
    "explanation": "CreateDirectory آمنة عند وجود المجلد وتنشئ المسارات الوسيطة اللازمة."
  },
  {
    "id": "csharp-16-004",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "لماذا يُفضَّل Path.Combine على جمع المسارات بـ +؟",
    "code": "string path = Path.Combine(\"data\", \"notes.txt\");",
    "options": [
      "يضغط الملفات",
      "يتحقق من وجود الملف",
      "يدير فواصل المسار وحالات الجذور بصورة صحيحة عبر المنصات",
      "يحوّل المسار إلى URL"
    ],
    "answer": 2,
    "explanation": "Path.Combine يبني مساراً سليماً دون افتراض وجود فاصل في نهاية كل جزء."
  },
  {
    "id": "csharp-16-005",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "ماذا تعيد Path.GetExtension(\"report.pdf\")؟",
    "options": [
      "\"pdf\" دون نقطة",
      "\"report\"",
      "مسار المجلد",
      "\".pdf\" شاملة النقطة"
    ],
    "answer": 3,
    "explanation": "GetExtension يعيد الامتداد مع النقطة الابتدائية."
  },
  {
    "id": "csharp-16-006",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "ماذا تعيد File.Exists لمسار مجلد موجود؟",
    "options": [
      "false لأنها تتحقق من ملف لا مجلد",
      "true دائماً لأي مسار موجود",
      "ترمي استثناء",
      "تعيد اسم المجلد"
    ],
    "answer": 0,
    "explanation": "File.Exists خاصة بالملفات، وDirectory.Exists للمجلدات."
  },
  {
    "id": "csharp-16-007",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "ماذا تعيد StreamReader.ReadLine عند نهاية الملف؟",
    "code": "using var reader = new StreamReader(\"notes.txt\");\nstring? line = reader.ReadLine();",
    "options": [
      "سلسلة فارغة دائماً",
      "null",
      "ترمي EndOfStreamException",
      "تعيد آخر سطر مجدداً"
    ],
    "answer": 1,
    "explanation": "null علامة EOF في ReadLine، بينما السطر الفارغ يعيد \"\"."
  },
  {
    "id": "csharp-16-008",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "ماذا تضيف StreamWriter.WriteLine(text) بعد النص؟",
    "options": [
      "حرف null",
      "امتداد ملف",
      "فاصل أسطر Line Terminator",
      "توقيعاً رقمياً"
    ],
    "answer": 2,
    "explanation": "WriteLine تكتب النص ثم NewLine الخاص بالكاتب."
  },
  {
    "id": "csharp-16-009",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "لماذا نضع StreamWriter داخل using؟",
    "code": "using var writer = new StreamWriter(\"out.txt\");\nwriter.WriteLine(\"hello\");",
    "options": [
      "لمنع الكتابة المتزامنة",
      "لتحويل النص إلى Binary",
      "لإنشاء مجلد تلقائياً",
      "لضمان Flush وDispose وإغلاق الملف حتى عند استثناء"
    ],
    "answer": 3,
    "explanation": "Dispose يفرّغ Buffer ويحرر مقبض الملف."
  },
  {
    "id": "csharp-16-010",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "ما نطاق بحث Directory.GetFiles(path, \"*.txt\") افتراضياً؟",
    "options": [
      "المجلد المحدد فقط دون مجلدات فرعية",
      "كل المجلدات الفرعية",
      "القرص كاملاً",
      "المجلد الحالي فقط مهما كان path"
    ],
    "answer": 0,
    "explanation": "الافتراضي TopDirectoryOnly، ويلزم SearchOption.AllDirectories للتفرع."
  },
  {
    "id": "csharp-16-011",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "ماذا تعيد Path.GetFileNameWithoutExtension(\"a/b/data.csv\")؟",
    "options": [
      "\"data.csv\"",
      "\"data\"",
      "\"a/b\"",
      "\"csv\""
    ],
    "answer": 1,
    "explanation": "تعيد اسم الملف دون مجلده ودون امتداده."
  },
  {
    "id": "csharp-16-012",
    "topic": "File I/O and streams",
    "difficulty": "easy",
    "question": "ماذا يحدث عند File.Delete لملف غير موجود؟",
    "options": [
      "يرمي FileNotFoundException دائماً",
      "ينشئ الملف ثم يحذفه",
      "لا يُرمى استثناء",
      "يحذف المجلد"
    ],
    "answer": 2,
    "explanation": "توثيق File.Delete يقرر عدم رمي استثناء إذا لم يوجد الملف."
  },
  {
    "id": "csharp-16-013",
    "topic": "File I/O and streams",
    "difficulty": "medium",
    "question": "ما الفرق بين FileMode.Create وFileMode.CreateNew عند وجود الملف؟",
    "code": "using var fs = new FileStream(\"out.txt\", FileMode.CreateNew);",
    "options": [
      "CreateNew يستبدل وCreate يرمي",
      "كلاهما يلحق بالنهاية",
      "كلاهما للقراءة فقط",
      "Create يستبدل المحتوى، وCreateNew يرمي IOException"
    ],
    "answer": 3,
    "explanation": "CreateNew يشترط ملفاً جديداً، وCreate يقتطع الموجود أو ينشئه."
  },
  {
    "id": "csharp-16-014",
    "topic": "File I/O and streams",
    "difficulty": "medium",
    "question": "ماذا قد يسبب فتح ملف مقفل من عملية أخرى بمشاركة غير متوافقة؟",
    "options": [
      "IOException بسبب Sharing Violation",
      "FormatException",
      "نجاحاً دائماً مع نسخة منفصلة",
      "تحويلاً تلقائياً للقراءة فقط"
    ],
    "answer": 0,
    "explanation": "FileShare يحدد الوصول المسموح للآخرين، والتعارض يرمي IOException."
  },
  {
    "id": "csharp-16-015",
    "topic": "File I/O and streams",
    "difficulty": "medium",
    "question": "كيف يحدد StreamReader ترميز ملف يبدأ بـ BOM عند تفعيل كشف الترميز؟",
    "options": [
      "يخمن من امتداد الملف",
      "يستخدم Byte Order Mark للتعرف على الترميز",
      "يستخدم اسم المجلد",
      "يفترض ASCII دائماً"
    ],
    "answer": 1,
    "explanation": "BOM علامة في بداية الملف تدل على ترميز مثل UTF-8 أو UTF-16."
  },
  {
    "id": "csharp-16-016",
    "topic": "File I/O and streams",
    "difficulty": "medium",
    "question": "لماذا تُفضَّل قراءة ملف ضخم سطراً بسطر على ReadAllLines؟",
    "options": [
      "لأنها تفرز الأسطر",
      "لأن ReadAllLines لا تعمل مع النص",
      "تستهلك ذاكرة أقل لأنها لا تحمل الملف كاملاً دفعة واحدة",
      "لأنها تمنع الاستثناءات"
    ],
    "answer": 2,
    "explanation": "المعالجة التدفقية Streaming تبقي جزءاً محدوداً في الذاكرة."
  },
  {
    "id": "csharp-16-017",
    "topic": "File I/O and streams",
    "difficulty": "medium",
    "question": "إلى ماذا يستند Path.GetFullPath لمسار نسبي؟",
    "options": [
      "إلى مجلد ملف exe دائماً",
      "إلى سطح المكتب",
      "إلى جذر القرص دائماً",
      "إلى Current Working Directory للعملية"
    ],
    "answer": 3,
    "explanation": "المسارات النسبية تُحسم مقابل دليل العمل الحالي، الذي قد يختلف عن موقع التطبيق."
  },
  {
    "id": "csharp-16-018",
    "topic": "File I/O and streams",
    "difficulty": "medium",
    "question": "ما ميزة Directory.EnumerateFiles على GetFiles لمجلد ضخم؟",
    "code": "foreach (var file in Directory.EnumerateFiles(dir, \"*.txt\")) { }",
    "options": [
      "تعيد النتائج تدريجياً Lazy دون بناء مصفوفة كاملة أولاً",
      "تفرز النتائج دائماً",
      "تحذف الملفات بعد تعدادها",
      "تبحث في الشبكة"
    ],
    "answer": 0,
    "explanation": "EnumerateFiles تعداد مؤجل يبدأ بإعطاء النتائج قبل اكتمال المسح."
  },
  {
    "id": "csharp-16-019",
    "topic": "File I/O and streams",
    "difficulty": "medium",
    "question": "متى يناسب BinaryWriter بدل StreamWriter؟",
    "options": [
      "لكتابة نصوص مقروءة بتنسيق أسطر",
      "لكتابة قيم بدائية بصيغة ثنائية مثل int وdouble",
      "لإنشاء مجلدات",
      "لضغط الصور تلقائياً"
    ],
    "answer": 1,
    "explanation": "BinaryWriter يكتب التمثيل الثنائي للقيم، ويقابله BinaryReader بالترتيب نفسه."
  },
  {
    "id": "csharp-16-020",
    "topic": "File I/O and streams",
    "difficulty": "medium",
    "question": "ما فائدة تمرير CancellationToken إلى File.ReadAllTextAsync؟",
    "code": "string text = await File.ReadAllTextAsync(path, cancellationToken);",
    "options": [
      "تسريع القرص فيزيائياً",
      "تشفير المحتوى",
      "إتاحة طلب إلغاء عملية القراءة غير المتزامنة",
      "منع إغلاق الملف"
    ],
    "answer": 2,
    "explanation": "Async IO يقبل رمز إلغاء يوقف العملية عند الإمكان ويرمي OperationCanceledException."
  },
  {
    "id": "csharp-16-021",
    "topic": "File I/O and streams",
    "difficulty": "hard",
    "question": "كيف تحقق استبدال ملف بصورة أكثر أماناً من الكتابة المباشرة فوقه؟",
    "options": [
      "حذف الأصلي أولاً ثم الكتابة ببطء",
      "فتح الأصلي وتركه فارغاً أثناء المعالجة",
      "استخدام File.Exists فقط",
      "الكتابة في ملف مؤقت على الحجم نفسه ثم الاستبدال أو النقل الذري قدر الإمكان"
    ],
    "answer": 3,
    "explanation": "الملف المؤقت يحفظ الأصلي سليماً حتى تكتمل النسخة الجديدة، والنقل داخل الحجم نفسه ذري غالباً."
  },
  {
    "id": "csharp-16-022",
    "topic": "File I/O and streams",
    "difficulty": "hard",
    "question": "لماذا فحص File.Exists ثم فتح الملف ليس ضماناً كافياً؟",
    "options": [
      "لأن حالة الملف قد تتغير بين الفحص والفتح، وهي مشكلة TOCTOU",
      "لأن Exists تحذف الملف",
      "لأن الفتح لا يرمي استثناءات أبداً",
      "لأن المسار يتغير تلقائياً"
    ],
    "answer": 0,
    "explanation": "يجب التعامل مع استثناءات الفتح نفسها بدل الاعتماد على فحص سابق."
  },
  {
    "id": "csharp-16-023",
    "topic": "File I/O and streams",
    "difficulty": "hard",
    "question": "ماذا قد يحدث إذا كتبت في StreamWriter ولم تستدعِ Flush أو Dispose قبل انتهاء البرنامج فجأة؟",
    "options": [
      "تُكتب البيانات مرتين",
      "قد تبقى بيانات في Buffer ولا تصل إلى الملف",
      "يتحول الملف إلى مجلد",
      "يُفرز المحتوى"
    ],
    "answer": 1,
    "explanation": "StreamWriter يخزن مؤقتاً، وDispose أو Flush يدفع البيانات إلى Stream الأساسي."
  },
  {
    "id": "csharp-16-024",
    "topic": "File I/O and streams",
    "difficulty": "hard",
    "question": "عند التحقق من أن مسار مستخدم داخل مجلد أساسي، لماذا لا يكفي StartsWith على النص الخام؟",
    "options": [
      "لأن StartsWith لا تعمل مع string",
      "لأن المسارات لا تحتوي نقاطاً",
      "لأن .. والفواصل وحالة الأحرف قد تخدع الفحص، ويلزم GetFullPath وحد فاصل واضح",
      "لأن GetFullPath يحذف الملف"
    ],
    "answer": 2,
    "explanation": "يجب تطبيع المسار الكامل ثم التحقق من البادئة مع فاصل مجلد لمنع Path Traversal ومجلدات شقيقة مشابهة الاسم."
  },
  {
    "id": "csharp-16-025",
    "topic": "File I/O and streams",
    "difficulty": "hard",
    "question": "ما شرط استخدام File.Replace لاستبدال ملف موجود؟",
    "options": [
      "أن يكون الهدف غير موجود",
      "أن يكون الملفان نصيين فقط",
      "أن يعمل البرنامج كمسؤول دائماً",
      "أن يوجد الملف الهدف وأن يكون المصدر والهدف على الحجم نفسه"
    ],
    "answer": 3,
    "explanation": "File.Replace يستبدل هدفاً موجوداً بمصدر على Volume نفسه ويمكنه حفظ نسخة احتياطية."
  },
  {
    "id": "csharp-17-001",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "ماذا يمثّل النوع Task في C#؟",
    "options": [
      "خيط Thread جديد يُنشأ حتماً عند كل استخدام",
      "قفلاً يمنع تنفيذ أي كود آخر",
      "عملية غير متزامنة قد تكتمل لاحقاً بنجاح أو خطأ أو إلغاء",
      "نسخة من بيانات العملية فقط"
    ],
    "answer": 2,
    "explanation": "Task يمثّل وعداً باكتمال عملية مستقبلاً، ولا يعني بالضرورة وجود Thread مخصص."
  },
  {
    "id": "csharp-17-002",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "أي توقيع مناسب لدالة async تُرجع عدداً صحيحاً؟",
    "code": "async Task<int> GetCountAsync() { await Task.Delay(1); return 3; }",
    "options": [
      "int مع كلمة async فقط",
      "void<int>",
      "Task<int>",
      "Task فقط دون قيمة"
    ],
    "answer": 2,
    "explanation": "الدالة غير المتزامنة التي تُنتج قيمة تُرجع Task<T> حيث T نوع النتيجة."
  },
  {
    "id": "csharp-17-003",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "ماذا يفعل await عند انتظار عملية غير مكتملة؟",
    "options": [
      "يُعلّق تنفيذ الدالة منطقياً ويُحرّر الخيط الحالي لعمل آخر",
      "يجمّد الخيط الحالي حتى تكتمل العملية",
      "ينهي البرنامج فوراً",
      "ينشئ عملية جديدة تلقائياً"
    ],
    "answer": 0,
    "explanation": "await يوقف تقدم الدالة دون حظر Thread، ثم يستأنفها عند اكتمال العملية."
  },
  {
    "id": "csharp-17-004",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "لماذا نتجنب async void عادة؟",
    "options": [
      "لأنها لا تستطيع استخدام await",
      "لأنها تعمل دائماً على خيط الواجهة",
      "لأنها تمنع استخدام Task",
      "لا يمكن انتظارها أو الإمساك باستثناءاتها من المستدعي بشكل طبيعي"
    ],
    "answer": 3,
    "explanation": "async void مخصصة أساساً لمعالجات الأحداث؛ استثناءاتها لا تُعاد إلى المستدعي عبر Task."
  },
  {
    "id": "csharp-17-005",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "ما الاستخدام المقبول الأشهر لـ async void؟",
    "code": "button.Click += async (s, e) => { await SaveAsync(); };",
    "options": [
      "دوال مكتبة عامة تُرجع نتائج",
      "أي دالة فيها await",
      "معالجات الأحداث Event Handlers التي تتطلب void",
      "الدوال التي تحتاج اختباراً سهلاً"
    ],
    "answer": 2,
    "explanation": "واجهات الأحداث تفرض void، لذا يُقبل async void هناك مع معالجة الاستثناءات داخلياً."
  },
  {
    "id": "csharp-17-006",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "ما دور CancellationToken؟",
    "options": [
      "إشارة تعاونية تطلب إلغاء عملية إذا فحصتها واستجابت لها",
      "إيقاف قسري فوري لأي Thread",
      "حذف Task من الذاكرة",
      "منع حدوث الاستثناءات"
    ],
    "answer": 0,
    "explanation": "الإلغاء تعاوني: العملية نفسها تفحص الرمز أو تمرره لعمليات تدعمه."
  },
  {
    "id": "csharp-17-007",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "متى يكون Task.Run مناسباً؟",
    "code": "await Task.Run(() => Compute());",
    "options": [
      "جعل أي عملية إدخال وإخراج أسرع دائماً",
      "تشغيل عمل حسابي CPU-bound على Thread Pool بعيداً عن خيط الواجهة",
      "استبدال await في كل مكان",
      "إنشاء Thread جديد مضمون لكل مهمة"
    ],
    "answer": 1,
    "explanation": "Task.Run يجدول عملاً على Thread Pool، وهو مفيد للحسابات الثقيلة لا لانتظار I/O."
  },
  {
    "id": "csharp-17-008",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "ماذا تعني ConfigureAwait(false)؟",
    "code": "await LoadAsync().ConfigureAwait(false);",
    "options": [
      "إلغاء العملية عند أول await",
      "تشغيل العملية دون أي Thread",
      "عدم محاولة استئناف التكملة على سياق الالتقاط الأصلي",
      "منع الاستثناءات من الظهور"
    ],
    "answer": 2,
    "explanation": "هي تطلب عدم التقاط SynchronizationContext الحالي لاستئناف ما بعد await."
  },
  {
    "id": "csharp-17-009",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "لماذا قد يسبب استخدام .Result على Task في تطبيق واجهة Deadlock؟",
    "code": "var data = LoadAsync().Result;",
    "options": [
      "لأن Result يحذف النتيجة",
      "لأن Task لا يعمل في الواجهات",
      "الخيط محظور بانتظار مهمة تحتاج الخيط نفسه لإكمال تكملتها",
      "لأن المترجم يمنع .Result دائماً"
    ],
    "answer": 2,
    "explanation": "حظر خيط الواجهة بينما التكملة ملتقطة لسياقه يخلق انتظاراً دائرياً."
  },
  {
    "id": "csharp-17-010",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "ما الفرق الجوهري بين await Task.Delay(1000) و Thread.Sleep(1000)؟",
    "options": [
      "لا فرق بينهما إطلاقاً",
      "الأول يحظر الخيط والثاني يحرره",
      "الثاني يُستخدم فقط في async",
      "الأول انتظار غير حاظر للخيط، والثاني يحظر الخيط الحالي"
    ],
    "answer": 3,
    "explanation": "Task.Delay يُكمل لاحقاً دون احتجاز Thread، بينما Sleep يجمّده."
  },
  {
    "id": "csharp-17-011",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "لماذا وُجد ValueTask؟",
    "options": [
      "استبدال Task في كل الحالات دائماً",
      "تقليل التخصيصات عندما تكتمل العملية غالباً بشكل متزامن",
      "تشغيل العمليات بالتوازي تلقائياً",
      "إلغاء الحاجة إلى await"
    ],
    "answer": 1,
    "explanation": "ValueTask بنية خفيفة قد تتجنب تخصيص Task عند الاكتمال المتزامن."
  },
  {
    "id": "csharp-17-012",
    "topic": "Async, await and Task",
    "difficulty": "easy",
    "question": "ما هدف Parallel.For أساساً؟",
    "code": "Parallel.For(0, 100, i => Process(i));",
    "options": [
      "انتظار عمليات شبكة دون خيوط",
      "استبدال الحلقات العادية دائماً",
      "تنفيذ تكرارات حسابية مستقلة بالتوازي عبر عدة خيوط",
      "ضمان ترتيب تنفيذ التكرارات"
    ],
    "answer": 2,
    "explanation": "Parallel.For للتوازي الحسابي Data Parallelism، وترتيب التكرارات غير مضمون."
  },
  {
    "id": "csharp-17-013",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "كيف يظهر استثناء عملية عند await لها مباشرة؟",
    "options": [
      "يختفي دائماً",
      "يتحول دائماً إلى NullReferenceException",
      "لا يظهر إلا عند فحص IsFaulted",
      "يُعاد رمي الاستثناء الأصلي عند نقطة await مع الحفاظ على سياقه"
    ],
    "answer": 3,
    "explanation": "await يفك تغليف نتيجة Task ويرمي الاستثناء المخزن فيها."
  },
  {
    "id": "csharp-17-014",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "ماذا يفعل Task.WhenAll؟",
    "code": "Task<int> a = GetAsync(1); Task<int> b = GetAsync(2); int[] r = await Task.WhenAll(a, b);",
    "options": [
      "ينتظر أول مهمة فقط ويلغي الباقي",
      "يشغّل المهام تسلسلياً دائماً",
      "ينشئ Thread لكل مهمة حتماً",
      "ينتظر اكتمال كل المهام ويجمع نتائجها أو استثناءاتها"
    ],
    "answer": 3,
    "explanation": "WhenAll يكتمل عندما تنتهي جميع المهام المعطاة، ناجحة أو فاشلة."
  },
  {
    "id": "csharp-17-015",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "ماذا تُرجع Task.WhenAny عند اكتمال أول مهمة؟",
    "options": [
      "Task تشير إلى المهمة التي اكتملت أولاً",
      "نتيجة المهمة الأولى مباشرة دائماً",
      "كل النتائج مجمعة",
      "قيمة bool فقط"
    ],
    "answer": 0,
    "explanation": "WhenAny تُرجع المهمة الفائزة نفسها، وقد تكون تلك المهمة فاشلة أو ملغاة."
  },
  {
    "id": "csharp-17-016",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "ما أثر استدعاء ThrowIfCancellationRequested عند طلب الإلغاء؟",
    "code": "token.ThrowIfCancellationRequested();",
    "options": [
      "ينهي العملية كلها فوراً",
      "يعيد تشغيل العملية",
      "يرمي OperationCanceledException مرتبطاً بالرمز",
      "يتجاهل طلب الإلغاء"
    ],
    "answer": 2,
    "explanation": "هذه الطريقة نقطة فحص تعاونية تُحوّل طلب الإلغاء إلى استثناء قياسي."
  },
  {
    "id": "csharp-17-017",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "متى يبدأ تنفيذ جسم دالة async عند استدعائها؟",
    "options": [
      "يتزامناً فوراً حتى أول await لعملية غير مكتملة أو حتى نهايتها",
      "بعد إنشاء Thread جديد دائماً",
      "فقط عند await نتيجتها",
      "في نهاية البرنامج"
    ],
    "answer": 0,
    "explanation": "استدعاء دالة async يشغّل مقدمتها المتزامنة مباشرة على خيط المستدعي."
  },
  {
    "id": "csharp-17-018",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "لماذا تستخدم المكتبات ConfigureAwait(false) غالباً؟",
    "options": [
      "لأنها لا تحتاج سياق المستدعي، فتتجنب Deadlocks وتقلل التبديل",
      "لأنها تجعل الكود متزامناً",
      "لأنها تمنع الإلغاء",
      "لأنها تضمن خيطاً جديداً"
    ],
    "answer": 0,
    "explanation": "كود المكتبة لا يعتمد عادة على SynchronizationContext الخاص بالتطبيق."
  },
  {
    "id": "csharp-17-019",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "ما الآلية الدقيقة لجمود async الشائع في واجهات المستخدم؟",
    "options": [
      "التكملة ملتقطة لسياق الواجهة، وخيط الواجهة محظور بانتظار المهمة",
      "الذاكرة ممتلئة دائماً",
      "Task.Delay لا يعمل في الواجهة",
      "المترجم يوقف التكملة نهائياً"
    ],
    "answer": 0,
    "explanation": "كل طرف ينتظر الآخر: المهمة تحتاج خيط الواجهة، والخيط محظور عليها."
  },
  {
    "id": "csharp-17-020",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "ما فائدة TaskCompletionSource<T>؟",
    "options": [
      "تشغيل كود حسابي بالتوازي",
      "إلغاء أي Task قسراً",
      "استبدال CancellationToken",
      "إنشاء Task يتحكم الكود يدوياً في إكمالها بنتيجة أو خطأ أو إلغاء"
    ],
    "answer": 3,
    "explanation": "هي جسر لتحويل نماذج الإكمال اليدوية أو الأحداث إلى Task قابلة للانتظار."
  },
  {
    "id": "csharp-17-021",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "أي نوع مناسب لتمرير دالة غير متزامنة تُرجع قيمة؟",
    "options": [
      "Func<int> مع async فقط",
      "Action<Task<int>> دائماً",
      "Func<Task<int>>",
      "Task<Func<int>> فقط"
    ],
    "answer": 2,
    "explanation": "الدالة التي تبدأ عملية وتُرجع وعداً بنتيجتها تُمثَّل بـ Func<Task<T>>."
  },
  {
    "id": "csharp-17-022",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "ما خطر Fire-and-Forget باستدعاء دالة async دون await؟",
    "options": [
      "استثناءات غير ملاحظة وصعوبة تتبع الاكتمال وعمر العملية",
      "يتحول الكود إلى متزامن",
      "يُلغى العمل فوراً دائماً",
      "يمنع استخدام Thread Pool"
    ],
    "answer": 0,
    "explanation": "دون انتظار أو تتبع قد تضيع الأخطاء وينتهي التطبيق قبل اكتمال العمل."
  },
  {
    "id": "csharp-17-023",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "ما النوع المصمم لبث عناصر تُنتج تدريجياً بشكل غير متزامن؟",
    "code": "await foreach (var item in StreamAsync()) { Console.WriteLine(item); }",
    "options": [
      "IEnumerable<Task> فقط",
      "Task<List<T>> حصراً",
      "IAsyncEnumerable<T> مع await foreach",
      "ParallelQuery دائماً"
    ],
    "answer": 2,
    "explanation": "IAsyncEnumerable<T> يسمح بإنتاج العناصر واستهلاكها واحداً تلو الآخر مع انتظار غير حاظر."
  },
  {
    "id": "csharp-17-024",
    "topic": "Async, await and Task",
    "difficulty": "hard",
    "question": "لماذا لا ينبغي انتظار ValueTask نفسها مرتين عموماً؟",
    "code": "ValueTask<int> vt = GetAsync(); int a = await vt; int b = await vt;",
    "options": [
      "قد تكون مدعومة بمصدر مُعاد تدويره يُستهلك مرة واحدة",
      "لأن ValueTask لا تحمل قيمة",
      "لأن await الثاني يلغي الأول دائماً",
      "لأن المترجم يمنع ذلك دائماً"
    ],
    "answer": 0,
    "explanation": "ValueTask قد تعتمد IValueTaskSource مُجمّعاً؛ استهلاكها المتكرر غير مضمون، وتحويلها إلى Task عند الحاجة أسلم."
  },
  {
    "id": "csharp-17-025",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "ما الفرق المفاهيمي بين Async و Parallel؟",
    "options": [
      "هما الشيء نفسه تماماً",
      "Async يعني دائماً عدة خيوط",
      "Async لعدم حظر الخيوط أثناء الانتظار، وParallel لاستخدام عدة خيوط حسابياً",
      "Parallel يعني دائماً انتظار I/O"
    ],
    "answer": 2,
    "explanation": "الأسنكرونية تتعلق بالانتظار، والتوازي يتعلق بتنفيذ حسابات متزامنة."
  },
  {
    "id": "csharp-17-026",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "هل يوقف CancellationToken عملية حسابية طويلة لا تفحصه أبداً؟",
    "options": [
      "نعم، يقتل الخيط فوراً",
      "نعم، بعد ثانية واحدة",
      "فقط إذا كان Task.Run",
      "لا، لأن الإلغاء تعاوني ويحتاج فحصاً أو تمريراً لعملية داعمة"
    ],
    "answer": 3,
    "explanation": "الرمز مجرد إشارة؛ الكود الذي يتجاهلها يستمر في العمل."
  },
  {
    "id": "csharp-17-027",
    "topic": "Async, await and Task",
    "difficulty": "hard",
    "question": "كيف ينفّذ المترجم دالة async داخلياً؟",
    "options": [
      "ينشئ Thread جديداً لكل await",
      "يحوّلها إلى حلقة متزامنة",
      "يحذف المتغيرات المحلية عند await",
      "يحوّلها إلى State Machine تدير الاستئناف والحالة المحلية"
    ],
    "answer": 3,
    "explanation": "المترجم يولّد آلة حالة تحفظ موضع التنفيذ والمتغيرات عبر نقاط await."
  },
  {
    "id": "csharp-17-028",
    "topic": "Async, await and Task",
    "difficulty": "medium",
    "question": "هل تضمن ConfigureAwait(false) أن التكملة تعمل على Thread مختلف؟",
    "options": [
      "نعم دائماً",
      "نعم إذا وُجد SynchronizationContext فقط",
      "لا تعمل التكملة أبداً",
      "لا، قد تعمل على الخيط نفسه إذا اكتملت العملية أو جدولة Thread Pool"
    ],
    "answer": 3,
    "explanation": "هي تلغي التقاط السياق فقط، ولا تفرض تبديل خيط."
  },
  {
    "id": "csharp-17-029",
    "topic": "Async, await and Task",
    "difficulty": "hard",
    "question": "هل يحل GetAwaiter().GetResult() مشكلة Deadlock الناتجة عن حظر خيط الواجهة؟",
    "options": [
      "نعم، لأنه غير متزامن",
      "لا، فهو حظر متزامن أيضاً وإن رمى الاستثناء الأصلي دون تغليف",
      "نعم، لأنه يلغي السياق",
      "لا يعمل إلا في وحدة التحكم"
    ],
    "answer": 1,
    "explanation": "GetResult يحظر مثل Result، والفرق الأساسي في كيفية رمي الاستثناء."
  },
  {
    "id": "csharp-17-030",
    "topic": "Async, await and Task",
    "difficulty": "hard",
    "question": "عند فشل مهمتين في Task.WhenAll، ماذا يحدث عند await؟",
    "options": [
      "يُرمى استثناء واحد عند await، بينما يحتفظ Task.Exception بكل الاستثناءات",
      "تختفي كل الاستثناءات",
      "يُرمى AggregateException دائماً عند await",
      "تنجح العملية إذا نجحت مهمة واحدة"
    ],
    "answer": 0,
    "explanation": "await يرمي أول استثناء مخزن، لكن فحص المهمة نفسها يكشف AggregateException الكامل."
  },
  {
    "id": "csharp-17-031",
    "topic": "Async, await and Task",
    "difficulty": "hard",
    "question": "أين تذهب استثناءات async void غير المعالجة؟",
    "options": [
      "تُخزن في Task يُرجع للمستدعي",
      "تُعاد إلى SynchronizationContext أو تصبح غير معالجة على مستوى العملية",
      "يمكن الإمساك بها بـ try حول الاستدعاء دائماً",
      "تتحول إلى قيمة إرجاع"
    ],
    "answer": 1,
    "explanation": "لا توجد Task لاحتواء الخطأ، لذا لا يستطيع المستدعي الإمساك به بالطريقة المعتادة."
  },
  {
    "id": "csharp-17-032",
    "topic": "Async, await and Task",
    "difficulty": "hard",
    "question": "ما خطر الاحتفاظ بـ ValueTask مدعومة بـ IValueTaskSource بعد اكتمالها؟",
    "options": [
      "تتحول تلقائياً إلى Thread",
      "تُلغى كل العمليات الأخرى",
      "قد يُعاد تدوير المصدر لعملية أخرى فتصبح القيمة غير صالحة",
      "تصبح قابلة للانتظار مرات لا نهائية"
    ],
    "answer": 2,
    "explanation": "مصادر ValueTask المُجمّعة تُعاد للاستخدام بعد الاستهلاك، فلا يصح الاحتفاظ بها."
  },
  {
    "id": "csharp-17-033",
    "topic": "Async, await and Task",
    "difficulty": "hard",
    "question": "لماذا يقل Deadlock الالتقاط في ASP.NET Core مقارنة بواجهات سطح المكتب؟",
    "options": [
      "لأنه لا يدعم async",
      "لأن كل طلب يعمل على خيط واجهة",
      "لأنه لا يوجد SynchronizationContext افتراضياً لالتقاطه",
      "لأن ConfigureAwait ممنوعة فيه"
    ],
    "answer": 2,
    "explanation": "غياب سياق مزامنة خاص بالطلب يجعل التكملات تعمل على Thread Pool."
  },
  {
    "id": "csharp-17-034",
    "topic": "Async, await and Task",
    "difficulty": "hard",
    "question": "لماذا لا يمكن وضع await داخل lock عادي؟",
    "options": [
      "لأن lock مرتبط بخيط مالك، والتكملة قد تستأنف على خيط مختلف",
      "لأن await ممنوع مع الكائنات",
      "لأن lock يعمل فقط مع الأعداد",
      "لأن المترجم لا يعرف Task"
    ],
    "answer": 0,
    "explanation": "Monitor يتطلب التحرير من الخيط نفسه، لذا يُستخدم SemaphoreSlim مع WaitAsync للتنسيق غير المتزامن."
  },
  {
    "id": "csharp-17-035",
    "topic": "Async, await and Task",
    "difficulty": "hard",
    "question": "ما مشكلة تمرير async lambda إلى Parallel.For الذي يتوقع Action؟",
    "code": "Parallel.For(0, 10, async i => { await WorkAsync(i); });",
    "options": [
      "تعمل بشكل مثالي وينتظرها",
      "تُمنع دائماً وقت التجميع",
      "تتحول إلى Task تلقائياً",
      "تتحول إلى async void فلا ينتظرها Parallel.For ولا يتتبع أخطاءها"
    ],
    "answer": 3,
    "explanation": "Parallel.For لا يعرف المهام؛ البديل الحديث للعمل غير المتزامن المتوازي هو Parallel.ForEachAsync."
  },
  {
    "id": "csharp-18-001",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "easy",
    "question": "أين تعيش متغيرات القيمة المحلية البسيطة عادة أثناء تنفيذ دالة؟",
    "options": [
      "على Heap دائماً",
      "في قاعدة البيانات",
      "في سجلات المعالج حصراً",
      "على Stack إطار الاستدعاء غالباً، ما لم تُرفع لسبب كالالتقاط"
    ],
    "answer": 3,
    "explanation": "Value Types المحلية البسيطة تكون عادة على Stack، مع استثناءات يقررها المترجم والتنفيذ."
  },
  {
    "id": "csharp-18-002",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "easy",
    "question": "ما Boxing؟",
    "code": "object o = 42;",
    "options": [
      "تحويل نص إلى عدد",
      "تغليف قيمة Value Type داخل كائن على Heap",
      "نسخ مصفوفة إلى أخرى",
      "حذف كائن من الذاكرة"
    ],
    "answer": 1,
    "explanation": "Boxing يحوّل القيمة إلى مرجع object بتخصيص كائن يحتويها."
  },
  {
    "id": "csharp-18-003",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "easy",
    "question": "ما Unboxing في المثال؟",
    "code": "object o = 42; int x = (int)o;",
    "options": [
      "تغليف العدد أول مرة",
      "تحويل العدد إلى نص",
      "مقارنة مرجعين",
      "استخراج القيمة من الكائن المغلّف بتحويل صريح"
    ],
    "answer": 3,
    "explanation": "التحويل الصريح يستخرج int من الصندوق، ويجب أن يطابق النوع المخزن."
  },
  {
    "id": "csharp-18-004",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "easy",
    "question": "ما وظيفة Garbage Collector؟",
    "options": [
      "تحرير كل الموارد فور خروجها من النطاق حتماً",
      "إغلاق الملفات في لحظة محددة",
      "استرداد ذاكرة الكائنات غير القابلة للوصول تلقائياً",
      "منع كل تسربات الذاكرة المنطقية"
    ],
    "answer": 2,
    "explanation": "GC يدير ذاكرة Heap المدارة بناء على قابلية الوصول، دون توقيت حتمي."
  },
  {
    "id": "csharp-18-005",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "easy",
    "question": "لماذا نستخدم IDisposable؟",
    "options": [
      "لجعل الكائن أسرع دائماً",
      "لمنع GC من العمل",
      "لتحويل الكائن إلى Value Type",
      "لتحرير موارد تحتاج تنظيفاً حتمياً كالملفات والمقابض"
    ],
    "answer": 3,
    "explanation": "Dispose يتيح تحريراً صريحاً في وقت معلوم بدل انتظار Finalizer."
  },
  {
    "id": "csharp-18-006",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "easy",
    "question": "ماذا يضمن using statement؟",
    "code": "using var fs = File.OpenRead(\"data.bin\");",
    "options": [
      "حذف الملف بعد القراءة",
      "تشغيل الكود بالتوازي",
      "استدعاء Dispose عند مغادرة النطاق حتى عند حدوث استثناء",
      "منع الاستثناءات داخل النطاق"
    ],
    "answer": 2,
    "explanation": "using يولّد try/finally يستدعي Dispose بأمان."
  },
  {
    "id": "csharp-18-007",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "easy",
    "question": "متى يُحرَّر مورد using declaration دون أقواس؟",
    "options": [
      "فوراً بعد سطر التعريف",
      "عند نهاية النطاق المحيط الذي عُرّف فيه",
      "عند إغلاق البرنامج فقط",
      "عند أول await حتماً"
    ],
    "answer": 1,
    "explanation": "using declaration يمتد عمره إلى نهاية الكتلة المحيطة."
  },
  {
    "id": "csharp-18-008",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "easy",
    "question": "ما كائنات Generation 0؟",
    "options": [
      "الكائنات الأقدم والأكبر دائماً",
      "الكائنات الثابتة فقط",
      "الكائنات الحديثة قصيرة العمر التي يفحصها GC أولاً وأكثر تكراراً",
      "الكائنات غير المدارة"
    ],
    "answer": 2,
    "explanation": "الجيل صفر للكائنات الجديدة، وافتراض قصر عمرها يجعل جمعه رخيصاً."
  },
  {
    "id": "csharp-18-009",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "easy",
    "question": "ما دور Finalizer؟",
    "options": [
      "بديل مفضل دائماً عن Dispose",
      "تنظيف أخير غير حتمي قبل استرداد كائن يملك مورداً غير مدار",
      "يُستدعى فور خروج الكائن من النطاق",
      "يحرر الذاكرة المدارة يدوياً"
    ],
    "answer": 1,
    "explanation": "Finalizer شبكة أمان أخيرة، وتوقيته وترتيبه غير مضمونين."
  },
  {
    "id": "csharp-18-010",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "easy",
    "question": "ما Span<T>؟",
    "options": [
      "قائمة قابلة للنمو على Heap",
      "عرض خفيف على ذاكرة متصلة يتيح تقطيعها دون نسخ أو تخصيص غالباً",
      "نوع مرجعي يخزن عناصر متفرقة",
      "بديل لقاعدة البيانات"
    ],
    "answer": 1,
    "explanation": "Span<T> بنية ref struct تمثل منطقة ذاكرة متصلة بأمان نوعي وفحص حدود."
  },
  {
    "id": "csharp-18-011",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "ما Large Object Heap؟",
    "code": "byte[] big = new byte[100_000];",
    "options": [
      "جيل رابع رسمي للكائنات الصغيرة",
      "Stack الخيط الرئيسي",
      "منطقة لكائنات كبيرة، عتبتها الافتراضية نحو 85,000 بايت",
      "ذاكرة الملفات المؤقتة"
    ],
    "answer": 2,
    "explanation": "الكائنات الكبيرة توضع في LOH وتُجمع مع الجيل الثاني عادة لتقليل كلفة نقلها."
  },
  {
    "id": "csharp-18-012",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "ما GC Roots؟",
    "options": [
      "أسماء الدوال في البرنامج",
      "كل الكائنات على Heap",
      "مراجع بداية تتبع قابلية الوصول كالمتغيرات المحلية الحية والحقول الثابتة",
      "ملفات المشروع"
    ],
    "answer": 2,
    "explanation": "يبدأ GC من الجذور ويعتبر ما يصل إليه حياً."
  },
  {
    "id": "csharp-18-013",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "كيف يعمل WeakReference<T>؟",
    "code": "var weak = new WeakReference<object>(new object()); bool alive = weak.TryGetTarget(out var target);",
    "options": [
      "يحتفظ بمرجع لا يمنع جمع الهدف، ويُفحص بـ TryGetTarget",
      "يمنع جمع الهدف نهائياً",
      "ينسخ الهدف عند كل وصول",
      "يحوّل الهدف إلى Value Type"
    ],
    "answer": 0,
    "explanation": "المرجع الضعيف يسمح باسترداد الكائن إذا لم توجد مراجع قوية أخرى."
  },
  {
    "id": "csharp-18-014",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "لماذا نستدعي GC.SuppressFinalize(this) داخل Dispose؟",
    "code": "public void Dispose() { /* cleanup */ GC.SuppressFinalize(this); }",
    "options": [
      "لأن التنظيف تم حتمياً فلا حاجة لتشغيل Finalizer لاحقاً",
      "لمنع جمع الكائن نهائياً",
      "لتشغيل Finalizer فوراً",
      "لتحويل الكائن إلى جيل صفر"
    ],
    "answer": 0,
    "explanation": "كبح الـ Finalizer يوفر كلفة قائمة الإنهاء بعد تحرير المورد يدوياً."
  },
  {
    "id": "csharp-18-015",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "ماذا يحدث لكائن له Finalizer عند جمعه أول مرة؟",
    "options": [
      "يُبقى حياً ويوضع في قائمة الإنهاء ثم يُجمع في دورة لاحقة غالباً",
      "يُحذف فوراً دون Finalizer",
      "يتحول إلى كائن ثابت",
      "يُنسخ إلى Stack"
    ],
    "answer": 0,
    "explanation": "وجود Finalizer يطيل عمر الكائن ويؤخر استرداد ذاكرته."
  },
  {
    "id": "csharp-18-016",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "لماذا قد تسبب تعديلات string المتكررة تخصيصات كثيرة؟",
    "options": [
      "لأن string Value Type",
      "لأن string غير قابل للتعديل، وكل تعديل ينتج كائناً جديداً",
      "لأن GC لا يجمع النصوص",
      "لأن النصوص تُخزن على Stack دائماً"
    ],
    "answer": 1,
    "explanation": "Immutability تعني إنشاء نسخ جديدة؛ StringBuilder أنسب للبناء المتكرر."
  },
  {
    "id": "csharp-18-017",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "لماذا لا يمكن تخزين Span<T> كحقل في class عادي؟",
    "options": [
      "لأنه نوع مرجعي كبير",
      "لأنه ref struct مقيد بالـ Stack لضمان سلامة الذاكرة",
      "لأنه لا يدعم الفهرسة",
      "لأنه يعمل مع النصوص فقط"
    ],
    "answer": 1,
    "explanation": "قيود ref struct تمنع هروب Span إلى Heap حيث قد يبطل مرجعه."
  },
  {
    "id": "csharp-18-018",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "ما الفرق العملي بين Memory<T> و Span<T>؟",
    "code": "Memory<byte> mem = new byte[16]; Span<byte> span = mem.Span;",
    "options": [
      "Span يمكن تخزينه في حقول وMemory لا يمكن",
      "Memory يمكن تخزينه على Heap وتمريره عبر await، وSpan أخف ومقيد بالـ Stack",
      "لا فرق إطلاقاً",
      "Memory يعمل مع byte فقط"
    ],
    "answer": 1,
    "explanation": "Memory<T> مناسب للعمر الطويل والأسنكرونية، وSpan للمعالجة المتزامنة السريعة."
  },
  {
    "id": "csharp-18-019",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "كيف تتجنب Generics كثيراً من Boxing؟",
    "code": "var list = new List<int> { 1, 2, 3 };",
    "options": [
      "لأن List<int> تخزن int مباشرة دون تغليفه كـ object",
      "لأنها تحوّل كل شيء إلى string",
      "لأنها تلغي Heap نهائياً",
      "لأنها تمنع GC"
    ],
    "answer": 0,
    "explanation": "الأنواع العامة المتخصصة تتجنب التغليف الذي يحدث مع المجموعات غير العامة."
  },
  {
    "id": "csharp-18-020",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "ما أثر تمرير struct كبير بالقيمة مراراً؟",
    "options": [
      "نسخ كل حقوله عند كل تمرير، ما قد يكلف أداءً",
      "يتحول تلقائياً إلى class",
      "يُخزن دائماً على Heap",
      "يمنع تعديل الحقول"
    ],
    "answer": 0,
    "explanation": "Value Types تُنسخ؛ التمرير بـ in أو ref قد يتجنب النسخ عند الحاجة."
  },
  {
    "id": "csharp-18-021",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "ما النوع المناسب لتحرير غير متزامن لمورد؟",
    "code": "await using var resource = GetResource();",
    "options": [
      "IAsyncDisposable مع await using",
      "IDisposable فقط دائماً",
      "Finalizer غير متزامن",
      "GC.Collect() بعد كل استخدام"
    ],
    "answer": 0,
    "explanation": "IAsyncDisposable يتيح DisposeAsync لعمليات تحرير تحتاج انتظاراً."
  },
  {
    "id": "csharp-18-022",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "هل يمكن الاعتماد على ترتيب تشغيل Finalizers لكائنين مرتبطين؟",
    "options": [
      "نعم، بترتيب الإنشاء دائماً",
      "لا، الترتيب والتوقيت غير مضمونين",
      "نعم، بترتيب عكسي دائماً",
      "نعم إذا كانا في الجيل نفسه"
    ],
    "answer": 1,
    "explanation": "لا يجوز بناء منطق يعتمد على ترتيب إنهاء الكائنات."
  },
  {
    "id": "csharp-18-023",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "medium",
    "question": "لماذا يُتجنب استدعاء GC.Collect() روتينياً؟",
    "options": [
      "لأنه يحذف الكائنات الحية",
      "لأنه ممنوع في C#",
      "لأنه يوقف البرنامج نهائياً",
      "لأنه قد يفرض جمعاً مكلفاً ويشوّه ضبط GC الذاتي للأداء"
    ],
    "answer": 3,
    "explanation": "GC مضبوط ذاتياً عادة، والجمع القسري استثناء لسيناريوهات مقاسة."
  },
  {
    "id": "csharp-18-024",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "في Dispose Pattern، ماذا يعني disposing = false عند استدعائه من Finalizer؟",
    "options": [
      "حرّر الموارد غير المدارة فقط ولا تلمس كائنات مدارة قد تكون أُنهيت",
      "حرّر كل شيء مرتين",
      "لا تحرر أي مورد",
      "حوّل الكائن إلى جيل ثانٍ"
    ],
    "answer": 0,
    "explanation": "التمييز يحمي من الوصول إلى كائنات مدارة غير مضمونة الحالة أثناء الإنهاء."
  },
  {
    "id": "csharp-18-025",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "لماذا يُفضَّل SafeHandle على Finalizer يدوي لمقبض نظام؟",
    "options": [
      "يلغي الحاجة إلى إغلاق المورد",
      "يدير المقبض بعدّ مرجعي آمن ويمنع إعادة استخدام مقبض مغلق",
      "يجعل المقبض قابلاً للنسخ بحرية",
      "يمنع GC نهائياً"
    ],
    "answer": 1,
    "explanation": "SafeHandle مصمم لسلامة المقابض غير المدارة ومشكلات إعادة التدوير."
  },
  {
    "id": "csharp-18-026",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "ما الفرق بين Weak Reference قصير وطويل التتبع؟",
    "options": [
      "الطويل يمنع الجمع نهائياً",
      "الطويل trackResurrection يبقى صالحاً بعد الإحياء في Finalizer، والقصير يُصفَّر قبله",
      "القصير يعمل مع النصوص فقط",
      "لا فرق في .NET"
    ],
    "answer": 1,
    "explanation": "معامل trackResurrection يحدد بقاء المرجع الضعيف بعد إحياء الكائن."
  },
  {
    "id": "csharp-18-027",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "ما فائدة stackalloc مع Span<byte>؟",
    "code": "Span<byte> buffer = stackalloc byte[64];",
    "options": [
      "تخصيص مصفوفة دائمة على Heap",
      "تخصيص مخزن مؤقت على Stack دون Heap، ضمن حدود آمنة",
      "حجز ذاكرة ملف",
      "إنشاء Thread جديد"
    ],
    "answer": 1,
    "explanation": "stackalloc مناسب لمخازن صغيرة قصيرة العمر، مع الحذر من تجاوز Stack."
  },
  {
    "id": "csharp-18-028",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "ما القاعدة الأساسية عند استئجار مصفوفة من ArrayPool<T>؟",
    "options": [
      "حذفها بـ Dispose دائماً",
      "الاحتفاظ بها طوال عمر التطبيق",
      "إعادتها بـ Return وعدم استخدامها بعد الإعادة لأنها قد تُعطى لغيرك",
      "تعديل طولها مباشرة"
    ],
    "answer": 2,
    "explanation": "المصفوفة المستأجرة ملك للمجمع بعد إعادتها، واستخدامها لاحقاً خطأ."
  },
  {
    "id": "csharp-18-029",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "ما أثر Pinning كائن بـ fixed على GC؟",
    "options": [
      "يجعل الكائن خالداً",
      "يمنع نقل الكائن أثناء الضغط، وقد يسبب تجزئة إذا طال أو كثر",
      "ينقله إلى Stack",
      "يلغي فحص الحدود نهائياً"
    ],
    "answer": 1,
    "explanation": "التثبيت ضروري لتمرير مؤشرات غير مدارة لكنه يقيد ضغط Heap."
  },
  {
    "id": "csharp-18-030",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "ماذا يعني Promotion في GC؟",
    "options": [
      "ترقية نوع الكائن إلى مشتق",
      "نقل الكائن إلى Stack",
      "نقل كائن نجا من جمع جيل إلى الجيل الأعلى",
      "تحويله إلى مرجع ضعيف"
    ],
    "answer": 2,
    "explanation": "الكائنات الناجية تُرقّى لافتراض أنها أطول عمراً."
  },
  {
    "id": "csharp-18-031",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "لماذا لا يجوز استخدام Span<T> عبر نقطة await؟",
    "options": [
      "لأن await يحوّل كل شيء إلى object",
      "لأن Span لا يدعم byte",
      "لأن المترجم يمنع async مع المصفوفات",
      "لأنه قد يشير لذاكرة Stack لا تبقى صالحة بعد تعليق الدالة"
    ],
    "answer": 3,
    "explanation": "قيود ref struct تمنع بقاء Span في آلة حالة async؛ Memory<T> هو البديل."
  },
  {
    "id": "csharp-18-032",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "ما مبدأ ملكية IDisposable عند حقن خدمة مشتركة في مكوّن؟",
    "options": [
      "حرّر كل ما تستلمه فوراً",
      "لا تُحرّر مورداً لا تملكه؛ مالكه أو حاوية DI مسؤول عن عمره",
      "استدع Dispose بعد كل استخدام دائماً",
      "اترك Finalizer دائماً"
    ],
    "answer": 1,
    "explanation": "التحرير المزدوج أو المبكر لمورد مشترك يسبب أخطاء؛ الملكية تحدد المسؤول."
  },
  {
    "id": "csharp-18-033",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "هل يسبب using لقيمة null استثناء عند Dispose؟",
    "code": "IDisposable? d = null; using (d) { }",
    "options": [
      "نعم دائماً NullReferenceException",
      "يمنع المترجم ذلك دائماً",
      "يُستدعى Finalizer بدلاً منه",
      "لا، الكود المولّد يفحص null قبل Dispose"
    ],
    "answer": 3,
    "explanation": "using مصمم للتعامل بأمان مع مورد قد يكون null."
  },
  {
    "id": "csharp-18-034",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "ما خطر إحياء كائن Resurrection داخل Finalizer بتخزين this في حقل static؟",
    "options": [
      "يُنشأ كائن جديد نظيف",
      "يعود الكائن حياً بعد إنهائه بحالة قد تكون محررة، ولا يُعاد Finalizer تلقائياً",
      "يُلغى الجمع نهائياً لكل الكائنات",
      "يتحول الكائن إلى Value Type"
    ],
    "answer": 1,
    "explanation": "الإحياء يعيد الكائن للوصول بعد تنظيفه، وهو نمط خطير نادراً ما يصح."
  },
  {
    "id": "csharp-18-035",
    "topic": "Memory, GC, IDisposable and using",
    "difficulty": "hard",
    "question": "ما فائدة ConditionalWeakTable<TKey,TValue>؟",
    "options": [
      "جعل المفتاح خالداً",
      "ربط بيانات إضافية بكائن دون منع جمعه، وتُحذف البيانات معه",
      "تخزين قيم Value Type فقط",
      "استبدال Dictionary في كل الحالات"
    ],
    "answer": 1,
    "explanation": "هي تربط عمر القيمة بعمر المفتاح عبر مراجع ضعيفة دون تسريب."
  },
  {
    "id": "csharp-19-001",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "easy",
    "question": "ما Reflection في .NET؟",
    "options": [
      "تحويل الكود إلى لغة آلة وقت التجميع",
      "نسخ الكائنات تلقائياً",
      "فحص بيانات الأنواع الوصفية والتعامل معها وقت التشغيل",
      "تشغيل الكود بالتوازي"
    ],
    "answer": 2,
    "explanation": "Reflection يقرأ Metadata الأنواع والأعضاء ويمكنه إنشاء كائنات واستدعاء أعضاء."
  },
  {
    "id": "csharp-19-002",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "easy",
    "question": "ما الفرق بين typeof(string) و \"x\".GetType()؟",
    "code": "Type a = typeof(string); Type b = \"x\".GetType();",
    "options": [
      "لا فرق إطلاقاً",
      "الأول نوع معروف وقت التجميع، والثاني النوع الفعلي للكائن وقت التشغيل",
      "GetType يعمل على الأنواع فقط لا الكائنات",
      "typeof يُرجع نصاً"
    ],
    "answer": 1,
    "explanation": "typeof يأخذ اسم نوع، وGetType يكشف نوع مثيل موجود."
  },
  {
    "id": "csharp-19-003",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "easy",
    "question": "ما Attribute في C#؟",
    "code": "[Obsolete(\"Use NewMethod instead\")] void OldMethod() { }",
    "options": [
      "دالة تُنفذ تلقائياً عند إنشاء الكائن",
      "بيانات وصفية تعريفية تُرفق بنوع أو عضو وتُقرأ عبر Reflection",
      "متغير خاص داخل class",
      "نوع من الحلقات"
    ],
    "answer": 1,
    "explanation": "السمات تخزن معلومات إضافية في Metadata دون تغيير منطق التنفيذ مباشرة."
  },
  {
    "id": "csharp-19-004",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "easy",
    "question": "كيف يُعرَّف Custom Attribute؟",
    "options": [
      "interface يرث IDisposable",
      "class يرث Attribute ويُسمى عادة بلاحقة Attribute",
      "struct ثابت فقط",
      "دالة static باسم Attribute"
    ],
    "answer": 1,
    "explanation": "يرث السمة المخصصة من System.Attribute، واللاحقة اصطلاح يسمح بحذفها عند الاستخدام."
  },
  {
    "id": "csharp-19-005",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "easy",
    "question": "ما وظيفة AttributeUsage؟",
    "options": [
      "تشغيل السمة وقت التجميع",
      "تحويل السمة إلى دالة",
      "منع Reflection من قراءتها",
      "تحديد الأهداف المسموحة للسمة وتكرارها ووراثتها"
    ],
    "answer": 3,
    "explanation": "AttributeUsage يضبط ValidOn وAllowMultiple وInherited."
  },
  {
    "id": "csharp-19-006",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "easy",
    "question": "ما شروط Extension Method؟",
    "code": "static class TextExt { public static int WordCount(this string s) => s.Split(' ').Length; }",
    "options": [
      "دالة instance في أي class",
      "دالة داخل interface فقط",
      "معامل أخير مسبوق بـ this",
      "دالة static في class static وأول معامل مسبوق بـ this"
    ],
    "answer": 3,
    "explanation": "هذه الصيغة تجعل الدالة تظهر كأنها عضو في نوع المعامل الأول."
  },
  {
    "id": "csharp-19-007",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "easy",
    "question": "ما الذي يجب فعله لاستخدام Extension Method من namespace آخر؟",
    "options": [
      "وراثة الـ class الثابت",
      "إنشاء مثيل من الـ class الثابت",
      "استيراد الـ namespace بـ using",
      "تفعيل Reflection"
    ],
    "answer": 2,
    "explanation": "طرق التوسيع تُكتشف من الـ namespaces المستوردة في الملف."
  },
  {
    "id": "csharp-19-008",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "easy",
    "question": "ماذا تُرجع GetMethod وما استخدامها؟",
    "code": "MethodInfo? m = typeof(string).GetMethod(\"ToUpper\", Type.EmptyTypes);",
    "options": [
      "MethodInfo يصف الدالة ويمكن استدعاؤه بـ Invoke",
      "نتيجة تنفيذ الدالة مباشرة",
      "نص كود الدالة",
      "قائمة كل الحقول"
    ],
    "answer": 0,
    "explanation": "MethodInfo يمثل الدالة في Metadata ويتيح استدعاءها ديناميكياً."
  },
  {
    "id": "csharp-19-009",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "easy",
    "question": "كيف تقرأ قيمة خاصية عبر Reflection؟",
    "code": "var p = typeof(Person).GetProperty(\"Name\"); var v = p?.GetValue(person);",
    "options": [
      "باستخدام PropertyInfo.GetValue على المثيل",
      "باستخدام FieldInfo دائماً",
      "بتحويل الكائن إلى string",
      "باستدعاء GetType فقط"
    ],
    "answer": 0,
    "explanation": "PropertyInfo يصف الخاصية ويوفر GetValue وSetValue."
  },
  {
    "id": "csharp-19-010",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "easy",
    "question": "ما وظيفة Activator.CreateInstance؟",
    "code": "object? obj = Activator.CreateInstance(typeof(Person));",
    "options": [
      "حذف مثيل موجود",
      "نسخ نوع جديد",
      "تشغيل Finalizer",
      "إنشاء مثيل من نوع يُعرف وقت التشغيل"
    ],
    "answer": 3,
    "explanation": "Activator ينشئ كائنات ديناميكياً من Type أو اسم نوع."
  },
  {
    "id": "csharp-19-011",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "easy",
    "question": "ماذا تحتوي Assembly؟",
    "options": [
      "أنواعاً وموارد وMetadata مجمعة كوحدة نشر وتنفيذ",
      "خيوطاً عاملة فقط",
      "قاعدة بيانات مدمجة",
      "ملفات مصدر C# حصراً"
    ],
    "answer": 0,
    "explanation": "Assembly هي وحدة الكود والبيانات الوصفية في .NET."
  },
  {
    "id": "csharp-19-012",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "medium",
    "question": "كيف تحصل على دالة private عبر Reflection؟",
    "code": "var m = typeof(Foo).GetMethod(\"Secret\", BindingFlags.Instance | BindingFlags.NonPublic);",
    "options": [
      "استخدام typeof فقط",
      "استيراد namespace النوع",
      "جعل الدالة static",
      "تحديد BindingFlags.Instance مع NonPublic"
    ],
    "answer": 3,
    "explanation": "BindingFlags يتحكم في نطاق البحث ووضوح الأعضاء المطلوبة."
  },
  {
    "id": "csharp-19-013",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "medium",
    "question": "كيف تقرأ سمة مخصصة من نوع؟",
    "code": "var attr = typeof(Foo).GetCustomAttribute<MyAttribute>();",
    "options": [
      "باستدعاء السمة كدالة",
      "بتحويل النوع إلى Attribute",
      "باستخدام GetCustomAttribute<T> من Reflection",
      "بقراءة اسم الملف"
    ],
    "answer": 2,
    "explanation": "GetCustomAttribute<T> يبحث في Metadata ويُرجع مثيل السمة أو null."
  },
  {
    "id": "csharp-19-014",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "medium",
    "question": "إذا وُجدت دالة instance وExtension Method بالتوقيع نفسه، أيهما تُختار؟",
    "options": [
      "Extension Method دائماً",
      "يحدث خطأ تجميع حتماً",
      "الأحدث تعريفاً",
      "دالة الـ instance دائماً، ولا تستطيع التوسيع تجاوزها"
    ],
    "answer": 3,
    "explanation": "طرق التوسيع احتياطية عند غياب عضو instance مناسب."
  },
  {
    "id": "csharp-19-015",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "medium",
    "question": "ما فائدة Extension Method على interface؟",
    "options": [
      "إجبار كل منفذ على إعادة التعريف",
      "توفير سلوك مشترك لكل الأنواع المنفذة دون تعديلها",
      "تحويل interface إلى class",
      "منع الوراثة"
    ],
    "answer": 1,
    "explanation": "تعريف التوسيع على interface يضيف عمليات لكل منفذيه."
  },
  {
    "id": "csharp-19-016",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "medium",
    "question": "ما كلفة Reflection الأساسية مقارنة بالاستدعاء المباشر؟",
    "options": [
      "يمنع التجميع دائماً",
      "يستهلك Stack فقط",
      "لا توجد أي كلفة",
      "أبطأ غالباً ويصعّب Trimming وAOT إن لم تُعلن الأنواع المحفوظة"
    ],
    "answer": 3,
    "explanation": "البحث والاستدعاء الديناميكي أبطأ، والتحليل الثابت قد لا يرى الأنواع المستخدمة."
  },
  {
    "id": "csharp-19-017",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "medium",
    "question": "ما أنواع القيم المسموحة لمعاملات Attribute؟",
    "options": [
      "قيم ثابتة وقت التجميع كالأعداد والنصوص وtypeof وenum",
      "أي كائن يُنشأ وقت التشغيل",
      "دوال lambda",
      "مثيلات List قابلة للتعديل"
    ],
    "answer": 0,
    "explanation": "معاملات السمات تُخزن في Metadata لذا يجب أن تكون ثوابت معروفة للمترجم."
  },
  {
    "id": "csharp-19-018",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "medium",
    "question": "ما علاقة Type بـ MemberInfo؟",
    "options": [
      "Type يرث MemberInfo لأنه عضو له اسم وMetadata",
      "MemberInfo يرث Type",
      "لا علاقة بينهما",
      "Type هو FieldInfo خاص"
    ],
    "answer": 0,
    "explanation": "الأنواع والدوال والخصائص كلها أعضاء توصف بأنواع مشتقة من MemberInfo."
  },
  {
    "id": "csharp-19-019",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "medium",
    "question": "كيف تستنتج Generic Extension Method نوعها؟",
    "code": "public static T FirstOr<T>(this IEnumerable<T> src, T fallback) => src.FirstOrDefault() ?? fallback;",
    "options": [
      "من قيمة الإرجاع فقط",
      "من نوع المجموعة المستدعاة عليها دون كتابة T غالباً",
      "لا يمكن استنتاجها أبداً",
      "من اسم الدالة"
    ],
    "answer": 1,
    "explanation": "استنتاج الأنواع يعمل من معاملات الدالة كما في الدوال العامة العادية."
  },
  {
    "id": "csharp-19-020",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "medium",
    "question": "ماذا يحدث لاستثناء ترميه دالة مستدعاة بـ MethodInfo.Invoke؟",
    "options": [
      "يختفي تماماً",
      "يُغلَّف داخل TargetInvocationException واستثناؤه الداخلي هو الأصلي",
      "يتحول إلى قيمة إرجاع",
      "يُرمى كما هو دائماً دون تغليف"
    ],
    "answer": 1,
    "explanation": "Invoke يغلف استثناء الهدف، لذا يجب فحص InnerException عند الحاجة."
  },
  {
    "id": "csharp-19-021",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "medium",
    "question": "ما فائدة DynamicallyAccessedMembers؟",
    "options": [
      "تشغيل الأعضاء بالتوازي",
      "إخفاء الأعضاء عن Reflection",
      "تحويل الأعضاء إلى static",
      "إعلان الأعضاء التي يحتاجها Reflection ليحفظها الـ Trimming"
    ],
    "answer": 3,
    "explanation": "هذه السمة تخبر أدوات التقليم بما يجب الاحتفاظ به من Metadata."
  },
  {
    "id": "csharp-19-022",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "hard",
    "question": "متى تتفوق Expression Trees على Reflection المتكرر؟",
    "options": [
      "عند قراءة اسم نوع مرة واحدة",
      "عند تعريف Attribute",
      "عند تجميعها إلى Delegate مرة ثم استدعائها بسرعة قريبة من المباشر",
      "لا تتفوق أبداً"
    ],
    "answer": 2,
    "explanation": "كلفة بناء وتجميع التعبير تُدفع مرة، ثم يصبح الاستدعاء سريعاً."
  },
  {
    "id": "csharp-19-023",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "hard",
    "question": "ما Reflection.Emit؟",
    "options": [
      "توليد IL وأنواع ودوال ديناميكياً وقت التشغيل",
      "حذف Metadata من Assembly",
      "تحويل C# إلى JavaScript",
      "تشغيل Finalizers يدوياً"
    ],
    "answer": 0,
    "explanation": "Emit يبني كوداً ديناميكياً على مستوى IL لسيناريوهات متقدمة."
  },
  {
    "id": "csharp-19-024",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "hard",
    "question": "ماذا يضبط AllowMultiple في AttributeUsage؟",
    "options": [
      "عدد معاملات السمة",
      "إمكان تطبيق السمة نفسها أكثر من مرة على الهدف نفسه",
      "عدد مرات قراءتها",
      "وراثتها للأنواع المشتقة"
    ],
    "answer": 1,
    "explanation": "AllowMultiple يسمح بتكرار السمة على العنصر ذاته."
  },
  {
    "id": "csharp-19-025",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "hard",
    "question": "ماذا يحدث عند استيراد namespaceين فيهما Extension Method بالتوقيع نفسه واستدعائها؟",
    "code": "using A; using B; string s = \"x\"; s.Foo();",
    "options": [
      "تُختار الأولى أبجدياً",
      "تُنفذ كلتاهما",
      "تُلغى الطريقتان",
      "خطأ تجميع لغموض الاختيار بين الطريقتين"
    ],
    "answer": 3,
    "explanation": "عند تساوي الأفضلية لا يستطيع المترجم الحسم فيرفض الاستدعاء."
  },
  {
    "id": "csharp-19-026",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "hard",
    "question": "ماذا يحدث عند MakeGenericType بمعامل ينتهك قيداً عاماً؟",
    "options": [
      "ينجح دائماً دون فحص",
      "يرمي استثناء وقت التشغيل لأن القيد يُفحص عند بناء النوع",
      "يُتجاهل القيد نهائياً",
      "يتحول المعامل إلى object"
    ],
    "answer": 1,
    "explanation": "بناء النوع العام ديناميكياً يتحقق من القيود ويرفض المخالف."
  },
  {
    "id": "csharp-19-027",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "hard",
    "question": "هل الوصول إلى private members عبر Reflection يعني كسر أمان العملية؟",
    "options": [
      "نعم، يمنح صلاحيات نظام التشغيل",
      "لا يمكن الوصول إليها أبداً",
      "هو كسر لتغليف داخل العملية نفسها، وليس حد أمان بين كود موثوق وغير موثوق في .NET الحديث",
      "يحوّلها إلى public في الكود المصدري"
    ],
    "answer": 2,
    "explanation": "private حد تصميم داخل العملية، والحماية الحقيقية حدود عمليات وصلاحيات نظام."
  },
  {
    "id": "csharp-19-028",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "hard",
    "question": "كيف تختلف Source Generators عن Reflection؟",
    "options": [
      "تعمل وقت التجميع لتوليد كود، بينما Reflection يفحص Metadata وقت التشغيل",
      "كلاهما يعمل وقت التشغيل فقط",
      "Source Generators تقرأ قاعدة البيانات",
      "Reflection يولّد ملفات مصدر"
    ],
    "answer": 0,
    "explanation": "المولدات تنتج كوداً يراه المترجم، ما يناسب الأداء وAOT."
  },
  {
    "id": "csharp-19-029",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "hard",
    "question": "هل يمكن استدعاء Extension Method على مرجع null؟",
    "code": "string? s = null; int n = s.SafeLength(); // SafeLength handles null",
    "options": [
      "لا، يحدث NullReferenceException قبل الدخول حتماً",
      "فقط مع Value Types",
      "فقط إذا كانت virtual",
      "نعم إذا عالجت الدالة null، لأنها static في الحقيقة"
    ],
    "answer": 3,
    "explanation": "الاستدعاء يتحول لدالة static تمرر null، فتستطيع فحصه."
  },
  {
    "id": "csharp-19-030",
    "topic": "Reflection, attributes and extension methods",
    "difficulty": "hard",
    "question": "ماذا يحدث عند محاولة تعيين حقل readonly عبر Reflection بعد إنشاء الكائن في .NET الحديث؟",
    "options": [
      "ينجح دائماً كما في الحقول العادية",
      "يرمي FieldAccessException غالباً لأن الحقل initonly",
      "يحوّل الحقل إلى property",
      "يُتجاهل التعيين بصمت"
    ],
    "answer": 1,
    "explanation": ".NET الحديث يقيّد تعديل الحقول readonly خارج المنشئ حفاظاً على ثوابت النوع."
  },
  {
    "id": "csharp-20-001",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "ماذا تفعّل Nullable Reference Types؟",
    "options": [
      "فحص null تلقائياً وقت التشغيل في كل مكان",
      "منع null نهائياً من البرنامج",
      "تحليلاً وقت التجميع يحذر من احتمال null عند استخدام ? وعدمها",
      "تحويل المراجع إلى Value Types"
    ],
    "answer": 2,
    "explanation": "هي annotations وتحليل تدفق، وليست تغييراً في تمثيل المرجع وقت التشغيل."
  },
  {
    "id": "csharp-20-002",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "ما الفرق بين string و string? مع تفعيل Nullable؟",
    "code": "string a = \"x\"; string? b = null;",
    "options": [
      "الأول يُتوقع ألا يكون null والثاني قد يكون null صراحة",
      "الثاني Value Type",
      "الأول يقبل null دون تحذير دائماً",
      "لا فرق في التحليل"
    ],
    "answer": 0,
    "explanation": "علامة ? تعلن قصد السماح بـ null وتوجّه تحذيرات المترجم."
  },
  {
    "id": "csharp-20-003",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "ماذا تعني required على خاصية؟",
    "code": "public required string Name { get; init; }",
    "options": [
      "تصبح للقراءة فقط تلقائياً",
      "لا يمكن أن تكون null أبداً وقت التشغيل",
      "تُحفظ في قاعدة البيانات تلقائياً",
      "يجب تعيينها عند إنشاء الكائن بـ Object Initializer أو منشئ معلّم"
    ],
    "answer": 3,
    "explanation": "required يفرض حضور التعيين وقت التجميع، ولا يضمن وحده قيمة غير null."
  },
  {
    "id": "csharp-20-004",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "متى يمكن تعيين خاصية init؟",
    "code": "var p = new Person { Name = \"Sara\" };",
    "options": [
      "في أي وقت بعد الإنشاء",
      "داخل Finalizer فقط",
      "عند قراءتها أول مرة",
      "أثناء إنشاء الكائن وتهيئته فقط"
    ],
    "answer": 3,
    "explanation": "init يسمح بالتعيين في التهيئة ثم يمنع التعديل اللاحق."
  },
  {
    "id": "csharp-20-005",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "ما Primary Constructor في class؟",
    "code": "class Point(int x, int y) { public int X => x; }",
    "options": [
      "منشئ static بلا معاملات",
      "دالة Main مختصرة",
      "معاملات في تعريف النوع متاحة داخل جسمه",
      "خاصية تلقائية لكل معامل"
    ],
    "answer": 2,
    "explanation": "معاملات المنشئ الأساسي في النطاق داخل النوع، ولا تتحول تلقائياً لخصائص في class."
  },
  {
    "id": "csharp-20-006",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "ما Collection Expression؟",
    "code": "int[] numbers = [1, 2, 3];",
    "options": [
      "استعلام LINQ",
      "مصفوفة متعددة الأبعاد حصراً",
      "تحويل نص إلى أعداد",
      "صيغة مختصرة موجهة بالنوع الهدف لإنشاء مجموعة"
    ],
    "answer": 3,
    "explanation": "الأقواس المعقوفة تنشئ المجموعة المناسبة للنوع الهدف في C# الحديثة."
  },
  {
    "id": "csharp-20-007",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "ما فائدة Raw String Literal؟",
    "code": "string json = \"\"\"{\"name\":\"Sara\"}\"\"\";",
    "options": [
      "تشفير النص تلقائياً",
      "كتابة نص فيه علامات اقتباس دون هروب متكرر",
      "تحويل النص إلى byte[]",
      "منع حقن SQL"
    ],
    "answer": 1,
    "explanation": "ثلاث علامات اقتباس أو أكثر تسمح باحتواء الاقتباسات والأسطر بسهولة."
  },
  {
    "id": "csharp-20-008",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "كيف نمنع SQL Injection في كود C#؟",
    "code": "cmd.CommandText = \"SELECT * FROM Users WHERE Id = @id\"; cmd.Parameters.AddWithValue(\"@id\", id);",
    "options": [
      "استبدال علامات الاقتباس يدوياً فقط",
      "إخفاء رسائل الخطأ فقط",
      "استخدام string.Format لبناء الاستعلام",
      "استخدام Parameterized Queries وعدم دمج مدخلات المستخدم في نص SQL"
    ],
    "answer": 3,
    "explanation": "المعاملات تفصل البيانات عن أوامر SQL فلا تُفسَّر المدخلات ككود."
  },
  {
    "id": "csharp-20-009",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "أين تُحفظ الأسرار ككلمات المرور ومفاتيح API؟",
    "options": [
      "داخل الكود المصدري",
      "في تعليق بالمشروع",
      "في Secret Manager أو متغيرات بيئة آمنة خارج الكود والمستودع",
      "في رسائل السجل"
    ],
    "answer": 2,
    "explanation": "الأسرار لا تُكتب في المصدر ولا تُرفع إلى Git."
  },
  {
    "id": "csharp-20-010",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "ما مبدأ Input Validation السليم؟",
    "options": [
      "الثقة بفحص الواجهة فقط",
      "قبول كل شيء ثم تنظيفه لاحقاً",
      "التحقق خادمياً بقائمة سماح Allowlist للنوع والطول والمدى والشكل",
      "حذف كلمات ممنوعة فقط"
    ],
    "answer": 2,
    "explanation": "الفحص الخادمي بقواعد إيجابية صارمة أساس الدفاع."
  },
  {
    "id": "csharp-20-011",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "ما فائدة Immutability؟",
    "options": [
      "زيادة استهلاك الذاكرة دائماً",
      "منع إنشاء نسخ جديدة",
      "تقليل التعديلات غير المتوقعة وتسهيل المشاركة الآمنة بين الخيوط",
      "إلغاء الحاجة للاختبار"
    ],
    "answer": 2,
    "explanation": "الكائن غير القابل للتعديل يبقى ثابت الحالة بعد إنشائه."
  },
  {
    "id": "csharp-20-012",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "ما Switch Expression؟",
    "code": "string label = n switch { 0 => \"zero\", _ => \"other\" };",
    "options": [
      "صيغة تعبيرية لاختيار قيمة بأنماط Pattern Matching بشكل موجز",
      "حلقة تكرار جديدة",
      "بديل عن قاعدة البيانات",
      "طريقة لتشغيل خيوط"
    ],
    "answer": 0,
    "explanation": "Switch Expression يُرجع قيمة مباشرة ويدعم الأنماط والشروط."
  },
  {
    "id": "csharp-20-013",
    "topic": "Security, best practices and modern C#",
    "difficulty": "easy",
    "question": "ما File-Scoped Namespace؟",
    "options": [
      "إعلان namespace بسطر واحد ينطبق على الملف كله دون أقواس",
      "namespace داخل دالة",
      "حذف namespace من المشروع",
      "namespace خاص بالاختبارات"
    ],
    "answer": 0,
    "explanation": "الصيغة الحديثة تقلل التداخل: namespace MyApp; ثم الأنواع."
  },
  {
    "id": "csharp-20-014",
    "topic": "Security, best practices and modern C#",
    "difficulty": "medium",
    "question": "ماذا يفعل عامل null-forgiving ‏!‎؟",
    "code": "string s = maybeNull!;",
    "options": [
      "يحوّل null إلى نص فارغ",
      "يرمي استثناء إذا كان null",
      "يكتم تحذير المترجم فقط ولا يضيف فحصاً وقت التشغيل",
      "ينشئ كائناً جديداً"
    ],
    "answer": 2,
    "explanation": "علامة ! تأكيد للمترجم يتحمل المبرمج مسؤوليته، وقد يبقى null فعلياً."
  },
  {
    "id": "csharp-20-015",
    "topic": "Security, best practices and modern C#",
    "difficulty": "medium",
    "question": "هل تمنع required string تعيين null صراحة؟",
    "options": [
      "لا؛ تفرض التعيين لكن تعيين null قد يمر مع تحذير Nullable",
      "نعم تمنعه وقت التشغيل دائماً",
      "نعم تحوّله لنص فارغ",
      "لا يمكن تعيين الخاصية أصلاً"
    ],
    "answer": 0,
    "explanation": "required عن حضور التعيين، وNullable عن احتمال null، وهما مفهومان مختلفان."
  },
  {
    "id": "csharp-20-016",
    "topic": "Security, best practices and modern C#",
    "difficulty": "medium",
    "question": "هل ينشئ Primary Constructor في class خصائص تلقائياً؟",
    "options": [
      "لا، المعاملات متاحة للاستخدام ويجب تعريف الخصائص صراحة إن أردتها",
      "نعم خصائص init لكل معامل",
      "نعم حقول public لكل معامل",
      "نعم فقط للمعاملات النصية"
    ],
    "answer": 0,
    "explanation": "على خلاف record، لا يولّد class العادي خصائص من معاملاته الأساسية."
  },
  {
    "id": "csharp-20-017",
    "topic": "Security, best practices and modern C#",
    "difficulty": "medium",
    "question": "ماذا يفعل عامل Spread ‏..‎ في Collection Expression؟",
    "code": "int[] all = [..first, ..second, 9];",
    "options": [
      "ينسخ مرجع المجموعة نفسها",
      "يفرد عناصر مجموعة داخل المجموعة الجديدة",
      "يحذف العناصر المكررة",
      "يرتب العناصر"
    ],
    "answer": 1,
    "explanation": "Spread يدرج عناصر المصدر واحداً واحداً في النتيجة."
  },
  {
    "id": "csharp-20-018",
    "topic": "Security, best practices and modern C#",
    "difficulty": "medium",
    "question": "كيف نكتب Interpolation داخل Raw String فيه أقواس مفردة؟",
    "options": [
      "باستخدام $ واحد دائماً",
      "باستخدام $$ قبل النص و{{ }} للتعبيرات",
      "بمنع الأقواس نهائياً",
      "بتحويل النص إلى char[]"
    ],
    "answer": 1,
    "explanation": "عدد علامات $ يحدد عدد الأقواس اللازمة لبدء التعبير."
  },
  {
    "id": "csharp-20-019",
    "topic": "Security, best practices and modern C#",
    "difficulty": "medium",
    "question": "ما ميزة record مع with Expression؟",
    "code": "var copy = person with { Name = \"Lina\" };",
    "options": [
      "إنشاء نسخة معدلة مع بقاء الأصل دون تغيير ومساواة بالقيمة",
      "تعديل الأصل مباشرة",
      "نسخ المرجع نفسه فقط",
      "حذف الخصائص غير المعدلة"
    ],
    "answer": 0,
    "explanation": "with ينسخ الكائن ويغيّر خصائص محددة، وrecord يقارن بالقيم افتراضياً."
  },
  {
    "id": "csharp-20-020",
    "topic": "Security, best practices and modern C#",
    "difficulty": "medium",
    "question": "ما الفرق بين init Property و readonly Field؟",
    "options": [
      "لا فرق إطلاقاً",
      "init خاصية تُعيَّن في التهيئة، وreadonly حقل يُعيَّن في تعريفه أو المنشئ",
      "readonly يُعيَّن في أي وقت",
      "init يعمل مع الحقول فقط"
    ],
    "answer": 1,
    "explanation": "كلاهما يقيد التعديل لكن في سياقين مختلفين: خاصية مقابل حقل."
  },
  {
    "id": "csharp-20-021",
    "topic": "Security, best practices and modern C#",
    "difficulty": "medium",
    "question": "كيف تُخزن كلمات المرور بأمان؟",
    "options": [
      "بـ SHA-256 وحده دون ملح",
      "بتشفير قابل للفك بمفتاح في الكود",
      "بخوارزمية Hash بطيئة مملّحة كـ Argon2id أو bcrypt أو PBKDF2",
      "بنص صريح في قاعدة محمية"
    ],
    "answer": 2,
    "explanation": "التخزين الصحيح Hash مخصص لكلمات المرور مع Salt فريد لكل مستخدم."
  },
  {
    "id": "csharp-20-022",
    "topic": "Security, best practices and modern C#",
    "difficulty": "medium",
    "question": "لماذا لا يكفي إخفاء زر إداري في الواجهة للأمان؟",
    "options": [
      "لأن الواجهة بطيئة",
      "لأن المهاجم يستطيع استدعاء API مباشرة؛ يلزم Authorization خادمي",
      "لأن الزر قد يظهر في الطباعة",
      "لأن CSS لا يعمل دائماً"
    ],
    "answer": 1,
    "explanation": "التفويض يجب أن يُفرض على الخادم لكل طلب، لا على العرض فقط."
  },
  {
    "id": "csharp-20-023",
    "topic": "Security, best practices and modern C#",
    "difficulty": "medium",
    "question": "كيف نمنع XSS عند عرض مدخلات مستخدم في صفحة؟",
    "options": [
      "باستخدام Html.Raw للمدخلات",
      "بحذف المسافات فقط",
      "بتخزين المدخلات مشفرة",
      "بترميز الإخراج حسب السياق، وRazor يرمّز HTML افتراضياً"
    ],
    "answer": 3,
    "explanation": "Output Encoding يمنع تفسير البيانات كوسوم أو سكربت."
  },
  {
    "id": "csharp-20-024",
    "topic": "Security, best practices and modern C#",
    "difficulty": "medium",
    "question": "ما مصدر العشوائية المناسب لرموز الأمان؟",
    "code": "byte[] token = RandomNumberGenerator.GetBytes(32);",
    "options": [
      "RandomNumberGenerator التشفيري",
      "System.Random العادي",
      "الوقت الحالي وحده",
      "Guid وحده دائماً"
    ],
    "answer": 0,
    "explanation": "رموز الأمان تحتاج عشوائية غير قابلة للتنبؤ من مولد تشفيري."
  },
  {
    "id": "csharp-20-025",
    "topic": "Security, best practices and modern C#",
    "difficulty": "hard",
    "question": "هل تغيّر Nullable Annotations سلوك وقت التشغيل؟",
    "options": [
      "نعم تمنع تعيين null فيزيائياً",
      "نعم تضيف فحصاً قبل كل وصول",
      "نعم تحوّل النوع إلى struct",
      "لا، هي Metadata وتحليل تجميع؛ المرجع يبقى قابلاً لـ null فعلياً"
    ],
    "answer": 3,
    "explanation": "الحماية وقت التجميع، ويمكن تجاوزها بكود قديم أو Reflection أو !."
  },
  {
    "id": "csharp-20-026",
    "topic": "Security, best practices and modern C#",
    "difficulty": "hard",
    "question": "ماذا يحدث لمعامل Primary Constructor يُستخدم داخل دالة؟",
    "options": [
      "يلتقطه المترجم في حقل مخفي ليبقى متاحاً طوال عمر الكائن",
      "يُنسخ عند كل استدعاء من الخارج",
      "يتحول إلى static",
      "يُحذف بعد المنشئ فلا يعمل"
    ],
    "answer": 0,
    "explanation": "الاستخدام خارج التهيئة يتطلب تخزين القيمة في حقل مولّد."
  },
  {
    "id": "csharp-20-027",
    "topic": "Security, best practices and modern C#",
    "difficulty": "hard",
    "question": "إلى أي أنواع يمكن توجيه Collection Expression؟",
    "options": [
      "المصفوفات فقط",
      "النصوص فقط",
      "أنواع مدعومة كالمصفوفات وList<T> وSpan<T> وIEnumerable<T> حسب السياق",
      "أي نوع دون منشئ مناسب"
    ],
    "answer": 2,
    "explanation": "الصيغة Target-Typed وتتكيف مع نوع الهدف المدعوم."
  },
  {
    "id": "csharp-20-028",
    "topic": "Security, best practices and modern C#",
    "difficulty": "hard",
    "question": "كيف تؤثر مسافة بادئة علامة إغلاق Raw String متعدد الأسطر؟",
    "options": [
      "تضيف مسافات لنهاية النص",
      "تغيّر ترميز النص",
      "لا أثر لها إطلاقاً",
      "تحدد مقدار البادئة المشتركة المحذوفة من كل سطر"
    ],
    "answer": 3,
    "explanation": "موضع الإغلاق يعرّف هامش النص الذي يُزال من الأسطر."
  },
  {
    "id": "csharp-20-029",
    "topic": "Security, best practices and modern C#",
    "difficulty": "hard",
    "question": "لماذا نستخدم CryptographicOperations.FixedTimeEquals لمقارنة رموز سرية؟",
    "options": [
      "لجعل المقارنة أسرع دائماً",
      "لتشفير الرموز",
      "لتقليل تسرب المعلومات عبر فروق زمن المقارنة Timing Attack",
      "لمقارنة النصوص بلا حساسية حالة"
    ],
    "answer": 2,
    "explanation": "المقارنة ثابتة الزمن تتجنب التوقف المبكر عند أول اختلاف."
  },
  {
    "id": "csharp-20-030",
    "topic": "Security, best practices and modern C#",
    "difficulty": "hard",
    "question": "هل تحمي Parameters من حقن اسم جدول يأتي من المستخدم؟",
    "options": [
      "نعم تحمي كل أجزاء SQL",
      "لا؛ المعاملات للقيم لا للمعرّفات، ويلزم Allowlist لأسماء الجداول والأعمدة",
      "نعم إذا كان الاسم قصيراً",
      "لا حاجة لأي فحص"
    ],
    "answer": 1,
    "explanation": "معرّفات SQL لا تُمرر كمعاملات، لذا تُختار من قائمة ثابتة معروفة."
  },
  {
    "id": "csharp-20-031",
    "topic": "Security, best practices and modern C#",
    "difficulty": "hard",
    "question": "ما حدود Immutability سطحية لكائن يحمل List قابلة للتعديل؟",
    "options": [
      "المرجع ثابت لكن عناصر القائمة يمكن تعديلها، فالثبات غير عميق",
      "الكائن ثابت بعمق تلقائياً",
      "القائمة تصبح readonly تلقائياً",
      "لا يمكن قراءة القائمة"
    ],
    "answer": 0,
    "explanation": "الثبات العميق يتطلب أنواعاً غير قابلة للتعديل في كل المستويات."
  },
  {
    "id": "csharp-20-032",
    "topic": "Security, best practices and modern C#",
    "difficulty": "hard",
    "question": "ما دور SetsRequiredMembers على منشئ؟",
    "options": [
      "يجعل كل الخصائص اختيارية",
      "يحذف required من النوع",
      "يمنع استخدام Object Initializer نهائياً",
      "يعلن أن المنشئ عيّن كل الأعضاء required فلا يلزم تعيينها خارجياً"
    ],
    "answer": 3,
    "explanation": "السمة تنقل مسؤولية تعيين الأعضاء المطلوبة إلى المنشئ المعلّم."
  },
  {
    "id": "csharp-20-033",
    "topic": "Security, best practices and modern C#",
    "difficulty": "hard",
    "question": "لماذا يجب تنقيح الأسرار من السجلات ورسائل الاستثناء؟",
    "options": [
      "لأن السجلات تُنسخ وتُشارك وقد تسرّب مفاتيح وبيانات حساسة",
      "لأن السجلات بطيئة فقط",
      "لأن الاستثناءات لا تُقرأ",
      "لتقليل حجم الملف فقط"
    ],
    "answer": 0,
    "explanation": "Redaction يمنع تحول أدوات التشخيص إلى قناة تسريب."
  },
  {
    "id": "csharp-20-034",
    "topic": "Security, best practices and modern C#",
    "difficulty": "hard",
    "question": "لماذا يُتجنب BinaryFormatter لبيانات غير موثوقة؟",
    "options": [
      "لأنه بطيء فقط",
      "لأنه لا يدعم الأعداد",
      "لأنه يحذف البيانات",
      "لأنه قد يبني أنواعاً خطرة أثناء Deserialization ويفتح هجمات تنفيذ كود"
    ],
    "answer": 3,
    "explanation": "إلغاء التسلسل غير الآمن ثغرة كلاسيكية؛ تُستخدم صيغ بيانات مقيدة مع تحقق."
  },
  {
    "id": "csharp-20-035",
    "topic": "Security, best practices and modern C#",
    "difficulty": "hard",
    "question": "كيف يختلف Primary Constructor في record عن class؟",
    "options": [
      "لا فرق إطلاقاً",
      "في class يولّد خصائص وفي record لا",
      "في record يولّد خصائص init عامة، وفي class لا يولّد خصائص",
      "كلاهما يولّد حقولاً static"
    ],
    "answer": 2,
    "explanation": "record مصمم للبيانات فيحوّل معاملاته لخصائص، بينما class يتركها معاملات ملتقطة."
  }
];
