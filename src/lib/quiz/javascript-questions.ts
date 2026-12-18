// بنك أسئلة JavaScript — بيانات فقط، منفصلة عن واجهة الاختبار.
// كل سؤال بهدف تعليمي فريد، والإجابة الصحيحة فهرسها في answer قبل أي خلط في الواجهة.

export type JavaScriptDifficulty = "easy" | "medium" | "hard";

export type JavaScriptQuestion = {
  id: string;
  topic: string;
  difficulty: JavaScriptDifficulty;
  question: string;
  code?: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
};

export const javascriptQuestions: JavaScriptQuestion[] = [
  {
    "id": "js-01-001",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ما الوصف الأدق للغة JavaScript؟",
    "options": [
      "لغة ترميز لوصف بنية الصفحات فقط",
      "لغة برمجة عالية المستوى ذات أنواع ديناميكية (dynamically typed)",
      "لغة تنسيق لتصميم المظهر فقط",
      "لغة استعلام لقواعد البيانات فقط"
    ],
    "answer": 1,
    "explanation": "JavaScript لغة برمجة كاملة، ونوع القيمة يرتبط بالقيمة نفسها لا بإعلان المتغير."
  },
  {
    "id": "js-01-002",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ما علاقة ECMAScript بلغة JavaScript؟",
    "options": [
      "ECMAScript مكتبة واجهات داخل JavaScript",
      "ECMAScript اسم آخر لمتصفح الويب",
      "ECMAScript إطار عمل (framework) للواجهات",
      "ECMAScript هي المواصفة القياسية التي تُبنى عليها JavaScript"
    ],
    "answer": 3,
    "explanation": "المواصفة تحدد اللغة، والمحركات تطبّقها مع إضافات البيئة مثل DOM أو Node.js APIs."
  },
  {
    "id": "js-01-003",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "أين يمكن تشغيل JavaScript؟",
    "options": [
      "في المتصفح وفي بيئات مثل Node.js خارج المتصفح",
      "في المتصفح فقط",
      "داخل ملفات CSS فقط",
      "داخل قواعد البيانات فقط"
    ],
    "answer": 0,
    "explanation": "المحرك ينفّذ اللغة، والبيئة المضيفة توفّر واجهاتها الخاصة."
  },
  {
    "id": "js-01-004",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "هل JavaScript حسّاسة لحالة الأحرف (case-sensitive)؟",
    "code": "let name = 1;\nlet Name = 2;",
    "options": [
      "نعم، name وName متغيران مختلفان",
      "لا، هما المتغير نفسه",
      "نعم في النصوص فقط لا في الأسماء",
      "الحساسية تخص الكلمات المحجوزة فقط"
    ],
    "answer": 0,
    "explanation": "المعرّفات (identifiers) تختلف باختلاف حالة الأحرف."
  },
  {
    "id": "js-01-005",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "كيف يُكتب تعليق من سطر واحد؟",
    "options": [
      "// هذا تعليق",
      "# هذا تعليق",
      "<!-- هذا تعليق -->",
      "** هذا تعليق"
    ],
    "answer": 0,
    "explanation": "الرمز // يجعل بقية السطر تعليقاً لا يُنفَّذ."
  },
  {
    "id": "js-01-006",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "كيف يُكتب تعليق متعدد الأسطر؟",
    "options": [
      "//* تعليق *//",
      "<!-- تعليق --!>",
      "## تعليق ##",
      "/* تعليق */"
    ],
    "answer": 3,
    "explanation": "يبدأ التعليق الكتلي بـ /* وينتهي بـ */."
  },
  {
    "id": "js-01-007",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ما وظيفة console.log()؟",
    "options": [
      "إنشاء عنصر جديد في الصفحة",
      "طباعة قيم في وحدة التحكم (console) لأغراض الفحص والتصحيح",
      "حفظ البيانات في قاعدة بيانات",
      "إيقاف تنفيذ البرنامج نهائياً"
    ],
    "answer": 1,
    "explanation": "هي أداة إخراج للتصحيح توفّرها البيئة المضيفة."
  },
  {
    "id": "js-01-008",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ما العلامة الشائعة لإنهاء الجملة (statement)؟",
    "options": [
      "النقطة .",
      "الفاصلة ,",
      "الفاصلة المنقوطة ;",
      "النقطتان :"
    ],
    "answer": 2,
    "explanation": "الفاصلة المنقوطة تنهي الجملة وتفصلها عما بعدها."
  },
  {
    "id": "js-01-009",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ما المقصود بـ Automatic Semicolon Insertion (ASI)؟",
    "options": [
      "حذف كل الفواصل المنقوطة من الكود",
      "إضافة فاصلة منقوطة بعد كل كلمة",
      "إدخال المحرك فاصلة منقوطة تلقائياً في مواضع محددة عند غيابها",
      "تحويل الأسطر إلى تعليقات"
    ],
    "answer": 2,
    "explanation": "قواعد ASI تسمح بحذف ; أحياناً، لكنها قد تسبب مفاجآت."
  },
  {
    "id": "js-01-010",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "بأي رمز يمكن أن يبدأ المعرّف (identifier)؟",
    "options": [
      "بحرف أو _ أو $",
      "برقم",
      "بشرطة -",
      "بنقطة ."
    ],
    "answer": 0,
    "explanation": "لا يجوز أن يبدأ المعرّف برقم حتى لا يلتبس بالأعداد."
  },
  {
    "id": "js-01-011",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "أي اسم متغير غير صالح؟",
    "options": [
      "value2",
      "2value",
      "_value",
      "$value"
    ],
    "answer": 1,
    "explanation": "المعرّف لا يبدأ برقم، لكن الرقم مسموح بعد الحرف الأول."
  },
  {
    "id": "js-01-012",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "أي رمز مسموح داخل اسم المتغير؟",
    "options": [
      "الشرطة العادية -",
      "الشرطة السفلية _ وعلامة الدولار $",
      "المسافة",
      "علامة @"
    ],
    "answer": 1,
    "explanation": "الشرطة العادية تُقرأ عامل طرح، والمسافة تفصل الرموز."
  },
  {
    "id": "js-01-013",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "أي كلمة لا تصلح اسماً لمتغير لأنها محجوزة؟",
    "options": [
      "total",
      "result",
      "userName",
      "class"
    ],
    "answer": 3,
    "explanation": "class كلمة محجوزة (reserved word) في اللغة."
  },
  {
    "id": "js-01-014",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "كيف يُفعَّل الوضع الصارم (strict mode) في ملف أو دالة؟",
    "code": "\"use strict\";",
    "options": [
      "باستدعاء strict()",
      "بكتابة #strict في أول سطر",
      "بوضع التوجيه \"use strict\"; في بداية النطاق",
      "بإضافة تعليق يحتوي كلمة strict"
    ],
    "answer": 2,
    "explanation": "التوجيه (directive) يجب أن يكون في بداية الملف أو الدالة."
  },
  {
    "id": "js-01-015",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ما فائدة strict mode أساساً؟",
    "options": [
      "تحويل بعض الأخطاء الصامتة إلى أخطاء ظاهرة ومنع ممارسات خطرة",
      "تسريع الإنترنت",
      "إلغاء الحاجة إلى المتغيرات",
      "تحويل JavaScript إلى لغة ذات أنواع ثابتة"
    ],
    "answer": 0,
    "explanation": "الوضع الصارم يكشف أخطاء مثل الإسناد لمتغير غير معرّف."
  },
  {
    "id": "js-01-016",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "أي صيغة تمثّل نصاً (string)؟",
    "options": [
      "مرحبا دون علامات",
      "`مرحبا` فقط دون غيرها",
      "(مرحبا)",
      "'مرحبا' أو \"مرحبا\""
    ],
    "answer": 3,
    "explanation": "النصوص تُحاط بعلامات اقتباس مفردة أو مزدوجة أو backticks."
  },
  {
    "id": "js-01-017",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ما علامة القالب النصي (template literal)؟",
    "options": [
      "علامة الاقتباس المفردة فقط",
      "القوسان ()",
      "العلامة الخلفية ` (backtick)",
      "المعقوفان []"
    ],
    "answer": 2,
    "explanation": "القوالب النصية تستخدم backticks وتدعم التضمين ${}."
  },
  {
    "id": "js-01-018",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "كم قيمة ممكنة لنوع Boolean؟",
    "options": [
      "ثلاث قيم",
      "قيمة واحدة",
      "قيم لا نهائية",
      "قيمتان: true وfalse"
    ],
    "answer": 3,
    "explanation": "Boolean يمثّل الصواب والخطأ فقط."
  },
  {
    "id": "js-01-019",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ماذا يشمل نوع Number؟",
    "options": [
      "الأعداد الصحيحة والعشرية معاً",
      "الأعداد الصحيحة فقط",
      "الأعداد العشرية فقط",
      "الأعداد المكتوبة كنصوص"
    ],
    "answer": 0,
    "explanation": "لا يوجد نوع منفصل للعدد الصحيح والعشري في Number."
  },
  {
    "id": "js-01-020",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ماذا تمثّل القيمة null؟",
    "options": [
      "غياباً مقصوداً لقيمة",
      "متغيراً لم يُعلن أصلاً",
      "خطأ في الصياغة",
      "نصاً فارغاً"
    ],
    "answer": 0,
    "explanation": "null قيمة يضعها المبرمج للدلالة على لا قيمة عمداً."
  },
  {
    "id": "js-01-021",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "متى تكون قيمة المتغير undefined؟",
    "options": [
      "عند إسناد صفر إليه",
      "عند إسناد نص فارغ إليه",
      "عند إعلانه دون إسناد قيمة إليه",
      "عند حذفه من الذاكرة"
    ],
    "answer": 2,
    "explanation": "الإعلان دون تهيئة يعطي undefined تلقائياً."
  },
  {
    "id": "js-01-022",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ماذا يفعل العامل typeof؟",
    "options": [
      "يحوّل القيمة إلى نوع آخر",
      "يقارن قيمتين",
      "يحذف متغيراً",
      "يعيد اسم نوع القيمة كنص"
    ],
    "answer": 3,
    "explanation": "typeof عامل أحادي يعيد نصاً مثل \"number\" أو \"string\"."
  },
  {
    "id": "js-01-023",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ما دور القوسين {} في تجميع الجمل؟",
    "options": [
      "تكوين مصفوفة",
      "تكوين نص",
      "تكوين كتلة (block) تجمع جملاً تُنفَّذ معاً",
      "إنهاء البرنامج"
    ],
    "answer": 2,
    "explanation": "الكتلة تحدد أيضاً نطاق let وconst."
  },
  {
    "id": "js-01-024",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "أي صيغة تعلن دالة بالطريقة التقليدية؟",
    "options": [
      "def greet() {}",
      "func greet() {}",
      "function greet() {}",
      "greet function() {}"
    ],
    "answer": 2,
    "explanation": "إعلان الدالة يبدأ بكلمة function ثم الاسم والقوسان."
  },
  {
    "id": "js-01-025",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ماذا تفعل جملة return داخل الدالة؟",
    "options": [
      "تنهي تنفيذ الدالة وتعيد قيمة للمستدعي",
      "تطبع قيمة في console",
      "تعيد تشغيل الدالة",
      "تنقل التنفيذ لبداية الملف"
    ],
    "answer": 0,
    "explanation": "بعد return لا تُنفَّذ بقية جمل الدالة."
  },
  {
    "id": "js-01-026",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "متى تُنفَّذ كتلة if؟",
    "options": [
      "دائماً مرة واحدة",
      "عندما يكون الشرط قيمة truthy",
      "عندما يكون الشرط false فقط",
      "عند انتهاء البرنامج"
    ],
    "answer": 1,
    "explanation": "if تختبر الشرط وتنفّذ الكتلة عند تحققه."
  },
  {
    "id": "js-01-027",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "متى تُنفَّذ كتلة else؟",
    "options": [
      "قبل اختبار الشرط دائماً",
      "عندما لا يتحقق شرط if السابق",
      "عند تحقق الشرط",
      "مرة واحدة مهما كان الشرط"
    ],
    "answer": 1,
    "explanation": "else هي الفرع البديل عند فشل الشرط."
  },
  {
    "id": "js-01-028",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ما أجزاء حلقة for التقليدية بالترتيب؟",
    "options": [
      "الشرط؛ التهيئة؛ التحديث",
      "التحديث؛ الشرط؛ التهيئة",
      "التهيئة فقط",
      "التهيئة؛ الشرط؛ التحديث"
    ],
    "answer": 3,
    "explanation": "for (init; condition; update) ويفصل بينها فواصل منقوطة."
  },
  {
    "id": "js-01-029",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "متى تتوقف حلقة while؟",
    "options": [
      "بعد دورة واحدة دائماً",
      "عندما يصبح شرطها falsy",
      "عند أول جملة داخلها",
      "لا تتوقف أبداً"
    ],
    "answer": 1,
    "explanation": "يُختبر الشرط قبل كل دورة، والتوقف عند فشله."
  },
  {
    "id": "js-01-030",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ماذا تفعل break داخل حلقة؟",
    "options": [
      "تتخطى الدورة الحالية فقط",
      "تعيد الحلقة من البداية",
      "توقف البرنامج كله",
      "تنهي الحلقة فوراً وتنقل التنفيذ لما بعدها"
    ],
    "answer": 3,
    "explanation": "break تخرج من أقرب حلقة أو switch محيطة."
  },
  {
    "id": "js-01-031",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "ماذا تفعل continue داخل حلقة؟",
    "options": [
      "تنهي الحلقة نهائياً",
      "تتخطى بقية الدورة الحالية وتنتقل للدورة التالية",
      "توقف البرنامج",
      "تعيد تعريف المتغيرات"
    ],
    "answer": 1,
    "explanation": "continue تتجاوز بقية جسم الدورة دون إنهاء الحلقة."
  },
  {
    "id": "js-01-032",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "كيف تُنشأ مصفوفة (array) حرفياً؟",
    "options": [
      "بالقوسين المعقوفين {1, 2, 3}",
      "بالقوسين العاديين (1, 2, 3)",
      "بعلامتي اقتباس \"1,2,3\"",
      "بالقوسين المربعين مثل [1, 2, 3]"
    ],
    "answer": 3,
    "explanation": "المصفوفة الحرفية تستخدم [] وعناصر مفصولة بفواصل."
  },
  {
    "id": "js-01-033",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "كيف يُنشأ كائن (object) حرفياً؟",
    "options": [
      "بالقوسين المعقوفين مع أزواج مفتاح: قيمة",
      "بالقوسين المربعين فقط",
      "بعلامة #",
      "بكلمة object وحدها"
    ],
    "answer": 0,
    "explanation": "مثال: { name: \"Sara\", age: 20 }."
  },
  {
    "id": "js-01-034",
    "topic": "Fundamentals and syntax",
    "difficulty": "easy",
    "question": "كيف نصل إلى خاصية name في كائن user؟",
    "options": [
      "user.name أو user[\"name\"]",
      "user->name",
      "user::name",
      "user(name)"
    ],
    "answer": 0,
    "explanation": "الوصول يكون بالنقطة أو بالقوسين المربعين مع اسم الخاصية."
  },
  {
    "id": "js-01-035",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الدالة؟",
    "code": "function f() {\n  return\n  5;\n}\nconsole.log(f());",
    "options": [
      "5",
      "خطأ SyntaxError",
      "undefined لأن ASI تضع ; بعد return",
      "null"
    ],
    "answer": 2,
    "explanation": "return من الجمل المقيدة (restricted productions)؛ السطر الجديد بعدها ينهيها فتُعاد undefined."
  },
  {
    "id": "js-01-036",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "أي مما يلي تعبير (expression) لا جملة كاملة؟",
    "options": [
      "let x = 5;",
      "if (x) {}",
      "2 + 3",
      "return x;"
    ],
    "answer": 2,
    "explanation": "التعبير ينتج قيمة، أما الإعلان والشرط وreturn فجمل."
  },
  {
    "id": "js-01-037",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "هل يصح تداخل التعليقات الكتلية؟",
    "code": "/* خارجي /* داخلي */ ما زال تعليقاً؟ */",
    "options": [
      "نعم، التداخل مدعوم دائماً",
      "لا، ينتهي التعليق عند أول */ فيصبح الباقي كوداً",
      "نعم بشرط اختلاف الأسطر",
      "لا، التعليقات الكتلية ممنوعة أصلاً"
    ],
    "answer": 1,
    "explanation": "المحرك لا يعدّ مستويات التداخل؛ أول */ تُغلق التعليق."
  },
  {
    "id": "js-01-038",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "هل يصح اسم متغير بالعربية؟",
    "code": "let الاسم = \"سارة\";\nconsole.log(الاسم);",
    "options": [
      "لا، الأسماء بالإنجليزية فقط",
      "نعم داخل النصوص فقط",
      "نعم، المعرّفات تقبل أحرف Unicode كثيرة",
      "نعم بشرط البدء بـ $"
    ],
    "answer": 2,
    "explanation": "مواصفة Unicode تسمح بأحرف لغات كثيرة في المعرّفات، وإن كانت الإنجليزية هي العرف."
  },
  {
    "id": "js-01-039",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "ماذا يحدث في strict mode (الإسناد لاسم غير معرّف)؟",
    "code": "\"use strict\";\ntotal = 10;",
    "options": [
      "يُنشأ متغير عام بصمت",
      "تُتجاهل الجملة",
      "يُرمى ReferenceError لأن total غير معرّف",
      "يتحول total إلى نص"
    ],
    "answer": 2,
    "explanation": "الوضع الصارم يمنع إنشاء متغيرات عامة ضمنية."
  },
  {
    "id": "js-01-040",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "ما سلوك سكربت يحمل defer؟",
    "code": "<script defer src=\"a.js\"></script>",
    "options": [
      "يُنفَّذ فوراً قبل تحليل الصفحة",
      "يُحمَّل بالتوازي ويُنفَّذ بعد تحليل HTML وبترتيب ظهوره",
      "يُلغى تنفيذه",
      "يُنفَّذ عند النقر فقط"
    ],
    "answer": 1,
    "explanation": "defer يحافظ على ترتيب التنفيذ بين السكربتات المؤجلة."
  },
  {
    "id": "js-01-041",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "ما الفرق العملي لخاصية async في وسم script؟",
    "options": [
      "يؤجل التنفيذ لبعد تحليل الصفحة دائماً",
      "يُنفَّذ السكربت فور اكتمال تحميله، وقد لا يحافظ على ترتيب الظهور",
      "يجعل السكربت لا يُحمَّل",
      "يحوّل السكربت إلى وحدة module"
    ],
    "answer": 1,
    "explanation": "async مناسب للسكربتات المستقلة التي لا تعتمد على ترتيب."
  },
  {
    "id": "js-01-042",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "ما ناتج الطباعة؟",
    "code": "console.log(\"a\", 1, true);",
    "options": [
      "تُطبع a فقط",
      "يحدث خطأ لأن الوسيط واحد فقط",
      "تُطبع كمصفوفة حتماً",
      "تُطبع القيم الثلاث مفصولة بمسافات"
    ],
    "answer": 3,
    "explanation": "console.log تقبل وسائط متعددة."
  },
  {
    "id": "js-01-043",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "لماذا قد يخطئ هذا الكود دون فاصلة منقوطة قبل القوس؟",
    "code": "let x = f\n(function(){})();",
    "options": [
      "لأن الدوال لا تُستدعى فوراً",
      "لأن القوس قد يُقرأ استدعاءً لنتيجة f بدل جملة جديدة",
      "لأن let لا تقبل الدوال",
      "لأن القوسين ممنوعان بعد سطر جديد"
    ],
    "answer": 1,
    "explanation": "ASI لا تتدخل ما دام التحليل ممكناً كاستدعاء، فتتغير الدلالة."
  },
  {
    "id": "js-01-044",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "في الاستدعاء greet(\"Sara\") ما الفرق بين parameter وargument؟",
    "options": [
      "هما الشيء نفسه دائماً",
      "parameter قيمة وargument اسم",
      "parameter هو الاسم في تعريف الدالة، وargument هي القيمة الممررة فعلياً",
      "argument يُستخدم في التعريف فقط"
    ],
    "answer": 2,
    "explanation": "المعامل متغير محلي يستقبل قيمة الوسيط عند الاستدعاء."
  },
  {
    "id": "js-01-045",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "ما ناتج الكود (استدعاء دالة بقيمة افتراضية)؟",
    "code": "function f(a = 3) { return a; }\nconsole.log(f(), f(7));",
    "options": [
      "undefined ثم 7",
      "3 ثم 3",
      "3 ثم 7",
      "خطأ لأن الوسيط إلزامي"
    ],
    "answer": 2,
    "explanation": "القيمة الافتراضية تُستخدم عند غياب الوسيط أو كونه undefined."
  },
  {
    "id": "js-01-046",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "أي صيغة دالة سهمية (arrow function) صحيحة؟",
    "options": [
      "const add = (a, b) -> a + b;",
      "const add => (a, b) a + b;",
      "arrow add(a, b) { return a + b; }",
      "const add = (a, b) => a + b;"
    ],
    "answer": 3,
    "explanation": "السهم => يفصل المعاملات عن الجسم، والتعبير الواحد يُعاد ضمنياً."
  },
  {
    "id": "js-01-047",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "ما ناتج الكود (تضمين تعبير في template literal)؟",
    "code": "let n = 4;\nconsole.log(`القيمة ${n * 2}`);",
    "options": [
      "القيمة 8",
      "القيمة ${n * 2}",
      "القيمة n * 2",
      "خطأ في الصياغة"
    ],
    "answer": 0,
    "explanation": "داخل ${} يُقيَّم التعبير وتُدرج نتيجته في النص."
  },
  {
    "id": "js-01-048",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "أي نص يمكن أن يمتد على أسطر متعددة مباشرة دون رموز هروب؟",
    "options": [
      "النص بين علامتين مفردتين",
      "النص بين علامتين مزدوجتين",
      "القالب النصي بين backticks",
      "لا يوجد أي نص متعدد الأسطر"
    ],
    "answer": 2,
    "explanation": "template literal يحتفظ بفواصل الأسطر كما هي."
  },
  {
    "id": "js-01-049",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "ماذا يمثّل الرمز \\n داخل نص؟",
    "options": [
      "سطراً جديداً",
      "حرف n مسبوقاً بشرطة",
      "مسافة",
      "علامة اقتباس"
    ],
    "answer": 0,
    "explanation": "\\n تسلسل هروب (escape sequence) لنهاية السطر."
  },
  {
    "id": "js-01-050",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "ما ناتج الكود (switch دون break)؟",
    "code": "let x = 2;\nswitch (x) {\n  case 2: console.log(\"A\");\n  case 3: console.log(\"B\"); break;\n  default: console.log(\"C\");\n}",
    "options": [
      "تُطبع A فقط",
      "تُطبع B فقط",
      "تُطبع C",
      "تُطبع A ثم B بسبب fallthrough"
    ],
    "answer": 3,
    "explanation": "غياب break بعد case 2 يجعل التنفيذ يكمل للحالة التالية."
  },
  {
    "id": "js-01-051",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "كم مرة تُنفَّذ كتلة do...while إذا كان الشرط false من البداية؟",
    "code": "do { console.log(\"مرة\"); } while (false);",
    "options": [
      "مرة واحدة",
      "صفر مرة",
      "مرتين",
      "بلا نهاية"
    ],
    "answer": 0,
    "explanation": "الشرط يُختبر بعد تنفيذ الجسم، فيُنفَّذ مرة على الأقل."
  },
  {
    "id": "js-01-052",
    "topic": "Fundamentals and syntax",
    "difficulty": "medium",
    "question": "ما ناتج الكود (break مع label)؟",
    "code": "outer: for (let i = 0; i < 3; i++) {\n  for (let j = 0; j < 3; j++) {\n    if (j === 1) break outer;\n    console.log(i, j);\n  }\n}",
    "options": [
      "تُطبع 0 0 و1 0 و2 0",
      "تُطبع 0 0 فقط",
      "تُطبع كل الأزواج",
      "لا يُطبع شيء"
    ],
    "answer": 1,
    "explanation": "break مع وسم (label) يخرج من الحلقة الخارجية كلها."
  },
  {
    "id": "js-01-053",
    "topic": "Fundamentals and syntax",
    "difficulty": "hard",
    "question": "ماذا يحدث عند كتابة throw ثم سطر جديد ثم القيمة؟",
    "code": "throw\nnew Error(\"x\");",
    "options": [
      "خطأ SyntaxError لأن لا سطر جديد بعد throw",
      "يُرمى الخطأ طبيعياً",
      "تُرمى القيمة undefined",
      "تُتجاهل throw"
    ],
    "answer": 0,
    "explanation": "throw من الجمل المقيدة؛ يُمنع فاصل السطر بينها وبين تعبيرها."
  },
  {
    "id": "js-01-054",
    "topic": "Fundamentals and syntax",
    "difficulty": "hard",
    "question": "ما ناتج الكود (الزيادة بعد سطر جديد)؟",
    "code": "let x = 1, y = 10;\nx\n++y;\nconsole.log(x, y);",
    "options": [
      "2 و10",
      "2 و11",
      "خطأ SyntaxError",
      "1 و11 لأن ++ لا تلحق x عبر سطر جديد"
    ],
    "answer": 3,
    "explanation": "عامل الزيادة اللاحق postfix لا يقبل فاصل سطر قبله، فتُقرأ ++y بادئة."
  },
  {
    "id": "js-01-055",
    "topic": "Fundamentals and syntax",
    "difficulty": "hard",
    "question": "ماذا يحدث في strict mode مع العدد 0755؟",
    "code": "\"use strict\";\nlet n = 0755;",
    "options": [
      "يُقرأ 755 عشرياً",
      "خطأ SyntaxError لأن الصيغة الثمانية القديمة ممنوعة",
      "يُقرأ 493 دون خطأ",
      "يتحول إلى نص"
    ],
    "answer": 1,
    "explanation": "في الوضع الصارم تُمنع الأعداد الثمانية بصفر بادئ، وتُستخدم 0o755."
  },
  {
    "id": "js-01-056",
    "topic": "Fundamentals and syntax",
    "difficulty": "hard",
    "question": "ماذا يحدث في strict mode (تكرار اسم المعامل)؟",
    "code": "\"use strict\";\nfunction f(a, a) { return a; }",
    "options": [
      "يعمل ويعيد الوسيط الثاني",
      "خطأ SyntaxError لتكرار اسم المعامل",
      "يعمل ويعيد الوسيط الأول",
      "يُتجاهل المعامل الثاني بصمت"
    ],
    "answer": 1,
    "explanation": "تكرار أسماء المعاملات ممنوع في strict mode وفي الدوال السهمية دائماً."
  },
  {
    "id": "js-01-057",
    "topic": "Fundamentals and syntax",
    "difficulty": "hard",
    "question": "أي جملة ممنوعة في strict mode؟",
    "options": [
      "جملة if",
      "جملة for",
      "جملة with",
      "جملة switch"
    ],
    "answer": 2,
    "explanation": "with تجعل النطاق غامضاً فحظرها الوضع الصارم."
  },
  {
    "id": "js-01-058",
    "topic": "Fundamentals and syntax",
    "difficulty": "hard",
    "question": "أي إعلان ممنوع في strict mode؟",
    "options": [
      "let value = 5;",
      "let _eval = 5;",
      "let evaluation = 5;",
      "let eval = 5;"
    ],
    "answer": 3,
    "explanation": "لا يجوز ربط الاسمين eval وarguments في الوضع الصارم."
  },
  {
    "id": "js-01-059",
    "topic": "Fundamentals and syntax",
    "difficulty": "hard",
    "question": "لماذا لا يعمل التوجيه هنا؟",
    "code": "let x = 1;\n\"use strict\";\ny = 2;",
    "options": [
      "لأن let تمنع strict mode",
      "لأن الفاصلة المنقوطة ناقصة",
      "لأنه يعمل فعلاً ويُرمى خطأ",
      "لأن \"use strict\" ليست في بداية النطاق فهي مجرد تعبير نصي"
    ],
    "answer": 3,
    "explanation": "التوجيهات يجب أن تتصدر الملف أو الدالة ضمن directive prologue."
  },
  {
    "id": "js-01-060",
    "topic": "Fundamentals and syntax",
    "difficulty": "hard",
    "question": "هل هذا الإعلان صالح؟",
    "code": "let \\u0061bc = 5;\nconsole.log(abc);",
    "options": [
      "نعم، \\u0061 تسلسل هروب Unicode يمثّل الحرف a في المعرّف",
      "لا، الشرطة المائلة ممنوعة مطلقاً في الأسماء",
      "نعم لكن المتغير اسمه مختلف عن abc",
      "لا، يصلح داخل النصوص فقط"
    ],
    "answer": 0,
    "explanation": "المعرّفات تقبل تسلسلات هروب Unicode وتطابق الحرف نفسه."
  },
  {
    "id": "js-02-001",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ما الكلمة الحديثة لإعلان متغير قابل لإعادة الإسناد ومحصور بالكتلة؟",
    "options": [
      "var",
      "const",
      "let",
      "static"
    ],
    "answer": 2,
    "explanation": "let تعلن ربطاً (binding) بنطاق كتلة block scope."
  },
  {
    "id": "js-02-002",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ما شرط إعلان const؟",
    "options": [
      "لا يجوز تهيئته أبداً",
      "يُهيَّأ لاحقاً في أي وقت",
      "يُهيَّأ داخل حلقة فقط",
      "يجب تهيئته بقيمة عند الإعلان"
    ],
    "answer": 3,
    "explanation": "const x; خطأ SyntaxError لأن التهيئة إلزامية."
  },
  {
    "id": "js-02-003",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ما نطاق var؟",
    "options": [
      "نطاق الكتلة دائماً",
      "نطاق الدالة (function scope) أو النطاق العام",
      "نطاق السطر الواحد",
      "نطاق الملف فقط"
    ],
    "answer": 1,
    "explanation": "var تتجاهل الكتل العادية وتحترم حدود الدالة."
  },
  {
    "id": "js-02-004",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ما نطاق let؟",
    "options": [
      "نطاق الدالة كلها",
      "نطاق الكتلة التي أُعلنت فيها",
      "النطاق العام دائماً",
      "نطاق الحلقة فقط"
    ],
    "answer": 1,
    "explanation": "let محصورة داخل أقرب كتلة {} محيطة."
  },
  {
    "id": "js-02-005",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ما نطاق const؟",
    "options": [
      "نطاق الدالة مثل var",
      "النطاق العام دائماً",
      "لا نطاق لها",
      "نطاق الكتلة مثل let"
    ],
    "answer": 3,
    "explanation": "const وlet تشتركان في block scope."
  },
  {
    "id": "js-02-006",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ماذا يحدث عند إعادة إسناد const؟",
    "code": "const x = 1;\nx = 2;",
    "options": [
      "يُرمى TypeError",
      "يتغير x إلى 2",
      "يُتجاهل الإسناد بصمت دائماً",
      "يُحذف x"
    ],
    "answer": 0,
    "explanation": "ربط const ثابت، وإعادة إسناده خطأ وقت التنفيذ."
  },
  {
    "id": "js-02-007",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "هل يجوز تعديل خاصية كائن معرّف بـ const؟",
    "code": "const user = { age: 20 };\nuser.age = 21;",
    "options": [
      "لا، الكائن مجمّد تلقائياً",
      "نعم، لأن الثابت هو الربط لا محتوى الكائن",
      "نعم بشرط حذف الخاصية أولاً",
      "لا إلا في strict mode"
    ],
    "answer": 1,
    "explanation": "const تمنع إعادة إسناد المتغير، لا تعديل الكائن المشار إليه."
  },
  {
    "id": "js-02-008",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "هل يجوز إعادة إعلان var بالاسم نفسه في النطاق نفسه؟",
    "code": "var x = 1;\nvar x = 2;",
    "options": [
      "لا، SyntaxError",
      "نعم، ويُحتفظ بآخر إسناد",
      "نعم بشرط اختلاف النوع",
      "لا إلا داخل كتلة"
    ],
    "answer": 1,
    "explanation": "إعادة إعلان var مسموحة تاريخياً في النطاق نفسه."
  },
  {
    "id": "js-02-009",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "هل يجوز إعادة إعلان let بالاسم نفسه في الكتلة نفسها؟",
    "code": "let x = 1;\nlet x = 2;",
    "options": [
      "نعم، ويُحتفظ بالأول",
      "لا، يُرمى SyntaxError",
      "نعم، ويُحتفظ بالأخير",
      "نعم في strict mode فقط"
    ],
    "answer": 1,
    "explanation": "لا يجوز تكرار ربط let أو const في النطاق نفسه."
  },
  {
    "id": "js-02-010",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ماذا يعني hoisting بالنسبة إلى var؟",
    "options": [
      "يُرفع إعلانها لأعلى النطاق دون قيمة التهيئة",
      "تُنقل قيمة التهيئة أيضاً لأعلى",
      "تُنفَّذ كل الجمل قبل الإعلان",
      "تُلغى الحاجة للإعلان"
    ],
    "answer": 0,
    "explanation": "لذلك قراءة var قبل سطر تهيئتها تعطي undefined لا خطأ."
  },
  {
    "id": "js-02-011",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "كيف تُرفع إعلانات الدوال (function declarations)؟",
    "options": [
      "يُرفع اسمها فقط بقيمة undefined",
      "لا تُرفع أبداً",
      "تُرفع كاملة مع جسمها فيمكن استدعاؤها قبل سطرها",
      "تُرفع في strict mode فقط"
    ],
    "answer": 2,
    "explanation": "إعلان الدالة يُهيَّأ بالكامل عند دخول النطاق."
  },
  {
    "id": "js-02-012",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ما المنطقة الميتة المؤقتة TDZ؟",
    "options": [
      "منطقة في الذاكرة تُحذف فيها المتغيرات",
      "الفترة من بداية النطاق حتى تنفيذ إعلان let أو const، وقراءته فيها خطأ",
      "فترة بعد انتهاء الدالة",
      "اسم آخر للنطاق العام"
    ],
    "answer": 1,
    "explanation": "الربط موجود لكنه غير مهيأ، وأي وصول إليه يرمي ReferenceError."
  },
  {
    "id": "js-02-013",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ما النطاق العام (global scope)؟",
    "options": [
      "نطاق داخل دالة واحدة",
      "نطاق كتلة if",
      "نطاق المتصفح فقط",
      "النطاق الأعلى الذي تُرى متغيراته في كل مكان ما لم تُحجب"
    ],
    "answer": 3,
    "explanation": "المتغيرات العامة متاحة لكل النطاقات الداخلية."
  },
  {
    "id": "js-02-014",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ما النطاق المحلي (local scope)؟",
    "options": [
      "متغيرات متاحة في كل الملفات",
      "متغيرات بلا قيمة",
      "متغيرات متاحة داخل الدالة أو الكتلة التي أُعلنت فيها فقط",
      "متغيرات محفوظة في قاعدة بيانات"
    ],
    "answer": 2,
    "explanation": "المحلية تحدّ من تلوث النطاق العام وتعارض الأسماء."
  },
  {
    "id": "js-02-015",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ما الذي ينشئ block scope لمتغيرات let؟",
    "options": [
      "كل سطر جديد",
      "كل استدعاء دالة فقط",
      "الكتلة المحصورة بين {}",
      "كل ملف"
    ],
    "answer": 2,
    "explanation": "كتل if وfor والأقواس المستقلة تنشئ نطاقاً لـ let وconst."
  },
  {
    "id": "js-02-016",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ما المقصود بـ shadowing؟",
    "options": [
      "حذف المتغير الخارجي",
      "إعلان متغير داخلي بالاسم نفسه يحجب الخارجي داخل نطاقه",
      "نسخ قيمة المتغير الخارجي",
      "رفع المتغير لأعلى الملف"
    ],
    "answer": 1,
    "explanation": "داخل النطاق الداخلي يشير الاسم إلى الربط الأقرب."
  },
  {
    "id": "js-02-017",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ماذا يحدث عند قراءة متغير غير معرّف إطلاقاً؟",
    "code": "console.log(missing);",
    "options": [
      "يُرمى ReferenceError",
      "تُطبع undefined",
      "تُطبع null",
      "يُنشأ المتغير تلقائياً"
    ],
    "answer": 0,
    "explanation": "القراءة من اسم لا ربط له خطأ مرجعي."
  },
  {
    "id": "js-02-018",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "easy",
    "question": "ماذا يحدث خارج strict mode عند الإسناد لاسم غير معرّف؟",
    "code": "total = 10;",
    "options": [
      "يُرمى ReferenceError دائماً",
      "يُعلن let تلقائياً",
      "يُنشأ خاصية على الكائن العام ضمنياً",
      "تُتجاهل الجملة"
    ],
    "answer": 2,
    "explanation": "هذا سلوك خطر يمنعه strict mode."
  },
  {
    "id": "js-02-019",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (قراءة var قبل تهيئتها)؟",
    "code": "console.log(x);\nvar x = 5;",
    "options": [
      "5",
      "ReferenceError",
      "null",
      "undefined"
    ],
    "answer": 3,
    "explanation": "إعلان var مرفوع وقيمته الابتدائية undefined حتى الإسناد."
  },
  {
    "id": "js-02-020",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (قراءة let قبل إعلانها)؟",
    "code": "console.log(x);\nlet x = 5;",
    "options": [
      "undefined",
      "ReferenceError بسبب TDZ",
      "5",
      "null"
    ],
    "answer": 1,
    "explanation": "let في المنطقة الميتة قبل تنفيذ إعلانها."
  },
  {
    "id": "js-02-021",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (قراءة const قبل إعلانها)؟",
    "code": "console.log(x);\nconst x = 5;",
    "options": [
      "undefined",
      "5",
      "ReferenceError بسبب TDZ",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "const مثل let: ربط غير مهيأ قبل سطر الإعلان."
  },
  {
    "id": "js-02-022",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (استدعاء تعبير دالة مسند إلى var)؟",
    "code": "f();\nvar f = function() { console.log(\"hi\"); };",
    "options": [
      "تُطبع hi",
      "ReferenceError لأن f غير معروفة",
      "TypeError لأن f قيمتها undefined وقت الاستدعاء",
      "لا يحدث شيء"
    ],
    "answer": 2,
    "explanation": "يُرفع إعلان var فقط، وتعبير الدالة لم يُسند بعد."
  },
  {
    "id": "js-02-023",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (استدعاء إعلان دالة مبكراً)؟",
    "code": "greet();\nfunction greet() { console.log(\"hi\"); }",
    "options": [
      "تُطبع hi",
      "TypeError",
      "ReferenceError",
      "undefined"
    ],
    "answer": 0,
    "explanation": "إعلان الدالة مرفوع ومهيأ بالكامل."
  },
  {
    "id": "js-02-024",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (var داخل كتلة if)؟",
    "code": "function f() {\n  if (true) { var x = 7; }\n  return x;\n}\nconsole.log(f());",
    "options": [
      "ReferenceError",
      "7 لأن var بنطاق الدالة",
      "undefined",
      "null"
    ],
    "answer": 1,
    "explanation": "الكتلة لا تحصر var، فتبقى مرئية في الدالة كلها."
  },
  {
    "id": "js-02-025",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (let داخل كتلة if)؟",
    "code": "if (true) { let x = 7; }\nconsole.log(x);",
    "options": [
      "7",
      "undefined",
      "ReferenceError لأن x محصورة بالكتلة",
      "null"
    ],
    "answer": 2,
    "explanation": "let لا تتسرب خارج كتلتها."
  },
  {
    "id": "js-02-026",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (var في رأس for)؟",
    "code": "for (var i = 0; i < 3; i++) {}\nconsole.log(i);",
    "options": [
      "3",
      "ReferenceError",
      "2",
      "undefined"
    ],
    "answer": 0,
    "explanation": "var i بنطاق أوسع من الحلقة، وقيمتها بعد الخروج 3."
  },
  {
    "id": "js-02-027",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (let في رأس for)؟",
    "code": "for (let i = 0; i < 3; i++) {}\nconsole.log(i);",
    "options": [
      "3",
      "2",
      "undefined",
      "ReferenceError"
    ],
    "answer": 3,
    "explanation": "let i محصورة بنطاق الحلقة."
  },
  {
    "id": "js-02-028",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (closures مع var في حلقة)؟",
    "code": "const fns = [];\nfor (var i = 0; i < 3; i++) fns.push(() => i);\nconsole.log(fns.map(f => f()));",
    "options": [
      "[3, 3, 3] لأن الدوال تشارك ربط i نفسه",
      "‏[0, 1, 2]",
      "[2, 2, 2]",
      "خطأ ReferenceError"
    ],
    "answer": 0,
    "explanation": "var واحدة مشتركة، وقيمتها النهائية 3 عند الاستدعاء."
  },
  {
    "id": "js-02-029",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (closures مع let في حلقة)؟",
    "code": "const fns = [];\nfor (let i = 0; i < 3; i++) fns.push(() => i);\nconsole.log(fns.map(f => f()));",
    "options": [
      "‏[3, 3, 3]",
      "[0, 0, 0]",
      "[0, 1, 2] لأن لكل دورة ربط i مستقلاً",
      "خطأ TypeError"
    ],
    "answer": 2,
    "explanation": "let في رأس الحلقة تنشئ ربطاً جديداً لكل دورة."
  },
  {
    "id": "js-02-030",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (حجب المعامل لمتغير خارجي)؟",
    "code": "let x = \"outer\";\nfunction f(x) { return x; }\nconsole.log(f(\"inner\"), x);",
    "options": [
      "outer ثم outer",
      "inner ثم inner",
      "inner ثم outer",
      "خطأ لتكرار الاسم"
    ],
    "answer": 2,
    "explanation": "المعامل يحجب الخارجي داخل الدالة فقط."
  },
  {
    "id": "js-02-031",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (closure على متغيرين)؟",
    "code": "let x = 1;\nfunction outer() {\n  let y = 2;\n  return function() { return x + y; };\n}\nconsole.log(outer()());",
    "options": [
      "ReferenceError لغياب y",
      "undefined",
      "12",
      "3"
    ],
    "answer": 3,
    "explanation": "الدالة الداخلية closure تلتقط نطاقها المعجمي المحيط."
  },
  {
    "id": "js-02-032",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (النطاق المعجمي عند الاستدعاء)؟",
    "code": "let x = \"global\";\nfunction read() { return x; }\nfunction caller() { let x = \"local\"; return read(); }\nconsole.log(caller());",
    "options": [
      "local لأن الاستدعاء من caller",
      "global لأن النطاق معجمي lexical",
      "undefined",
      "ReferenceError"
    ],
    "answer": 1,
    "explanation": "JavaScript تحدد النطاق بمكان التعريف لا مكان الاستدعاء."
  },
  {
    "id": "js-02-033",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (push على مصفوفة const)؟",
    "code": "const arr = [1];\narr.push(2);\nconsole.log(arr);",
    "options": [
      "[1, 2]",
      "خطأ TypeError",
      "‏[1] دون تغيير",
      "undefined"
    ],
    "answer": 0,
    "explanation": "push تعدّل محتوى المصفوفة لا ربط arr."
  },
  {
    "id": "js-02-034",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (إعادة إسناد مصفوفة const)؟",
    "code": "const arr = [1];\narr = [1, 2];",
    "options": [
      "تصبح arr هي [1, 2]",
      "تُتجاهل الجملة",
      "TypeError لإعادة إسناد const",
      "ReferenceError"
    ],
    "answer": 2,
    "explanation": "إعادة الإسناد ممنوعة حتى لو كان النوع نفسه."
  },
  {
    "id": "js-02-035",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (var بعد return)؟",
    "code": "function f() {\n  console.log(x);\n  return;\n  var x = 5;\n}\nf();",
    "options": [
      "5",
      "ReferenceError",
      "null",
      "undefined لأن الإعلان مرفوع والإسناد غير قابل للوصول"
    ],
    "answer": 3,
    "explanation": "hoisting يرفع الإعلان حتى لو كان بعد return."
  },
  {
    "id": "js-02-036",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (حجب let وTDZ)؟",
    "code": "let x = 1;\n{\n  console.log(x);\n  let x = 2;\n}",
    "options": [
      "ReferenceError لأن x الداخلية في TDZ وتحجب الخارجية",
      "1",
      "2",
      "undefined"
    ],
    "answer": 0,
    "explanation": "وجود let داخلية يجعل الاسم يشير إليها في الكتلة كلها، وقراءته قبل إعلانها خطأ."
  },
  {
    "id": "js-02-037",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (typeof مع let في TDZ)؟",
    "code": "console.log(typeof x);\nlet x = 5;",
    "options": [
      "ReferenceError رغم استخدام typeof",
      "\"undefined\"",
      "\"number\"",
      "null"
    ],
    "answer": 0,
    "explanation": "typeof لا يحمي من TDZ لربط معلن بـ let."
  },
  {
    "id": "js-02-038",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (typeof مع اسم غير معرّف)؟",
    "code": "console.log(typeof notDeclared);",
    "options": [
      "\"undefined\" دون خطأ",
      "ReferenceError",
      "\"null\"",
      "خطأ SyntaxError"
    ],
    "answer": 0,
    "explanation": "typeof مع اسم غير معرّف إطلاقاً حالة خاصة آمنة."
  },
  {
    "id": "js-02-039",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (قيمة افتراضية تعتمد على معامل لاحق)؟",
    "code": "function f(a = b, b = 2) { return a; }\nconsole.log(f());",
    "options": [
      "ReferenceError لأن b في TDZ عند تقييم قيمة a",
      "2",
      "undefined",
      "null"
    ],
    "answer": 0,
    "explanation": "المعاملات تُهيأ بالترتيب، وb لم تُهيأ بعد."
  },
  {
    "id": "js-02-040",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (قيمة افتراضية تعتمد على معامل سابق)؟",
    "code": "function f(a = 2, b = a * 3) { return b; }\nconsole.log(f());",
    "options": [
      "undefined",
      "ReferenceError",
      "2",
      "6"
    ],
    "answer": 3,
    "explanation": "القيمة الافتراضية اللاحقة تستطيع استخدام معامل سابق مهيأ."
  },
  {
    "id": "js-02-041",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود (var داخل catch)؟",
    "code": "try { throw new Error(); } catch (e) { var v = 1; let l = 2; }\nconsole.log(v);",
    "options": [
      "ReferenceError",
      "undefined",
      "2",
      "1 لأن var تتسرب لنطاق الدالة أو العام"
    ],
    "answer": 3,
    "explanation": "var داخل catch لا تحصرها الكتلة، بخلاف let وربط e."
  },
  {
    "id": "js-02-042",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "medium",
    "question": "ما ناتج الكود في strict mode؟",
    "code": "\"use strict\";\n{ function f() { return 1; } }\nconsole.log(f());",
    "options": [
      "1",
      "ReferenceError لأن f محصورة بالكتلة",
      "undefined",
      "\"function\""
    ],
    "answer": 1,
    "explanation": "في ES6 والوضع الصارم إعلان الدالة داخل كتلة بنطاق تلك الكتلة."
  },
  {
    "id": "js-02-043",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ماذا يحدث (تعارض var وlet في النطاق نفسه)؟",
    "code": "var x = 1;\nlet x = 2;",
    "options": [
      "تصبح x تساوي 2",
      "تصبح x تساوي 1",
      "SyntaxError لتعارض var وlet بالاسم نفسه في النطاق",
      "TypeError وقت التنفيذ"
    ],
    "answer": 2,
    "explanation": "لا يجوز أن يتعايش ربط var وربط let بالاسم نفسه في النطاق ذاته."
  },
  {
    "id": "js-02-044",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ماذا يحدث (var داخل كتلة فيها let)؟",
    "code": "{\n  let x = 1;\n  { var x = 2; }\n}",
    "options": [
      "SyntaxError لأن var تخترق كتلة فيها let بالاسم نفسه",
      "تصبح x تساوي 2",
      "تُطبع 1 دون خطأ",
      "ReferenceError وقت التنفيذ"
    ],
    "answer": 0,
    "explanation": "var تُرفع عبر الكتل، فتتعارض مع let المحيطة."
  },
  {
    "id": "js-02-045",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ماذا يحدث (let باسم المعامل نفسه)؟",
    "code": "function f(x) {\n  let x = 2;\n  return x;\n}\nf(1);",
    "options": [
      "يعيد 2",
      "يعيد 1",
      "TypeError",
      "SyntaxError لأن المعامل وlet بالاسم نفسه"
    ],
    "answer": 3,
    "explanation": "معاملات الدالة وربطات let في جسمها تشترك في قيود التكرار."
  },
  {
    "id": "js-02-046",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود (var بلا تهيئة مع معامل)؟",
    "code": "function f(x) {\n  var x;\n  return x;\n}\nconsole.log(f(9));",
    "options": [
      "undefined",
      "9 لأن var بلا تهيئة لا تمسح قيمة المعامل",
      "SyntaxError",
      "null"
    ],
    "answer": 1,
    "explanation": "إعلان var المكرر للمعامل لا يعيد تهيئته."
  },
  {
    "id": "js-02-047",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود خارج strict mode (ربط arguments بالمعاملات)؟",
    "code": "function f(a) {\n  arguments[0] = 99;\n  return a;\n}\nconsole.log(f(1));",
    "options": [
      "1",
      "undefined",
      "99 لأن arguments مرتبطة بالمعاملات في الوضع المتساهل",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "في sloppy mode كائن arguments يعكس المعاملات البسيطة ويؤثر فيها."
  },
  {
    "id": "js-02-048",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود (arguments في strict mode)؟",
    "code": "function f(a) {\n  \"use strict\";\n  arguments[0] = 99;\n  return a;\n}\nconsole.log(f(1));",
    "options": [
      "99",
      "1 لأن arguments منفصلة عن المعاملات في strict mode",
      "undefined",
      "SyntaxError"
    ],
    "answer": 1,
    "explanation": "الوضع الصارم يلغي الربط المتبادل بين arguments والمعاملات."
  },
  {
    "id": "js-02-049",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود خارج strict mode (eval المباشرة وإنشاء var)؟",
    "code": "function f() {\n  eval(\"var y = 5;\");\n  return y;\n}\nconsole.log(f());",
    "options": [
      "ReferenceError",
      "undefined",
      "5 لأن eval المباشرة تنشئ var في نطاق المستدعي",
      "SyntaxError"
    ],
    "answer": 2,
    "explanation": "eval المباشرة في الوضع المتساهل تعمل داخل نطاق الاستدعاء."
  },
  {
    "id": "js-02-050",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود (eval في strict mode)؟",
    "code": "function f() {\n  \"use strict\";\n  eval(\"var y = 5;\");\n  return y;\n}\nconsole.log(f());",
    "options": [
      "5",
      "ReferenceError لأن eval الصارمة لها نطاقها الخاص",
      "undefined",
      "null"
    ],
    "answer": 1,
    "explanation": "في strict mode لا تتسرب إعلانات eval إلى النطاق المحيط."
  },
  {
    "id": "js-02-051",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود (closure بعد تغيير المتغير)؟",
    "code": "let x = 1;\nconst read = () => x;\nx = 2;\nconsole.log(read());",
    "options": [
      "1",
      "undefined",
      "ReferenceError",
      "2 لأن closure تلتقط الربط لا نسخة من القيمة"
    ],
    "answer": 3,
    "explanation": "الدالة تقرأ قيمة المتغير الحالية عند الاستدعاء."
  },
  {
    "id": "js-02-052",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود (const في for...of مع closures)؟",
    "code": "const fns = [];\nfor (const v of [10, 20, 30]) fns.push(() => v);\nconsole.log(fns.map(f => f()));",
    "options": [
      "خطأ TypeError لأن const في حلقة",
      "‏[30, 30, 30]",
      "[10, 10, 10]",
      "[10, 20, 30] لأن لكل دورة ربط const جديداً"
    ],
    "answer": 3,
    "explanation": "for...of تنشئ ربطاً جديداً لكل عنصر، فلا إعادة إسناد."
  },
  {
    "id": "js-02-053",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود (const في رأس for التقليدية)؟",
    "code": "for (const i = 0; i < 3; i++) {\n  console.log(i);\n}",
    "options": [
      "تُطبع 0 ثم TypeError عند i++",
      "تُطبع 0 و1 و2",
      "SyntaxError قبل التنفيذ",
      "لا يُطبع شيء"
    ],
    "answer": 0,
    "explanation": "رأس for التقليدية يعيد إسناد i نفسه، وهو ممنوع مع const."
  },
  {
    "id": "js-02-054",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود (تعارض var مع إعلان دالة)؟",
    "code": "console.log(typeof f);\nvar f = 1;\nfunction f() {}\nconsole.log(typeof f);",
    "options": [
      "\"undefined\" ثم \"number\"",
      "\"number\" ثم \"function\"",
      "خطأ SyntaxError",
      "\"function\" ثم \"number\""
    ],
    "answer": 3,
    "explanation": "إعلان الدالة يهيئ f أولاً، ثم إسناد var يغيّرها عند تنفيذه."
  },
  {
    "id": "js-02-055",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود (تكرار إعلان الدالة)؟",
    "code": "function f() { return 1; }\nfunction f() { return 2; }\nconsole.log(f());",
    "options": [
      "2 لأن آخر إعلان دالة يغلب",
      "1",
      "خطأ SyntaxError لتكرار الدالة",
      "undefined"
    ],
    "answer": 0,
    "explanation": "تكرار إعلانات الدوال مسموح، والأخير هو الساري."
  },
  {
    "id": "js-02-056",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود في سكربت متصفح كلاسيكي؟",
    "code": "var a = 1;\nlet b = 2;\nconsole.log(globalThis.a, globalThis.b);",
    "options": [
      "1 و2",
      "undefined و2",
      "undefined وundefined",
      "1 وundefined"
    ],
    "answer": 3,
    "explanation": "var العامة تصبح خاصية على globalThis، أما let ففي سجل تصريحي لا خاصية."
  },
  {
    "id": "js-02-057",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما قيمة this في أعلى وحدة module؟",
    "options": [
      "globalThis دائماً",
      "undefined",
      "الكائن window حتماً",
      "null"
    ],
    "answer": 1,
    "explanation": "الوحدات تعمل في strict mode ضمنياً وthis العلوية فيها undefined."
  },
  {
    "id": "js-02-058",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود (اسم تعبير الدالة المسماة)؟",
    "code": "const f = function fact(n) {\n  return n <= 1 ? 1 : n * fact(n - 1);\n};\nconsole.log(f(4), typeof fact);",
    "options": [
      "24 ثم \"function\"",
      "خطأ SyntaxError",
      "undefined ثم \"undefined\"",
      "24 ثم \"undefined\" لأن fact مرئية داخل الدالة فقط وtypeof لاسم غير معرّف آمنة"
    ],
    "answer": 3,
    "explanation": "اسم تعبير الدالة المسمى ربط داخلي خاص بها للاستدعاء الذاتي، وخارجها الاسم غير معرّف فتعطي typeof القيمة \"undefined\"."
  },
  {
    "id": "js-02-059",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ماذا يحدث عند إسناد اسم تعبير الدالة داخلها في strict mode؟",
    "code": "\"use strict\";\nconst f = function g() { g = 5; };\nf();",
    "options": [
      "TypeError لأن ربط g ثابت غير قابل للإسناد",
      "تتغير g إلى 5",
      "ReferenceError لأن g غير معروفة",
      "SyntaxError"
    ],
    "answer": 0,
    "explanation": "اسم الدالة المسماة ربط ثابت (immutable binding) داخلها."
  },
  {
    "id": "js-02-060",
    "topic": "Variables, scope, hoisting and TDZ",
    "difficulty": "hard",
    "question": "ما ناتج الكود (let في كتلة فرعية غير منفذة)؟",
    "code": "let x = 1;\nfunction f() {\n  console.log(x);\n  if (false) { let x = 2; }\n}\nf();",
    "options": [
      "ReferenceError بسبب TDZ",
      "2",
      "1 لأن كتلة if نطاق مستقل لا يحجب خارجها",
      "undefined"
    ],
    "answer": 2,
    "explanation": "let داخل كتلة فرعية لا تؤثر في قراءة الاسم خارج تلك الكتلة."
  },
  {
    "id": "js-03-001",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "كم عدد الأنواع البدائية (primitive types) في JavaScript الحديثة؟",
    "options": [
      "سبعة: string وnumber وbigint وboolean وundefined وsymbol وnull",
      "خمسة",
      "ستة دون null",
      "ثمانية بإضافة array"
    ],
    "answer": 0,
    "explanation": "المصفوفات والدوال كائنات، لا أنواع بدائية مستقلة."
  },
  {
    "id": "js-03-002",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما ناتج typeof null؟",
    "options": [
      "\"null\"",
      "\"undefined\"",
      "\"primitive\"",
      "\"object\" وهو خطأ تاريخي محفوظ للتوافق"
    ],
    "answer": 3,
    "explanation": "null قيمة بدائية رغم أن typeof تعيد object تاريخياً."
  },
  {
    "id": "js-03-003",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما ناتج typeof undefined؟",
    "options": [
      "\"null\"",
      "\"undefined\"",
      "\"object\"",
      "\"void\""
    ],
    "answer": 1,
    "explanation": "undefined نوعه الخاص واسمه undefined."
  },
  {
    "id": "js-03-004",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما ناتج typeof لدالة؟",
    "code": "typeof function() {}",
    "options": [
      "\"function\"",
      "\"object\" فقط",
      "\"callable\"",
      "\"method\""
    ],
    "answer": 0,
    "explanation": "الدوال كائنات قابلة للاستدعاء، وtypeof تميّزها بـ function."
  },
  {
    "id": "js-03-005",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما ناتج typeof []؟",
    "options": [
      "\"array\"",
      "\"list\"",
      "\"object\"",
      "\"object[]\""
    ],
    "answer": 2,
    "explanation": "المصفوفة كائن، وللتمييز نستخدم Array.isArray."
  },
  {
    "id": "js-03-006",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما ناتج typeof NaN؟",
    "options": [
      "\"nan\"",
      "\"undefined\"",
      "\"object\"",
      "\"number\""
    ],
    "answer": 3,
    "explanation": "NaN قيمة عددية خاصة تعني نتيجة غير عددية."
  },
  {
    "id": "js-03-007",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما ناتج typeof Symbol()؟",
    "options": [
      "\"object\"",
      "\"string\"",
      "\"unique\"",
      "\"symbol\""
    ],
    "answer": 3,
    "explanation": "Symbol نوع بدائي لمفاتيح فريدة."
  },
  {
    "id": "js-03-008",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما ناتج typeof 10n؟",
    "options": [
      "\"bigint\"",
      "\"number\"",
      "\"integer\"",
      "\"object\""
    ],
    "answer": 0,
    "explanation": "اللاحقة n تنشئ قيمة BigInt."
  },
  {
    "id": "js-03-009",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما معنى أن النصوص immutable؟",
    "options": [
      "لا يمكن قراءة النص بعد إنشائه",
      "لا يمكن تغيير أحرف النص الأصلي؛ العمليات تنتج نصاً جديداً",
      "النص لا يُخزن في متغير",
      "النص لا يقبل المقارنة"
    ],
    "answer": 1,
    "explanation": "إعادة إسناد المتغير ممكنة، لكن قيمة النص ذاتها لا تُعدَّل."
  },
  {
    "id": "js-03-010",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "كيف تُمثَّل الأعداد في نوع Number؟",
    "options": [
      "كأعداد صحيحة 32 بت دائماً",
      "كنصوص عشرية دقيقة دائماً",
      "بصيغة IEEE 754 ذات 64 بت (double)",
      "بصيغة كسرية دقيقة"
    ],
    "answer": 2,
    "explanation": "لذلك قد تظهر أخطاء تقريب في الكسور العشرية."
  },
  {
    "id": "js-03-011",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما الغرض من BigInt؟",
    "options": [
      "تمثيل الكسور بدقة",
      "تمثيل أعداد صحيحة كبيرة جداً بدقة كاملة",
      "تسريع كل العمليات العددية",
      "تخزين النصوص الطويلة"
    ],
    "answer": 1,
    "explanation": "BigInt للأعداد الصحيحة التي تتجاوز حد الأمان في Number."
  },
  {
    "id": "js-03-012",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما خاصية كل قيمة Symbol تُنشأ بـ Symbol()؟",
    "options": [
      "تساوي كل Symbol بالوصف نفسه",
      "تتحول تلقائياً إلى نص",
      "تصلح مفتاحاً عاماً مشتركاً",
      "فريدة لا تساوي أي Symbol آخر حتى بالوصف نفسه"
    ],
    "answer": 3,
    "explanation": "Symbol(\"id\") !== Symbol(\"id\") دائماً."
  },
  {
    "id": "js-03-013",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما نتيجة NaN === NaN؟",
    "options": [
      "false",
      "true",
      "TypeError",
      "undefined"
    ],
    "answer": 0,
    "explanation": "NaN لا تساوي نفسها؛ للفحص نستخدم Number.isNaN أو Object.is."
  },
  {
    "id": "js-03-014",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ماذا تمثّل Infinity؟",
    "options": [
      "خطأ يوقف البرنامج",
      "قيمة عددية أكبر من أي عدد منتهٍ، كقسمة عدد موجب على صفر",
      "نصاً خاصاً",
      "أكبر عدد صحيح آمن"
    ],
    "answer": 1,
    "explanation": "1/0 يعطي Infinity، و-1/0 يعطي -Infinity."
  },
  {
    "id": "js-03-015",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "كيف نتحقق أن قيمة ما مصفوفة فعلاً؟",
    "options": [
      "Array.isArray(value)",
      "typeof value === \"array\"",
      "value.length > 0",
      "value instanceof Object"
    ],
    "answer": 0,
    "explanation": "Array.isArray هي الطريقة الموثوقة، وتعمل عبر سياقات مختلفة."
  },
  {
    "id": "js-03-016",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما الفرق الدلالي الشائع بين null وundefined؟",
    "options": [
      "هما متطابقان في كل شيء",
      "null للمتغيرات وundefined للكائنات فقط",
      "null غياب مقصود، وundefined غياب قيمة لم تُسند بعد",
      "undefined قيمة يضعها المبرمج دائماً"
    ],
    "answer": 2,
    "explanation": "الفرق اصطلاحي لكنه مفيد لتوضيح النية."
  },
  {
    "id": "js-03-017",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما العلاقة بين \"text\" وnew String(\"text\")؟",
    "options": [
      "الأول نص بدائي، والثاني كائن مغلف (wrapper object)",
      "كلاهما نص بدائي",
      "كلاهما كائن",
      "الثاني خطأ صياغي"
    ],
    "answer": 0,
    "explanation": "الكائنات المغلفة نادراً ما تُستخدم وتسبب مفاجآت في المقارنة."
  },
  {
    "id": "js-03-018",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "أي قيمة falsy؟",
    "options": [
      "\"0\"",
      "[]",
      "0",
      "{}"
    ],
    "answer": 2,
    "explanation": "القيم falsy هي false و0 و-0 و0n و\"\" وnull وundefined وNaN."
  },
  {
    "id": "js-03-019",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما قيمة الحقيقة للنص \"false\"؟",
    "options": [
      "falsy لأن معناه خطأ",
      "تعتمد على اللغة",
      "truthy لأنه نص غير فارغ",
      "خطأ عند التحويل"
    ],
    "answer": 2,
    "explanation": "أي نص غير فارغ truthy مهما كان محتواه."
  },
  {
    "id": "js-03-020",
    "topic": "Data types, coercion and equality",
    "difficulty": "easy",
    "question": "ما ناتج Boolean(\" \") حيث النص مسافة واحدة؟",
    "options": [
      "false لأن المسافة تُحذف",
      "true لأنه نص غير فارغ",
      "TypeError",
      "undefined"
    ],
    "answer": 1,
    "explanation": "التحويل إلى Boolean لا يقصّ المسافات؛ الفارغ تماماً فقط falsy."
  },
  {
    "id": "js-03-021",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج \"5\" + 3؟",
    "options": [
      "8",
      "\"53\" لأن + مع نص يعني الدمج",
      "\"8\"",
      "TypeError"
    ],
    "answer": 1,
    "explanation": "وجود نص يجعل + عامل دمج نصي بعد تحويل الطرف الآخر لنص."
  },
  {
    "id": "js-03-022",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج \"5\" - 3؟",
    "options": [
      "\"2\"",
      "2 لأن - عامل عددي يحوّل النص لعدد",
      "\"53\"",
      "NaN"
    ],
    "answer": 1,
    "explanation": "عوامل الطرح والضرب والقسمة عددية دائماً."
  },
  {
    "id": "js-03-023",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج \"5\" * \"2\"؟",
    "options": [
      "\"10\"",
      "10",
      "\"52\"",
      "NaN"
    ],
    "answer": 1,
    "explanation": "الطرفان يُحوَّلان إلى عددين قبل الضرب."
  },
  {
    "id": "js-03-024",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج true + 1؟",
    "options": [
      "\"true1\"",
      "true",
      "NaN",
      "2"
    ],
    "answer": 3,
    "explanation": "true تُحوَّل إلى 1 في السياق العددي."
  },
  {
    "id": "js-03-025",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج null + 1؟",
    "options": [
      "NaN",
      "1",
      "\"null1\"",
      "TypeError"
    ],
    "answer": 1,
    "explanation": "null تُحوَّل إلى 0 عددياً."
  },
  {
    "id": "js-03-026",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج undefined + 1؟",
    "options": [
      "NaN",
      "1",
      "\"undefined1\"",
      "TypeError"
    ],
    "answer": 0,
    "explanation": "undefined تُحوَّل إلى NaN عددياً، بخلاف null."
  },
  {
    "id": "js-03-027",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج [] + []؟",
    "options": [
      "مصفوفة فارغة",
      "0",
      "نص فارغ \"\"",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "كل مصفوفة تُحوَّل إلى نص فارغ، ودمجهما فارغ."
  },
  {
    "id": "js-03-028",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج [] + {}؟",
    "options": [
      "{}",
      "NaN",
      "\"[object Object]\"",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "المصفوفة تصبح \"\" والكائن يصبح \"[object Object]\" ثم يُدمجان."
  },
  {
    "id": "js-03-029",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج ({} + []) داخل تعبير؟",
    "options": [
      "\"[object Object]\"",
      "0",
      "[]",
      "TypeError"
    ],
    "answer": 0,
    "explanation": "القوسان يجعلان {} كائناً في تعبير، فيُحوَّل لنص. دون قوسين في بداية جملة تُقرأ كتلة."
  },
  {
    "id": "js-03-030",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج [1, 2] + [3]؟",
    "options": [
      "‏[1, 2, 3]",
      "6",
      "\"1,23\"",
      "\"1,2,3\""
    ],
    "answer": 2,
    "explanation": "المصفوفتان تُحوَّلان إلى \"1,2\" و\"3\" ثم تُدمجان نصياً."
  },
  {
    "id": "js-03-031",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج Number(\"\")؟",
    "options": [
      "NaN",
      "undefined",
      "TypeError",
      "0"
    ],
    "answer": 3,
    "explanation": "النص الفارغ أو المسافات فقط يُحوَّل إلى 0."
  },
  {
    "id": "js-03-032",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج Number(\" 12 \")؟",
    "options": [
      "NaN",
      "\" 12 \"",
      "0",
      "12 لأن المسافات الطرفية تُتجاهل"
    ],
    "answer": 3,
    "explanation": "التحويل العددي يقصّ المسافات المحيطة."
  },
  {
    "id": "js-03-033",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج Number(\"12px\")؟",
    "options": [
      "12",
      "0",
      "TypeError",
      "NaN لأن النص كله يجب أن يكون عدداً صالحاً"
    ],
    "answer": 3,
    "explanation": "Number صارمة: أي حرف زائد يجعل النتيجة NaN."
  },
  {
    "id": "js-03-034",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج parseInt(\"12px\", 10)؟",
    "options": [
      "NaN",
      "0",
      "\"12\"",
      "12 لأنه يقرأ الأرقام حتى أول حرف غير صالح"
    ],
    "answer": 3,
    "explanation": "parseInt تتوقف عند أول حرف لا يناسب العدد."
  },
  {
    "id": "js-03-035",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج parseFloat(\"1.5e2\")؟",
    "options": [
      "1.5",
      "NaN",
      "150",
      "15"
    ],
    "answer": 2,
    "explanation": "الصيغة الأسية e2 تعني الضرب في 100."
  },
  {
    "id": "js-03-036",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج Boolean([]) وBoolean(\"\")؟",
    "options": [
      "false ثم false",
      "true ثم false",
      "true ثم true",
      "false ثم true"
    ],
    "answer": 1,
    "explanation": "كل الكائنات truthy حتى الفارغة، والنص الفارغ falsy."
  },
  {
    "id": "js-03-037",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما نتيجة null == undefined؟",
    "options": [
      "false",
      "TypeError",
      "true",
      "undefined"
    ],
    "answer": 2,
    "explanation": "المساواة المرنة تعتبرهما متساويين استثناءً خاصاً."
  },
  {
    "id": "js-03-038",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما نتيجة null == 0؟",
    "options": [
      "true",
      "TypeError",
      "NaN",
      "false"
    ],
    "answer": 3,
    "explanation": "null لا تساوي مرناً إلا null وundefined."
  },
  {
    "id": "js-03-039",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما نتيجة \"\" == 0؟",
    "options": [
      "true لأن النص الفارغ يُحوَّل إلى 0",
      "false لاختلاف النوع",
      "TypeError",
      "undefined"
    ],
    "answer": 0,
    "explanation": "المساواة المرنة تحوّل النص إلى عدد عند مقارنته بعدد."
  },
  {
    "id": "js-03-040",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما نتيجة \"0\" == false؟",
    "options": [
      "false لأن \"0\" truthy",
      "TypeError",
      "true لأن الطرفين يُحوَّلان إلى 0",
      "undefined"
    ],
    "answer": 2,
    "explanation": "false تصبح 0 و\"0\" تصبح 0، رغم أن \"0\" truthy في سياق Boolean."
  },
  {
    "id": "js-03-041",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما نتيجة [] == false؟",
    "options": [
      "true",
      "false",
      "TypeError",
      "undefined"
    ],
    "answer": 0,
    "explanation": "false تصبح 0، والمصفوفة تصبح \"\" ثم 0."
  },
  {
    "id": "js-03-042",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما نتيجة [] == ![]؟",
    "options": [
      "false",
      "TypeError",
      "undefined",
      "true"
    ],
    "answer": 3,
    "explanation": "![] هي false لأن [] truthy، ثم [] == false صحيحة بالتحويل."
  },
  {
    "id": "js-03-043",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما الفرق بين == و===؟",
    "options": [
      "=== للكائنات فقط",
      "=== تقارن دون تحويل نوع، و== قد تحوّل الأنواع قبل المقارنة",
      "== أسرع دائماً فتُفضَّل",
      "لا فرق عملياً"
    ],
    "answer": 1,
    "explanation": "المساواة الصارمة === هي الاختيار الآمن عادة."
  },
  {
    "id": "js-03-044",
    "topic": "Data types, coercion and equality",
    "difficulty": "medium",
    "question": "ما ناتج Object.is(NaN, NaN)؟",
    "options": [
      "false",
      "TypeError",
      "undefined",
      "true"
    ],
    "answer": 3,
    "explanation": "Object.is تعالج NaN كمساوية لنفسها بخلاف ===."
  },
  {
    "id": "js-03-045",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ماذا يحدث عند دمج Symbol مع نص بـ +؟",
    "code": "\"id: \" + Symbol(\"id\")",
    "options": [
      "يُرمى TypeError؛ والتحويل الصريح String(sym) مسموح",
      "يُدمج وصف الرمز تلقائياً",
      "تُطبع كلمة Symbol فقط",
      "يتحول إلى undefined"
    ],
    "answer": 0,
    "explanation": "التحويل الضمني للرمز إلى نص ممنوع لتجنب الأخطاء."
  },
  {
    "id": "js-03-046",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ماذا يحدث عند جمع BigInt مع Number؟",
    "code": "10n + 5",
    "options": [
      "يُرمى TypeError لاختلاف النوعين",
      "الناتج 15n",
      "الناتج 15",
      "الناتج NaN"
    ],
    "answer": 0,
    "explanation": "يجب التحويل الصريح أولاً، مثل 10n + BigInt(5)."
  },
  {
    "id": "js-03-047",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ما نتيجتا 10n == 10 و10n === 10؟",
    "options": [
      "false ثم false",
      "true ثم true",
      "TypeError في الأولى",
      "true ثم false"
    ],
    "answer": 3,
    "explanation": "المساواة المرنة تقارن القيمة العددية، والصارمة تشترط النوع نفسه."
  },
  {
    "id": "js-03-048",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "لماذا 0.1 + 0.2 !== 0.3؟",
    "options": [
      "لأن + مع الكسور نصي",
      "لأن 0.3 قيمة غير صالحة",
      "لأن المحرك يقرّب لعدد صحيح",
      "لأن الكسور العشرية لا تُمثَّل بدقة في النظام الثنائي ذي 64 بت"
    ],
    "answer": 3,
    "explanation": "الناتج 0.30000000000000004 بسبب تمثيل IEEE 754."
  },
  {
    "id": "js-03-049",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ماذا يحدث بعد تجاوز Number.MAX_SAFE_INTEGER؟",
    "options": [
      "يُرمى خطأ تلقائياً",
      "تتحول القيمة إلى BigInt تلقائياً",
      "تصبح القيمة Infinity فوراً",
      "قد تفقد الأعداد الصحيحة دقتها فلا تتميز قيم متجاورة"
    ],
    "answer": 3,
    "explanation": "بعد 2^53 - 1 لا تُضمَن دقة كل عدد صحيح."
  },
  {
    "id": "js-03-050",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ما ناتج الكود (كائنات مغلفة ومقارنتها)؟",
    "code": "console.log(new String(\"a\") == \"a\", new String(\"a\") === \"a\", Boolean(new Boolean(false)));",
    "options": [
      "true ثم true ثم false",
      "true ثم false ثم true",
      "false ثم false ثم false",
      "true ثم false ثم false"
    ],
    "answer": 1,
    "explanation": "الكائن المغلف يساوي مرناً قيمته البدائية، وكل كائن truthy حتى مغلف false."
  },
  {
    "id": "js-03-051",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "بأي ترتيب تُستدعى طريقتا التحويل عند جمع كائن عادي بـ +؟",
    "options": [
      "toString أولاً دائماً",
      "تُستدعيان معاً دائماً",
      "valueOf أولاً ثم toString إن لم تعطِ قيمة بدائية",
      "لا تُستدعى أي منهما"
    ],
    "answer": 2,
    "explanation": "التلميح الافتراضي default يعامل الكائنات العادية كتلميح عددي: valueOf قبل toString."
  },
  {
    "id": "js-03-052",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "كيف يختلف سلوك Date مع + عنه مع -؟",
    "options": [
      "لا فرق إطلاقاً",
      "مع + يُفضَّل النص (تلميح string)، ومع - يُحوَّل لعدد (طابع زمني)",
      "مع + يصبح NaN دائماً",
      "مع - يصبح نصاً"
    ],
    "answer": 1,
    "explanation": "Date يعرّف Symbol.toPrimitive بحيث يعامل التلميح الافتراضي كنص."
  },
  {
    "id": "js-03-053",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ما دور Symbol.toPrimitive في كائن؟",
    "options": [
      "تحويل الكائن إلى Symbol",
      "منع تحويل الكائن نهائياً",
      "تخصيص تحويل الكائن لقيمة بدائية بحسب التلميح number أو string أو default",
      "مقارنة الكائنات ببعضها"
    ],
    "answer": 2,
    "explanation": "إن وُجدت، تتقدم على valueOf وtoString في التحويل."
  },
  {
    "id": "js-03-054",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ما نتيجة [null] == \"\"؟",
    "options": [
      "false لأن null لا تساوي نصاً",
      "true لأن [null] تتحول إلى نص فارغ",
      "TypeError",
      "undefined"
    ],
    "answer": 1,
    "explanation": "عنصرا null وundefined في المصفوفة يصبحان فارغين عند التحويل لنص."
  },
  {
    "id": "js-03-055",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ما نتائج null > 0 وnull == 0 وnull >= 0؟",
    "options": [
      "false ثم true ثم true",
      "false ثم false ثم true",
      "true ثم false ثم true",
      "كلها false"
    ],
    "answer": 1,
    "explanation": "المقارنات العلائقية تحوّل null إلى 0، أما == فلا تحوّلها لعدد."
  },
  {
    "id": "js-03-056",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ما نتيجة undefined >= 0 وundefined <= 0؟",
    "options": [
      "false في الحالتين",
      "true في الحالتين",
      "false ثم true",
      "TypeError"
    ],
    "answer": 0,
    "explanation": "undefined تصبح NaN، وكل مقارنة مع NaN نتيجتها false."
  },
  {
    "id": "js-03-057",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ما نتيجتا \"10\" < \"9\" و\"10\" < 9؟",
    "options": [
      "false ثم true",
      "true ثم true",
      "true ثم false",
      "false ثم false"
    ],
    "answer": 2,
    "explanation": "نصان يُقارنان معجمياً حرفاً بحرف، أما نص مع عدد فيُحوَّل لعدد."
  },
  {
    "id": "js-03-058",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ما نتيجتا 1 < 2 < 3 و3 > 2 > 1؟",
    "options": [
      "true ثم false",
      "true ثم true",
      "false ثم false",
      "false ثم true"
    ],
    "answer": 0,
    "explanation": "التقييم من اليسار: true < 3 تعني 1 < 3، وtrue > 1 تعني 1 > 1 وهي false."
  },
  {
    "id": "js-03-059",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "كيف نميّز -0 من 0؟",
    "options": [
      "بالمقارنة === فهي false",
      "بـ typeof فهي مختلفة",
      "Object.is(-0, 0) تعطي false، و1 / -0 تعطي -Infinity",
      "لا يمكن تمييزهما أبداً"
    ],
    "answer": 2,
    "explanation": "رغم أن -0 === 0 صحيحة، الإشارة محفوظة وتظهر في القسمة."
  },
  {
    "id": "js-03-060",
    "topic": "Data types, coercion and equality",
    "difficulty": "hard",
    "question": "ما ناتج الكود خارج strict mode (إسناد خاصية لنص بدائي)؟",
    "code": "let s = \"hi\";\ns.x = 1;\nconsole.log(s.x);",
    "options": [
      "undefined لأن الإسناد وقع على كائن مغلف مؤقت ثم اختفى",
      "1",
      "TypeError دائماً",
      "\"hi\""
    ],
    "answer": 0,
    "explanation": "الوصول لخاصية بدائي ينشئ مغلفاً مؤقتاً لا يحتفظ بالتعديل."
  },
  {
    "id": "js-04-001",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما ناتج 7 + 2؟",
    "options": [
      "9",
      "72",
      "\"9\"",
      "NaN"
    ],
    "answer": 0,
    "explanation": "بين عددين، + عامل جمع عددي."
  },
  {
    "id": "js-04-002",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما ناتج 10 % 3؟",
    "options": [
      "3",
      "1 وهو باقي القسمة",
      "0",
      "3.33"
    ],
    "answer": 1,
    "explanation": "عامل الباقي % يعيد ما يتبقى بعد القسمة الصحيحة."
  },
  {
    "id": "js-04-003",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما ناتج 2 ** 3؟",
    "options": [
      "6",
      "5",
      "8",
      "9"
    ],
    "answer": 2,
    "explanation": "عامل الأس ** يرفع العدد لقوة."
  },
  {
    "id": "js-04-004",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما ناتج 7 / 2؟",
    "options": [
      "3",
      "3.5",
      "4",
      "\"3.5\""
    ],
    "answer": 1,
    "explanation": "القسمة في JavaScript عشرية لا صحيحة."
  },
  {
    "id": "js-04-005",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما ناتج الكود (الزيادة البادئة)؟",
    "code": "let x = 5;\nconsole.log(++x, x);",
    "options": [
      "6 ثم 6",
      "5 ثم 6",
      "6 ثم 5",
      "5 ثم 5"
    ],
    "answer": 0,
    "explanation": "الزيادة البادئة prefix تزيد أولاً ثم تعيد القيمة الجديدة."
  },
  {
    "id": "js-04-006",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما ناتج الكود (الزيادة اللاحقة)؟",
    "code": "let x = 5;\nconsole.log(x++, x);",
    "options": [
      "6 ثم 6",
      "5 ثم 5",
      "6 ثم 5",
      "5 ثم 6"
    ],
    "answer": 3,
    "explanation": "الزيادة اللاحقة postfix تعيد القيمة القديمة ثم تزيد."
  },
  {
    "id": "js-04-007",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ماذا تعني x += 3؟",
    "options": [
      "x = 3",
      "x = x + 3",
      "x + 3 دون إسناد",
      "مقارنة x بـ 3"
    ],
    "answer": 1,
    "explanation": "الإسناد المركب يجمع ثم يُسند الناتج."
  },
  {
    "id": "js-04-008",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ماذا تعني x *= 4؟",
    "options": [
      "x = 4",
      "x أس 4",
      "مقارنة x بـ 4",
      "x = x * 4"
    ],
    "answer": 3,
    "explanation": "*= تضرب القيمة الحالية ثم تُسند."
  },
  {
    "id": "js-04-009",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ماذا يختبر العامل ===؟",
    "options": [
      "تساوي القيمة مع تحويل النوع",
      "تساوي القيمة والنوع دون تحويل",
      "تساوي المرجع فقط دائماً",
      "الاحتواء داخل مصفوفة"
    ],
    "answer": 1,
    "explanation": "المساواة الصارمة لا تجري coercion."
  },
  {
    "id": "js-04-010",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ماذا يعني العامل !==؟",
    "options": [
      "غير متساوٍ مرناً",
      "غير متساوٍ بالقيمة أو النوع (نفي ===)",
      "أصغر أو أكبر حتماً",
      "نفي القيمة منطقياً"
    ],
    "answer": 1,
    "explanation": "!== هي نفي المساواة الصارمة."
  },
  {
    "id": "js-04-011",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما نتيجة 5 > 3؟",
    "options": [
      "5",
      "3",
      "undefined",
      "true"
    ],
    "answer": 3,
    "explanation": "عوامل المقارنة العلائقية تعيد Boolean."
  },
  {
    "id": "js-04-012",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "متى تكون a <= b صحيحة؟",
    "options": [
      "عندما a أصغر قطعاً فقط",
      "عندما a أكبر",
      "عندما يختلف النوعان",
      "عندما a أصغر من b أو تساويه"
    ],
    "answer": 3,
    "explanation": "<= تعني أصغر من أو يساوي."
  },
  {
    "id": "js-04-013",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "متى تكون a && b صحيحة كشرط؟",
    "options": [
      "عندما يكون الطرفان truthy",
      "عندما يكون أحدهما truthy",
      "عندما يكون الطرفان falsy",
      "دائماً"
    ],
    "answer": 0,
    "explanation": "AND المنطقي يتطلب تحقق الطرفين."
  },
  {
    "id": "js-04-014",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "متى تكون a || b صحيحة كشرط؟",
    "options": [
      "عندما يكون أحد الطرفين على الأقل truthy",
      "عندما يكون الطرفان truthy حتماً",
      "عندما يكون الطرفان falsy",
      "أبداً"
    ],
    "answer": 0,
    "explanation": "OR المنطقي يكفي فيه طرف واحد."
  },
  {
    "id": "js-04-015",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما ناتج !true؟",
    "options": [
      "false",
      "true",
      "undefined",
      "0"
    ],
    "answer": 0,
    "explanation": "عامل النفي ! يعكس القيمة المنطقية."
  },
  {
    "id": "js-04-016",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما صيغة العامل الثلاثي ternary؟",
    "options": [
      "condition : valueIfTrue ? valueIfFalse",
      "if condition valueIfTrue else valueIfFalse",
      "condition ? valueIfTrue : valueIfFalse",
      "condition ? valueIfTrue ; valueIfFalse"
    ],
    "answer": 2,
    "explanation": "الثلاثي تعبير يختار قيمة بحسب الشرط."
  },
  {
    "id": "js-04-017",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ماذا يعيد typeof 42؟",
    "options": [
      "42",
      "\"integer\"",
      "true",
      "\"number\""
    ],
    "answer": 3,
    "explanation": "typeof تعيد اسم النوع نصاً."
  },
  {
    "id": "js-04-018",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ماذا يختبر instanceof؟",
    "options": [
      "وجود نموذج المنشئ في سلسلة prototype للكائن",
      "نوع القيمة البدائية بدقة",
      "وجود خاصية في الكائن",
      "تساوي كائنين"
    ],
    "answer": 0,
    "explanation": "مثال: arr instanceof Array يعيد true."
  },
  {
    "id": "js-04-019",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ماذا يختبر العامل in؟",
    "code": "\"name\" in user",
    "options": [
      "قيمة الخاصية name",
      "نوع الكائن user",
      "عدد خصائص الكائن",
      "وجود الخاصية name في الكائن أو سلسلة نماذجه"
    ],
    "answer": 3,
    "explanation": "in يفحص الوجود، بما فيه الخصائص الموروثة."
  },
  {
    "id": "js-04-020",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ماذا يفعل delete user.age؟",
    "options": [
      "يحذف المتغير user",
      "يحذف خاصية age من الكائن",
      "يصفّر قيمة age فقط",
      "يحذف كل الخصائص"
    ],
    "answer": 1,
    "explanation": "delete يعمل على خصائص الكائنات."
  },
  {
    "id": "js-04-021",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "متى يستخدم العامل ?? القيمة اليمنى؟",
    "options": [
      "عندما تكون اليسرى null أو undefined فقط",
      "عندما تكون اليسرى falsy أياً كانت",
      "عندما تكون اليسرى صفراً فقط",
      "دائماً"
    ],
    "answer": 0,
    "explanation": "?? هو nullish coalescing ولا يتأثر بـ 0 أو \"\"."
  },
  {
    "id": "js-04-022",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ماذا يفعل العامل ?. عند غياب الكائن؟",
    "code": "user?.name",
    "options": [
      "يرمي TypeError دائماً",
      "يعيد undefined دون رمي خطأ",
      "يعيد null دائماً",
      "ينشئ كائناً جديداً"
    ],
    "answer": 1,
    "explanation": "optional chaining يوقف السلسلة بأمان عند null أو undefined."
  },
  {
    "id": "js-04-023",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما قيمة تعبير الإسناد نفسه؟",
    "code": "let x;\nconsole.log(x = 5);",
    "options": [
      "undefined",
      "5",
      "true",
      "خطأ SyntaxError"
    ],
    "answer": 1,
    "explanation": "الإسناد تعبير يعيد القيمة المُسندة."
  },
  {
    "id": "js-04-024",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ماذا يفعل العامل الأحادي + قبل نص عددي؟",
    "code": "console.log(+\"42\");",
    "options": [
      "يدمجه مع صفر نصياً",
      "يعيد النص كما هو",
      "يحوّله إلى العدد 42",
      "يرمي TypeError"
    ],
    "answer": 2,
    "explanation": "unary plus اختصار للتحويل العددي مثل Number()."
  },
  {
    "id": "js-04-025",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما ناتج -\"3\"؟",
    "options": [
      "\"-3\"",
      "NaN",
      "-3",
      "3"
    ],
    "answer": 2,
    "explanation": "النفي الأحادي يحوّل لعدد ثم يعكس الإشارة."
  },
  {
    "id": "js-04-026",
    "topic": "Operators",
    "difficulty": "easy",
    "question": "ما ناتج 6 & 3 بالعامل الثنائي AND؟",
    "options": [
      "9",
      "18",
      "1",
      "2 لأن 110 & 011 = 010"
    ],
    "answer": 3,
    "explanation": "العمليات البتية تعمل على تمثيل 32 بت."
  },
  {
    "id": "js-04-027",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما ناتج 2 + 3 * 4؟",
    "options": [
      "20",
      "14 لأن الضرب أعلى أولوية من الجمع",
      "24",
      "9"
    ],
    "answer": 1,
    "explanation": "الأولوية precedence تجعل * تُنفَّذ قبل +."
  },
  {
    "id": "js-04-028",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما ناتج 2 ** 3 ** 2؟",
    "options": [
      "64 لأن الترابط من اليسار",
      "36",
      "512 لأن الأس ترابطه من اليمين: 2 ** (3 ** 2)",
      "256"
    ],
    "answer": 2,
    "explanation": "عامل ** right-associative بخلاف معظم العوامل الحسابية."
  },
  {
    "id": "js-04-029",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ماذا يحدث عند كتابة -2 ** 2؟",
    "options": [
      "الناتج -4",
      "الناتج 4",
      "الناتج NaN",
      "SyntaxError؛ يجب كتابة -(2 ** 2) أو (-2) ** 2"
    ],
    "answer": 3,
    "explanation": "المواصفة تمنع غموض العامل الأحادي قبل ** دون أقواس."
  },
  {
    "id": "js-04-030",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما ناتج \"a\" && \"b\"؟",
    "options": [
      "\"b\" لأن && تعيد قيمة أحد الطرفين لا Boolean حتماً",
      "true",
      "\"a\"",
      "false"
    ],
    "answer": 0,
    "explanation": "&& تعيد أول قيمة falsy أو القيمة الأخيرة."
  },
  {
    "id": "js-04-031",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما ناتج \"\" || \"default\"؟",
    "options": [
      "\"\"",
      "\"default\"",
      "true",
      "false"
    ],
    "answer": 1,
    "explanation": "|| تعيد أول قيمة truthy أو القيمة الأخيرة."
  },
  {
    "id": "js-04-032",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما نتيجتا 0 ?? 5 و0 || 5؟",
    "options": [
      "5 ثم 5",
      "0 ثم 0",
      "5 ثم 0",
      "0 ثم 5"
    ],
    "answer": 3,
    "explanation": "?? لا تتجاوز الصفر لأنه ليس nullish، أما || فتتجاوز كل falsy."
  },
  {
    "id": "js-04-033",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ماذا يحدث عند خلط ?? مع && دون أقواس؟",
    "code": "a ?? b && c",
    "options": [
      "يُنفَّذ من اليسار طبيعياً",
      "يُنفَّذ من اليمين طبيعياً",
      "يتحول ?? إلى ||",
      "SyntaxError يجب استخدام الأقواس لتوضيح القصد"
    ],
    "answer": 3,
    "explanation": "المواصفة تمنع الخلط المباشر تجنباً للغموض."
  },
  {
    "id": "js-04-034",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما ناتج الكود (قصر && عن التقييم)؟",
    "code": "let calls = 0;\nfunction inc() { calls++; return true; }\nconsole.log(false && inc(), calls);",
    "options": [
      "false ثم 0 لأن الطرف الأيمن لا يُقيَّم",
      "false ثم 1",
      "true ثم 1",
      "خطأ SyntaxError"
    ],
    "answer": 0,
    "explanation": "short-circuit evaluation يوقف التقييم عند حسم النتيجة."
  },
  {
    "id": "js-04-035",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما ناتج الكود (وسائط الاستدعاء مع ?.)؟",
    "code": "let obj = null;\nlet calls = 0;\nobj?.method(calls++);\nconsole.log(calls);",
    "options": [
      "1",
      "TypeError",
      "0 لأن الوسائط لا تُقيَّم عند قصر السلسلة",
      "undefined"
    ],
    "answer": 2,
    "explanation": "عندما يكون obj nullish لا يُقيَّم الاستدعاء ولا وسائطه."
  },
  {
    "id": "js-04-036",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما ناتج (1, 2, 3)؟",
    "options": [
      "1",
      "‏[1, 2, 3]",
      "3 لأن عامل الفاصلة يعيد آخر قيمة",
      "6"
    ],
    "answer": 2,
    "explanation": "comma operator يقيّم الكل ويعيد الأخير."
  },
  {
    "id": "js-04-037",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما أثر delete على عنصر مصفوفة؟",
    "code": "let a = [1, 2, 3];\ndelete a[1];\nconsole.log(a.length, 1 in a);",
    "options": [
      "3 ثم false؛ تبقى فجوة hole",
      "2 ثم false",
      "3 ثم true",
      "2 ثم true"
    ],
    "answer": 0,
    "explanation": "delete لا يزيح العناصر؛ لإزالتها فعلياً نستخدم splice."
  },
  {
    "id": "js-04-038",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما الفرق بين in وObject.hasOwn؟",
    "options": [
      "in تشمل الخصائص الموروثة، وhasOwn تقتصر على الخاصة بالكائن",
      "hasOwn تشمل الموروثة",
      "لا فرق",
      "in للكائنات وhasOwn للمصفوفات فقط"
    ],
    "answer": 0,
    "explanation": "للتحقق من خاصية ذاتية نستخدم Object.hasOwn(obj, key)."
  },
  {
    "id": "js-04-039",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما نتيجتا \"x\" instanceof String وnew String(\"x\") instanceof String؟",
    "options": [
      "true ثم true",
      "false ثم true",
      "false ثم false",
      "true ثم false"
    ],
    "answer": 1,
    "explanation": "instanceof يعمل على الكائنات، والنص البدائي ليس كائناً."
  },
  {
    "id": "js-04-040",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما ناتج -8 >> 2 و-8 >>> 2؟",
    "options": [
      "-2 ثم -2",
      "2 ثم 2",
      "-2 ثم عدد موجب ضخم لأن >>> إزاحة غير موقعة",
      "-32 ثم -32"
    ],
    "answer": 2,
    "explanation": ">> يحافظ على الإشارة، و>>> يعامل العدد كـ Uint32."
  },
  {
    "id": "js-04-041",
    "topic": "Operators",
    "difficulty": "medium",
    "question": "ما ناتج الكود (delete على عنصر مصفوفة)؟",
    "code": "let a, b;\na = b = 7;\nconsole.log(a, b);",
    "options": [
      "undefined ثم 7",
      "7 ثم 7 لأن الإسناد ترابطه من اليمين",
      "7 ثم undefined",
      "خطأ SyntaxError"
    ],
    "answer": 1,
    "explanation": "b = 7 تعيد 7 فتُسند إلى a."
  },
  {
    "id": "js-04-042",
    "topic": "Operators",
    "difficulty": "hard",
    "question": "ما ناتج الكود (instanceof مع نص بدائي وكائن مغلف)؟",
    "code": "let x = 0;\nx ||= 5;\nlet y = 0;\ny ??= 5;\nconsole.log(x, y);",
    "options": [
      "5 ثم 5",
      "0 ثم 5",
      "5 ثم 0",
      "0 ثم 0"
    ],
    "answer": 2,
    "explanation": "||= تُسند عند falsy فيشمل الصفر، و??= عند nullish فقط."
  },
  {
    "id": "js-04-043",
    "topic": "Operators",
    "difficulty": "hard",
    "question": "متى يُسند العامل &&= القيمة اليمنى؟",
    "code": "a &&= b",
    "options": [
      "عندما تكون a falsy",
      "دائماً",
      "عندما تكون a truthy فقط، ودون تقييم b في غير ذلك",
      "عندما تكون a null فقط"
    ],
    "answer": 2,
    "explanation": "الإسناد المنطقي يجمع short-circuit مع الإسناد."
  },
  {
    "id": "js-04-044",
    "topic": "Operators",
    "difficulty": "hard",
    "question": "ما ناتج الكود (الإسناد المتسلسل)؟",
    "code": "let x = 2;\nx **= 3;\nconsole.log(x);",
    "options": [
      "8",
      "6",
      "5",
      "9"
    ],
    "answer": 0,
    "explanation": "**= ترفع القيمة الحالية للأس ثم تُسند."
  },
  {
    "id": "js-04-045",
    "topic": "Operators",
    "difficulty": "hard",
    "question": "ماذا يحدث في strict mode (حذف متغير بـ delete)؟",
    "code": "\"use strict\";\nlet x = 1;\ndelete x;",
    "options": [
      "يعيد false ويبقى x",
      "يحذف x فعلاً",
      "يعيد true",
      "SyntaxError لأن حذف اسم متغير ممنوع في الوضع الصارم"
    ],
    "answer": 3,
    "explanation": "delete مصمم للخصائص، وحذف الربطات ممنوع صارماً."
  },
  {
    "id": "js-04-046",
    "topic": "Operators",
    "difficulty": "hard",
    "question": "ماذا يحدث عند حساب 2n ** -1n؟",
    "options": [
      "الناتج 0n",
      "الناتج 0.5",
      "يُرمى TypeError",
      "يُرمى RangeError لأن أس BigInt لا يكون سالباً"
    ],
    "answer": 3,
    "explanation": "BigInt لا يمثل كسوراً، فالأس السالب مرفوض."
  },
  {
    "id": "js-04-047",
    "topic": "Operators",
    "difficulty": "hard",
    "question": "ما ناتج -1 >>> 0؟",
    "options": [
      "4294967295 وهو أكبر Uint32",
      "-1",
      "1",
      "0"
    ],
    "answer": 0,
    "explanation": "الإزاحة غير الموقعة تحوّل -1 إلى تمثيله الثنائي الكامل 32 بت."
  },
  {
    "id": "js-04-048",
    "topic": "Operators",
    "difficulty": "hard",
    "question": "ما ناتج الكود (الإسنادان ||= و??=)؟",
    "code": "let a = null;\nconsole.log(delete a?.b);",
    "options": [
      "TypeError",
      "false",
      "true لأن قصر السلسلة يجعل الحذف ناجحاً دون وصول",
      "undefined"
    ],
    "answer": 2,
    "explanation": "delete مع optional chain على nullish يعيد true."
  },
  {
    "id": "js-04-049",
    "topic": "Operators",
    "difficulty": "hard",
    "question": "ماذا يحدث عند كتابة \"x\" in \"xyz\"؟",
    "options": [
      "يعيد true",
      "يُرمى TypeError لأن الطرف الأيمن يجب أن يكون كائناً",
      "يعيد false",
      "يعيد 0"
    ],
    "answer": 1,
    "explanation": "in يفحص خصائص كائن، لا احتواء نص."
  },
  {
    "id": "js-04-050",
    "topic": "Operators",
    "difficulty": "hard",
    "question": "ما ناتج الكود (الأس المركب **=)؟",
    "code": "function Foo() { this.v = 1; }\nFoo.prototype.v = 2;\nconsole.log(new Foo().v, new (Foo)().v);",
    "options": [
      "2 ثم 2",
      "1 ثم 2",
      "1 ثم 1 لأن خاصية النسخة تحجب خاصية النموذج",
      "2 ثم 1"
    ],
    "answer": 2,
    "explanation": "البحث عن الخاصية يبدأ بالكائن نفسه قبل سلسلة prototype."
  },
  {
    "id": "js-05-001",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما قيمة خاصية length في السلسلة النصية String التالية؟",
    "code": "'JavaScript'.length",
    "options": [
      "9",
      "11",
      "undefined",
      "10"
    ],
    "answer": 3,
    "explanation": "خاصية length تعيد عدد وحدات UTF-16 في السلسلة، وكلمة JavaScript مكوّنة من 10 أحرف."
  },
  {
    "id": "js-05-002",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "كيف نصل إلى أول حرف في String باستخدام الفهرس Index؟",
    "code": "const s = 'Code';\ns[0]",
    "options": [
      "'o'",
      "undefined",
      "'C'",
      "خطأ TypeError"
    ],
    "answer": 2,
    "explanation": "الفهرسة في String تبدأ من الصفر، لذا s[0] هو الحرف الأول."
  },
  {
    "id": "js-05-003",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ماذا تعني خاصية Immutability في قيم String؟",
    "options": [
      "يمكن تغيير أي حرف مباشرة بالفهرس",
      "لا يمكن تعديل محتوى السلسلة الأصلية، والعمليات تعيد سلسلة جديدة",
      "السلسلة لا يمكن نسخها",
      "السلسلة تُحذف بعد أول استخدام"
    ],
    "answer": 1,
    "explanation": "قيم String غير قابلة للتعديل؛ أي عملية تحويل تنشئ قيمة جديدة ولا تغيّر الأصلية."
  },
  {
    "id": "js-05-004",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج Template Literal التالي؟",
    "code": "const name = 'Sara';\n`Hello ${name}`",
    "options": [
      "'Hello ${name}'",
      "'Hello Sara'",
      "'Hello name'",
      "خطأ SyntaxError"
    ],
    "answer": 1,
    "explanation": "داخل ${} يُقيَّم التعبير وتُدرج قيمته في السلسلة الناتجة."
  },
  {
    "id": "js-05-005",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج عملية الجمع التالية بين String وNumber؟",
    "code": "'5' + 1",
    "options": [
      "'51'",
      "6",
      "'6'",
      "NaN"
    ],
    "answer": 0,
    "explanation": "عند وجود String مع عامل + يحدث تحويل القيمة الأخرى إلى String ثم دمج Concatenation."
  },
  {
    "id": "js-05-006",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ماذا تفعل الدالة toUpperCase()؟",
    "code": "const s = 'abc';\ns.toUpperCase()",
    "options": [
      "تغيّر s نفسها إلى 'ABC'",
      "تعيد مصفوفة أحرف كبيرة",
      "تعيد 'ABC' وتبقى s كما هي 'abc'",
      "تحذف الأحرف الصغيرة"
    ],
    "answer": 2,
    "explanation": "الدالة تعيد سلسلة جديدة بأحرف كبيرة ولا تعدّل السلسلة الأصلية لأن String immutable."
  },
  {
    "id": "js-05-007",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج trim() على السلسلة التالية؟",
    "code": "'  hello  '.trim()",
    "options": [
      "'hello  '",
      "'  hello'",
      "'hello'",
      "'h e l l o'"
    ],
    "answer": 2,
    "explanation": "دالة trim تزيل المسافات البيضاء من الطرفين فقط ولا تمس المسافات الداخلية."
  },
  {
    "id": "js-05-008",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "هل الدالة includes() حساسة لحالة الأحرف Case-Sensitive؟",
    "code": "'JavaScript'.includes('script')",
    "options": [
      "نعم، الناتج true",
      "الناتج undefined",
      "لا، الناتج false لأن S كبيرة في الأصل",
      "يحدث خطأ"
    ],
    "answer": 2,
    "explanation": "includes تبحث عن تطابق دقيق يشمل حالة الأحرف، و'script' لا تطابق 'Script'."
  },
  {
    "id": "js-05-009",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج startsWith() التالي؟",
    "code": "'developer'.startsWith('dev')",
    "options": [
      "true",
      "false",
      "0",
      "'dev'"
    ],
    "answer": 0,
    "explanation": "الدالة تعيد true إذا بدأت السلسلة بالمقطع المحدد."
  },
  {
    "id": "js-05-010",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج endsWith() التالي؟",
    "code": "'report.pdf'.endsWith('.pdf')",
    "options": [
      "false",
      "6",
      "true",
      "'.pdf'"
    ],
    "answer": 2,
    "explanation": "الدالة تعيد true إذا انتهت السلسلة بالمقطع المحدد."
  },
  {
    "id": "js-05-011",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ماذا تعيد indexOf() عند عدم العثور على المقطع؟",
    "code": "'hello'.indexOf('z')",
    "options": [
      "0",
      "-1",
      "undefined",
      "false"
    ],
    "answer": 1,
    "explanation": "تعيد indexOf القيمة -1 عند غياب المقطع المطلوب."
  },
  {
    "id": "js-05-012",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج slice() التالي؟",
    "code": "'JavaScript'.slice(0, 4)",
    "options": [
      "'JavaS'",
      "'Java'",
      "'Script'",
      "'Jav'"
    ],
    "answer": 1,
    "explanation": "الوسيط الثاني في slice هو فهرس النهاية غير المشمول Exclusive."
  },
  {
    "id": "js-05-013",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج repeat() التالي؟",
    "code": "'ab'.repeat(3)",
    "options": [
      "'ab3'",
      "'ababab'",
      "'aaabbb'",
      "خطأ RangeError"
    ],
    "answer": 1,
    "explanation": "repeat تكرر السلسلة كاملة العدد المحدد من المرات."
  },
  {
    "id": "js-05-014",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "كم مرة تستبدل replace() عند تمرير String عادي كنمط بحث؟",
    "code": "'aaa'.replace('a', 'b')",
    "options": [
      "كل المرات فيصبح 'bbb'",
      "لا تستبدل أبداً",
      "مرتين فقط",
      "مرة واحدة فقط فيصبح الناتج 'baa'"
    ],
    "answer": 3,
    "explanation": "عند تمرير String تستبدل replace أول ظهور فقط."
  },
  {
    "id": "js-05-015",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج replaceAll() التالي؟",
    "code": "'aaa'.replaceAll('a', 'b')",
    "options": [
      "'baa'",
      "'aba'",
      "خطأ TypeError",
      "'bbb'"
    ],
    "answer": 3,
    "explanation": "replaceAll تستبدل كل الظهورات المطابقة للنمط."
  },
  {
    "id": "js-05-016",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج split() التالي ونوعه؟",
    "code": "'a,b,c'.split(',')",
    "options": [
      "سلسلة 'abc'",
      "مصفوفة [',',',']",
      "كائن بثلاث خصائص",
      "مصفوفة ['a','b','c']"
    ],
    "answer": 3,
    "explanation": "split تقسّم السلسلة عند الفاصل وتعيد Array من الأجزاء."
  },
  {
    "id": "js-05-017",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما الفرق بين charAt() والوصول بالفهرس عند فهرس خارج النطاق؟",
    "code": "const s='hi';\ns.charAt(5); s[5]",
    "options": [
      "كلاهما يعيد undefined",
      "charAt تعيد '' والفهرس يعيد undefined",
      "كلاهما يعيد ''",
      "كلاهما يرمي خطأ"
    ],
    "answer": 1,
    "explanation": "charAt تعيد سلسلة فارغة خارج النطاق، بينما الوصول بالفهرس يعيد undefined."
  },
  {
    "id": "js-05-018",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج at() بفهرس سالب؟",
    "code": "'hello'.at(-1)",
    "options": [
      "'o'",
      "'h'",
      "undefined",
      "''"
    ],
    "answer": 0,
    "explanation": "دالة at تقبل فهارس سالبة تُحسب من نهاية السلسلة، و-1 هو الحرف الأخير."
  },
  {
    "id": "js-05-019",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج padStart() التالي؟",
    "code": "'42'.padStart(5, '0')",
    "options": [
      "'42000'",
      "'0042'",
      "'00042'",
      "'42'"
    ],
    "answer": 2,
    "explanation": "padStart تملأ بداية السلسلة حتى يصل طولها الكلي إلى 5."
  },
  {
    "id": "js-05-020",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج padEnd() التالي؟",
    "code": "'7'.padEnd(3, '*')",
    "options": [
      "'**7'",
      "'7*'",
      "'***'",
      "'7**'"
    ],
    "answer": 3,
    "explanation": "padEnd تملأ نهاية السلسلة حتى يصل طولها الكلي إلى 3."
  },
  {
    "id": "js-05-021",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما طول السلسلة التالية؟",
    "code": "'a\\nb'.length",
    "options": [
      "3",
      "4",
      "2",
      "5"
    ],
    "answer": 0,
    "explanation": "الرمز \\n يمثل حرف سطر جديد واحداً، فيكون المجموع ثلاثة أحرف."
  },
  {
    "id": "js-05-022",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج تحويل الرقم إلى String صراحة؟",
    "code": "String(123)",
    "options": [
      "123",
      "'number'",
      "'123'",
      "خطأ TypeError"
    ],
    "answer": 2,
    "explanation": "دالة String() تحوّل القيمة إلى سلسلة نصية بدائية Primitive."
  },
  {
    "id": "js-05-023",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ماذا تفعل concat()؟",
    "code": "'Hello'.concat(' ', 'World')",
    "options": [
      "تعدّل 'Hello' نفسها",
      "تعيد 'Hello World' دون تعديل الأصلية",
      "تعيد مصفوفة",
      "تحذف المسافة"
    ],
    "answer": 1,
    "explanation": "concat تدمج السلاسل وتعيد سلسلة جديدة."
  },
  {
    "id": "js-05-024",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج lastIndexOf() التالي؟",
    "code": "'banana'.lastIndexOf('a')",
    "options": [
      "5",
      "1",
      "3",
      "-1"
    ],
    "answer": 0,
    "explanation": "lastIndexOf تعيد فهرس آخر ظهور للمقطع، وهو هنا عند الفهرس 5."
  },
  {
    "id": "js-05-025",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج المقارنة التالية ولماذا؟",
    "code": "'Z' < 'a'",
    "options": [
      "false لأن الحروف الكبيرة أكبر دائماً",
      "undefined",
      "خطأ TypeError",
      "true لأن المقارنة تعتمد على قيم وحدات UTF-16"
    ],
    "answer": 3,
    "explanation": "مقارنة السلاسل تتم بقيم وحدات UTF-16، وقيمة 'Z' أصغر من قيمة 'a'."
  },
  {
    "id": "js-05-026",
    "topic": "Strings",
    "difficulty": "easy",
    "question": "ما ناتج toLowerCase() التالي؟",
    "code": "'AbC'.toLowerCase()",
    "options": [
      "'ABC'",
      "'abc'",
      "'AbC'",
      "'aBc'"
    ],
    "answer": 1,
    "explanation": "الدالة تعيد سلسلة جديدة كل أحرفها صغيرة."
  },
  {
    "id": "js-05-027",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ما ناتج slice() بفهرس بداية سالب؟",
    "code": "'JavaScript'.slice(-6)",
    "options": [
      "'Script'",
      "'JavaSc'",
      "''",
      "'JavaScript'"
    ],
    "answer": 0,
    "explanation": "الفهرس السالب في slice يُحسب من نهاية السلسلة."
  },
  {
    "id": "js-05-028",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ما ناتج substring() عند تمرير بداية أكبر من النهاية؟",
    "code": "'abcdef'.substring(4, 1)",
    "options": [
      "''",
      "'bcd'",
      "'ef'",
      "خطأ RangeError"
    ],
    "answer": 1,
    "explanation": "substring تتبادل الوسيطين إذا كانت البداية أكبر من النهاية."
  },
  {
    "id": "js-05-029",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "كيف تتعامل substring() مع الفهارس السالبة مقارنة بـ slice()؟",
    "code": "'abcdef'.substring(-2, 3)",
    "options": [
      "تعامل السالب كصفر فيكون الناتج 'abc'",
      "تحسبه من النهاية مثل slice",
      "ترمي خطأ",
      "تعيد سلسلة فارغة"
    ],
    "answer": 0,
    "explanation": "substring تعامل القيم السالبة وNaN كصفر، بخلاف slice التي تحسب من النهاية."
  },
  {
    "id": "js-05-030",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ما أثر وسيط Limit في split()؟",
    "code": "'a,b,c,d'.split(',', 2)",
    "options": [
      "يعيد ['a','b'] فقط",
      "يعيد آخر عنصرين",
      "يقسّم كل عنصرين معاً",
      "يتجاهل الفاصل"
    ],
    "answer": 0,
    "explanation": "وسيط limit يحدد أقصى عدد من الأجزاء في المصفوفة الناتجة."
  },
  {
    "id": "js-05-031",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ما ناتج indexOf() مع وسيط fromIndex؟",
    "code": "'abcabc'.indexOf('b', 2)",
    "options": [
      "4",
      "1",
      "2",
      "-1"
    ],
    "answer": 0,
    "explanation": "يبدأ البحث من الفهرس 2، فيُعثر على b التالية عند الفهرس 4."
  },
  {
    "id": "js-05-032",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ماذا تعيد match() مع تعبير نمطي Global عند وجود تطابقات؟",
    "code": "'a1b22'.match(/\\d+/g)",
    "options": [
      "الرقم 22",
      "true",
      "مصفوفة ['1','22']",
      "كائن بمجموعات الالتقاط"
    ],
    "answer": 2,
    "explanation": "مع العلم g تعيد match مصفوفة بكل التطابقات الكاملة."
  },
  {
    "id": "js-05-033",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ماذا تعيد match() عند عدم وجود أي تطابق؟",
    "code": "'abc'.match(/\\d+/g)",
    "options": [
      "مصفوفة فارغة []",
      "undefined",
      "null",
      "''"
    ],
    "answer": 2,
    "explanation": "تعيد match القيمة null عند غياب التطابق، لا مصفوفة فارغة."
  },
  {
    "id": "js-05-034",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ما ناتج search() التالي؟",
    "code": "'abc123'.search(/\\d/)",
    "options": [
      "3",
      "'1'",
      "true",
      "-1"
    ],
    "answer": 0,
    "explanation": "search تعيد فهرس أول تطابق للتعبير النمطي."
  },
  {
    "id": "js-05-035",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ما شرط استخدام matchAll()؟",
    "options": [
      "يجب أن يحمل التعبير النمطي العلم g وإلا يُرمى TypeError",
      "يجب ألا يحمل العلم g",
      "يعمل فقط مع String عادي",
      "يعمل فقط دون أي أعلام"
    ],
    "answer": 0,
    "explanation": "matchAll تتطلب العلم Global في التعبير النمطي."
  },
  {
    "id": "js-05-036",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ما فائدة تمرير دالة Callback إلى replace()؟",
    "options": [
      "تسريع الاستبدال فقط",
      "إلغاء الحاجة إلى نمط بحث",
      "حساب نص الاستبدال ديناميكياً بناء على كل تطابق وموقعه",
      "تحويل الناتج إلى مصفوفة"
    ],
    "answer": 2,
    "explanation": "تُستدعى الدالة لكل تطابق وتعيد نص الاستبدال المناسب له."
  },
  {
    "id": "js-05-037",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ما الفرق بين trimStart() وtrim()؟",
    "options": [
      "trimStart تزيل من النهاية فقط",
      "لا فرق بينهما",
      "trimStart تزيل المسافات الداخلية أيضاً",
      "trimStart تزيل المسافات من البداية فقط، وtrim من الطرفين"
    ],
    "answer": 3,
    "explanation": "trimStart متخصصة بالطرف الأول، بينما trim تعالج الطرفين معاً."
  },
  {
    "id": "js-05-038",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ما طول السلسلة التالية ولماذا؟",
    "code": "'😀'.length",
    "options": [
      "1 لأن كل رمز مرئي حرف واحد",
      "4",
      "0",
      "2 لأن الرمز يُمثَّل بزوج Surrogate في UTF-16"
    ],
    "answer": 3,
    "explanation": "length تعدّ وحدات UTF-16، والرموز خارج النطاق الأساسي تحتاج وحدتين."
  },
  {
    "id": "js-05-039",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ما الفرق بين codePointAt() وcharCodeAt() مع الرموز التعبيرية؟",
    "options": [
      "لا فرق إطلاقاً",
      "charCodeAt تعيد الرمز نفسه",
      "codePointAt تعيد قيمة Unicode الكاملة، وcharCodeAt تعيد وحدة UTF-16 واحدة",
      "codePointAt تعيد طول السلسلة"
    ],
    "answer": 2,
    "explanation": "codePointAt تتعامل مع نقطة الترميز الكاملة، بينما charCodeAt تقرأ وحدة واحدة فقط."
  },
  {
    "id": "js-05-040",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "كيف تُفسَّر نتيجة localeCompare()؟",
    "options": [
      "تعيد دائماً -1 أو 0 أو 1 حصراً",
      "تعيد true أو false",
      "تعيد فهرس أول اختلاف",
      "إشارة النتيجة هي المهمة: سالبة أو صفر أو موجبة بحسب الترتيب اللغوي"
    ],
    "answer": 3,
    "explanation": "المقارنة اللغوية تعتمد على إشارة الرقم، وقيمته الدقيقة تختلف بحسب التنفيذ."
  },
  {
    "id": "js-05-041",
    "topic": "Strings",
    "difficulty": "medium",
    "question": "ما ناتج String.raw التالي؟",
    "code": "String.raw`a\\nb`.length",
    "options": [
      "3",
      "2",
      "5",
      "4"
    ],
    "answer": 3,
    "explanation": "String.raw تحتفظ بالشرطة المائلة وحرف n كما هما، فلا يتحولان إلى سطر جديد."
  },
  {
    "id": "js-05-042",
    "topic": "Strings",
    "difficulty": "hard",
    "question": "ما ناتج الاستبدال التالي باستخدام النمط الخاص $&؟",
    "code": "'abc'.replace('b', '[$&]')",
    "options": [
      "'a[$&]c'",
      "'a[b]c'",
      "'a[]c'",
      "'abc'"
    ],
    "answer": 1,
    "explanation": "في نص الاستبدال يشير $& إلى النص المطابق نفسه."
  },
  {
    "id": "js-05-043",
    "topic": "Strings",
    "difficulty": "hard",
    "question": "ماذا يحدث عند وجود مجموعة التقاط Capturing Group في فاصل split()؟",
    "code": "'a1b2c'.split(/(\\d)/)",
    "options": [
      "تُحذف الأرقام كالمعتاد",
      "تُدرج التطابقات الملتقطة في المصفوفة: ['a','1','b','2','c']",
      "يُرمى خطأ",
      "تُدرج الفواصل دون الأجزاء"
    ],
    "answer": 1,
    "explanation": "نتائج مجموعات الالتقاط في فاصل split تُضمَّن في المصفوفة الناتجة."
  },
  {
    "id": "js-05-044",
    "topic": "Strings",
    "difficulty": "hard",
    "question": "ما ناتج slice() عند تمرير NaN كفهرس بداية؟",
    "code": "'abcd'.slice(NaN, 2)",
    "options": [
      "''",
      "'ab'",
      "'abcd'",
      "خطأ TypeError"
    ],
    "answer": 1,
    "explanation": "تُحوَّل قيمة NaN في فهارس slice إلى صفر."
  },
  {
    "id": "js-05-045",
    "topic": "Strings",
    "difficulty": "hard",
    "question": "ما ناتج padStart() عندما تكون سلسلة الحشو أطول من الحاجة؟",
    "code": "'5'.padStart(4, 'ab')",
    "options": [
      "'ab5'",
      "'aba5'",
      "'abab5'",
      "'aab5'"
    ],
    "answer": 1,
    "explanation": "تُكرر سلسلة الحشو ثم تُقتطع لتصل إلى الطول المطلوب تماماً."
  },
  {
    "id": "js-05-046",
    "topic": "Strings",
    "difficulty": "hard",
    "question": "ماذا تفعل toWellFormed()؟",
    "options": [
      "تستبدل وحدات Surrogate المنفردة غير الصالحة بحرف الاستبدال U+FFFD",
      "تحذف كل الرموز التعبيرية",
      "تحوّل السلسلة إلى ASCII",
      "تضيف مسافات لتصحيح الطول"
    ],
    "answer": 0,
    "explanation": "الدالة تضمن أن السلسلة Well-Formed بمعالجة الوحدات المنفردة."
  },
  {
    "id": "js-05-047",
    "topic": "Strings",
    "difficulty": "hard",
    "question": "ما الفرق بين String.fromCodePoint() وString.fromCharCode() للقيم الكبيرة؟",
    "options": [
      "لا فرق بينهما",
      "fromCharCode تدعم الرموز التعبيرية أفضل",
      "fromCodePoint تدعم نقاط الترميز الكاملة فوق 0xFFFF، وfromCharCode تقتطع القيمة إلى وحدة UTF-16",
      "fromCodePoint تعيد رقماً"
    ],
    "answer": 2,
    "explanation": "fromCodePoint مصممة لنقاط Unicode الكاملة، بينما fromCharCode تتعامل مع وحدات 16 بت."
  },
  {
    "id": "js-05-048",
    "topic": "Strings",
    "difficulty": "hard",
    "question": "هل يغيّر matchAll() خاصية lastIndex في التعبير النمطي الأصلي؟",
    "options": [
      "نعم، يتقدم مع كل تطابق",
      "نعم، يُصفَّر دائماً",
      "يُحذف التعبير النمطي",
      "لا، يعمل على نسخة داخلية ويبقى lastIndex الأصلي دون تغيير"
    ],
    "answer": 3,
    "explanation": "matchAll تنشئ مكرراً Iterator يعمل على نسخة من التعبير النمطي."
  },
  {
    "id": "js-05-049",
    "topic": "Strings",
    "difficulty": "hard",
    "question": "لماذا قد تتساوى سلسلتان بصرياً دون أن تكونا متساويتين بـ ===؟",
    "options": [
      "لأن الحرف نفسه قد يُمثَّل بصورة مركبة أو مفككة، وتوحّدهما normalize()",
      "لأن === تتجاهل حالة الأحرف",
      "لأن length لا يُقارن أبداً",
      "لأن السلاسل تُقارن بالمرجع"
    ],
    "answer": 0,
    "explanation": "اختلاف التمثيل Unicode يجعل التسلسل مختلفاً، وnormalize توحّد الصورة قبل المقارنة."
  },
  {
    "id": "js-05-050",
    "topic": "Strings",
    "difficulty": "hard",
    "question": "ما ناتج الاستبدال بمجموعة التقاط مسماة Named Group؟",
    "code": "'2024-01'.replace(/(?<y>\\d+)-(?<m>\\d+)/, '$<m>/$<y>')",
    "options": [
      "'2024/01'",
      "'$<m>/$<y>'",
      "خطأ SyntaxError",
      "'01/2024'"
    ],
    "answer": 3,
    "explanation": "الصيغة $<name> في نص الاستبدال تشير إلى مجموعة الالتقاط المسماة."
  },
  {
    "id": "js-06-001",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما نوع القيمة NaN في JavaScript؟",
    "code": "typeof NaN",
    "options": [
      "'NaN'",
      "'undefined'",
      "'object'",
      "'number'"
    ],
    "answer": 3,
    "explanation": "NaN قيمة عددية خاصة تمثل نتيجة عملية حسابية غير صالحة، ونوعها number."
  },
  {
    "id": "js-06-002",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج القسمة على صفر لعدد موجب؟",
    "code": "5 / 0",
    "options": [
      "0",
      "NaN",
      "خطأ RangeError",
      "Infinity"
    ],
    "answer": 3,
    "explanation": "القسمة على صفر في JavaScript تعيد Infinity بالإشارة المناسبة ولا ترمي خطأ."
  },
  {
    "id": "js-06-003",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج تحويل السلسلة الرقمية باستخدام Number()؟",
    "code": "Number('42')",
    "options": [
      "'42'",
      "42",
      "NaN",
      "undefined"
    ],
    "answer": 1,
    "explanation": "دالة Number تحوّل السلسلة الرقمية الصالحة إلى قيمة عددية."
  },
  {
    "id": "js-06-004",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج parseInt() التالي؟",
    "code": "parseInt('42px')",
    "options": [
      "NaN",
      "'42px'",
      "42",
      "42.0 كنوع مختلف"
    ],
    "answer": 2,
    "explanation": "parseInt تقرأ الأرقام من بداية السلسلة وتتوقف عند أول حرف غير صالح."
  },
  {
    "id": "js-06-005",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج parseFloat() التالي؟",
    "code": "parseFloat('3.14abc')",
    "options": [
      "3",
      "NaN",
      "'3.14'",
      "3.14"
    ],
    "answer": 3,
    "explanation": "parseFloat تقرأ العدد العشري من بداية السلسلة وتتجاهل ما بعده."
  },
  {
    "id": "js-06-006",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ماذا تعيد toFixed() من حيث النوع؟",
    "code": "(3.14159).toFixed(2)",
    "options": [
      "السلسلة '3.14'",
      "الرقم 3.14",
      "السلسلة '3.15'",
      "الرقم 3"
    ],
    "answer": 0,
    "explanation": "toFixed تنسّق العدد بعدد محدد من المنازل وتعيد String."
  },
  {
    "id": "js-06-007",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج Math.round() التالي؟",
    "code": "Math.round(2.5)",
    "options": [
      "3",
      "2",
      "2.5",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "Math.round تقرّب إلى أقرب عدد صحيح، والنصف يُقرَّب نحو الأعلى."
  },
  {
    "id": "js-06-008",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما الفرق بين Math.floor() وMath.ceil()؟",
    "options": [
      "floor نحو الأعلى وceil نحو الأسفل",
      "كلاهما يحذف الجزء العشري",
      "كلاهما يعيد سلسلة",
      "floor تقرّب نحو الأسفل وceil نحو الأعلى"
    ],
    "answer": 3,
    "explanation": "floor تعطي أكبر صحيح أصغر من أو يساوي القيمة، وceil أصغر صحيح أكبر منها أو يساويها."
  },
  {
    "id": "js-06-009",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج Math.trunc() مع عدد سالب؟",
    "code": "Math.trunc(-2.9)",
    "options": [
      "-2",
      "-3",
      "2",
      "-2.9"
    ],
    "answer": 0,
    "explanation": "trunc تحذف الجزء العشري باتجاه الصفر، فتعيد -2."
  },
  {
    "id": "js-06-010",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج Math.abs() التالي؟",
    "code": "Math.abs(-7)",
    "options": [
      "-7",
      "0",
      "7",
      "NaN"
    ],
    "answer": 2,
    "explanation": "Math.abs تعيد القيمة المطلقة دون إشارة."
  },
  {
    "id": "js-06-011",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج Math.max() التالي؟",
    "code": "Math.max(3, 9, 4)",
    "options": [
      "9",
      "3",
      "4",
      "16"
    ],
    "answer": 0,
    "explanation": "Math.max تعيد أكبر قيمة بين الوسائط."
  },
  {
    "id": "js-06-012",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما مجال القيم التي تعيدها Math.random()؟",
    "options": [
      "من 0 إلى 1 شاملاً الطرفين",
      "من 0 شاملاً إلى أقل من 1",
      "من 1 إلى 100",
      "أعداد صحيحة فقط"
    ],
    "answer": 1,
    "explanation": "Math.random تعيد عدداً عشرياً في المجال [0, 1)."
  },
  {
    "id": "js-06-013",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج عامل الأس Exponentiation التالي؟",
    "code": "2 ** 3",
    "options": [
      "6",
      "9",
      "8",
      "23"
    ],
    "answer": 2,
    "explanation": "العامل ** يرفع العدد الأول إلى قوة الثاني."
  },
  {
    "id": "js-06-014",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما إشارة ناتج عامل الباقي Remainder مع مقسوم سالب؟",
    "code": "-7 % 3",
    "options": [
      "2",
      "1",
      "-1",
      "-2"
    ],
    "answer": 2,
    "explanation": "إشارة ناتج % تتبع إشارة المقسوم الأول، لذا الناتج -1."
  },
  {
    "id": "js-06-015",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "كيف نكتب قيمة BigInt حرفية Literal؟",
    "options": [
      "بإضافة الحرف b قبل العدد",
      "باستخدام علامات اقتباس",
      "بإضافة الحرف n بعد العدد الصحيح مثل 10n",
      "بإضافة .0 بعد العدد"
    ],
    "answer": 2,
    "explanation": "لاحقة n تنشئ قيمة BigInt للأعداد الصحيحة الكبيرة."
  },
  {
    "id": "js-06-016",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج typeof لقيمة BigInt؟",
    "code": "typeof 10n",
    "options": [
      "'number'",
      "'object'",
      "'integer'",
      "'bigint'"
    ],
    "answer": 3,
    "explanation": "قيم BigInt لها نوع مستقل اسمه bigint."
  },
  {
    "id": "js-06-017",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما وظيفة Number.isInteger()؟",
    "options": [
      "تحويل القيمة إلى عدد صحيح",
      "تقريب القيمة",
      "التحقق أن القيمة سلسلة رقمية",
      "التحقق أن القيمة عدد صحيح دون تحويل نوعها"
    ],
    "answer": 3,
    "explanation": "الدالة تعيد true فقط إذا كانت القيمة Number صحيحاً."
  },
  {
    "id": "js-06-018",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج تحويل العدد إلى سلسلة بأساس Radix ثنائي؟",
    "code": "(10).toString(2)",
    "options": [
      "'1010'",
      "'10'",
      "1010 كرقم",
      "'a'"
    ],
    "answer": 0,
    "explanation": "وسيط toString يحدد أساس التمثيل، والأساس 2 يعني النظام الثنائي."
  },
  {
    "id": "js-06-019",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ماذا تمثل Number.MAX_SAFE_INTEGER؟",
    "options": [
      "أكبر قيمة ممكنة إطلاقاً وهي Infinity",
      "أكبر عدد صحيح يمكن تمثيله بدقة آمنة في Number",
      "أكبر عدد عشري",
      "حد ذاكرة الأعداد"
    ],
    "answer": 1,
    "explanation": "بعد هذا الحد قد لا تُمثَّل الأعداد الصحيحة المتتالية بدقة."
  },
  {
    "id": "js-06-020",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "easy",
    "question": "ما ناتج Math.min() دون أي وسائط؟",
    "code": "Math.min()",
    "options": [
      "0",
      "NaN",
      "-Infinity",
      "Infinity"
    ],
    "answer": 3,
    "explanation": "دون وسائط تعيد Math.min القيمة Infinity كعنصر محايد للمقارنة."
  },
  {
    "id": "js-06-021",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "لماذا لا يساوي 0.1 + 0.2 القيمة 0.3 تماماً؟",
    "options": [
      "لأن عامل الجمع يقرّب دائماً",
      "لأن الأعداد العشرية تُمثَّل بفاصلة عائمة ثنائية تقريبية IEEE 754",
      "لأن JavaScript لا تدعم الأعداد العشرية",
      "بسبب خطأ في المتصفح"
    ],
    "answer": 1,
    "explanation": "بعض الكسور العشرية لا تُمثَّل بدقة في النظام الثنائي، فيظهر فرق صغير."
  },
  {
    "id": "js-06-022",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "ما الفرق بين isNaN() العامة وNumber.isNaN()؟",
    "options": [
      "لا فرق بينهما",
      "العامة تحوّل القيمة أولاً، وNumber.isNaN تتحقق دون تحويل",
      "Number.isNaN تحوّل السلاسل إلى أرقام",
      "العامة تعمل مع BigInt فقط"
    ],
    "answer": 1,
    "explanation": "isNaN('abc') تعيد true بعد التحويل، بينما Number.isNaN('abc') تعيد false."
  },
  {
    "id": "js-06-023",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "لماذا يُنصح بتمرير Radix إلى parseInt()؟",
    "options": [
      "لزيادة سرعة التنفيذ فقط",
      "لتحديد أساس العدد صراحة وتجنب تفسيرات غير متوقعة",
      "لتحويل الناتج إلى سلسلة",
      "لأنه وسيط إلزامي"
    ],
    "answer": 1,
    "explanation": "تحديد الأساس مثل 10 يضمن تفسير السلسلة بالنظام العشري."
  },
  {
    "id": "js-06-024",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "ما ناتج Number() مع سلسلة فارغة؟",
    "code": "Number('')",
    "options": [
      "NaN",
      "0",
      "undefined",
      "''"
    ],
    "answer": 1,
    "explanation": "السلسلة الفارغة أو المسافات فقط تُحوَّل إلى صفر."
  },
  {
    "id": "js-06-025",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "ما ناتج Number(null)؟",
    "code": "Number(null)",
    "options": [
      "NaN",
      "null",
      "0",
      "undefined"
    ],
    "answer": 2,
    "explanation": "القيمة null تُحوَّل عددياً إلى صفر، بينما undefined تُحوَّل إلى NaN."
  },
  {
    "id": "js-06-026",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "كيف نولّد عدداً صحيحاً عشوائياً من 1 إلى 6 شاملاً؟",
    "options": [
      "Math.random() * 6",
      "Math.floor(Math.random() * 6) + 1",
      "Math.round(Math.random() * 6)",
      "Math.ceil(Math.random())"
    ],
    "answer": 1,
    "explanation": "ضرب المجال في 6 ثم floor يعطي 0 إلى 5، وإضافة 1 تنقله إلى 1..6."
  },
  {
    "id": "js-06-027",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "ماذا تفعل toPrecision()؟",
    "options": [
      "تحدد المنازل العشرية فقط",
      "تحوّل العدد إلى BigInt",
      "تعيد عدداً بدقة أعلى",
      "تنسّق العدد بعدد محدد من الأرقام المعنوية وتعيد String"
    ],
    "answer": 3,
    "explanation": "toPrecision تتحكم في مجموع الأرقام المعنوية لا المنازل العشرية وحدها."
  },
  {
    "id": "js-06-028",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "كيف نقارن عددين عشريين بأمان بدل المساواة المباشرة؟",
    "options": [
      "بالتحقق أن الفرق المطلق بينهما أصغر من هامش مثل Number.EPSILON مضاعفاً مناسباً",
      "باستخدام == بدل ===",
      "بتحويلهما إلى سلاسل",
      "بمقارنة typeof فقط"
    ],
    "answer": 0,
    "explanation": "المقارنة بهامش تسامح Tolerance تتجنب أخطاء التمثيل بالفاصلة العائمة."
  },
  {
    "id": "js-06-029",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "ماذا يحدث عند جمع Number مع BigInt مباشرة؟",
    "code": "1 + 1n",
    "options": [
      "الناتج 2",
      "الناتج 2n",
      "يُرمى TypeError",
      "الناتج '11'"
    ],
    "answer": 2,
    "explanation": "لا يمكن خلط Number وBigInt في العمليات الحسابية دون تحويل صريح."
  },
  {
    "id": "js-06-030",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "ما ناتج قسمة BigInt التالية؟",
    "code": "7n / 2n",
    "options": [
      "3n",
      "3.5n",
      "4n",
      "خطأ TypeError"
    ],
    "answer": 0,
    "explanation": "قسمة BigInt قسمة صحيحة تحذف الباقي باتجاه الصفر."
  },
  {
    "id": "js-06-031",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "ما خطر تحويل BigInt كبير إلى Number؟",
    "options": [
      "يتحول دائماً إلى Infinity",
      "يُرمى خطأ دائماً",
      "قد تُفقد الدقة إذا تجاوزت القيمة حد الأعداد الصحيحة الآمنة",
      "تتغير الإشارة"
    ],
    "answer": 2,
    "explanation": "Number لا يستطيع تمثيل كل الأعداد الصحيحة الكبيرة بدقة."
  },
  {
    "id": "js-06-032",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "medium",
    "question": "ما ناتج Math.sqrt() لعدد سالب؟",
    "code": "Math.sqrt(-1)",
    "options": [
      "-1",
      "خطأ RangeError",
      "Infinity",
      "NaN"
    ],
    "answer": 3,
    "explanation": "الجذر التربيعي لعدد سالب في الأعداد الحقيقية يعيد NaN."
  },
  {
    "id": "js-06-033",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "hard",
    "question": "كيف نميّز بين 0 و-0؟",
    "options": [
      "باستخدام === التي تعيد false",
      "باستخدام typeof",
      "باستخدام Object.is(0, -0) التي تعيد false",
      "لا يمكن التمييز إطلاقاً"
    ],
    "answer": 2,
    "explanation": "المساواة العادية تعتبرهما متساويين، بينما Object.is تميّز بينهما."
  },
  {
    "id": "js-06-034",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "hard",
    "question": "لماذا تعيد المقارنة NaN === NaN القيمة false؟",
    "options": [
      "لأن NaN نوعه String",
      "لأن NaN لا يساوي أي قيمة بما فيها نفسه بحسب مواصفة IEEE 754",
      "لأن المقارنة ترمي خطأ",
      "لأن NaN يُحوَّل إلى صفر"
    ],
    "answer": 1,
    "explanation": "للتحقق من NaN نستخدم Number.isNaN بدل المقارنة المباشرة."
  },
  {
    "id": "js-06-035",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "hard",
    "question": "ما ناتج إضافة 1 إلى Number.MAX_SAFE_INTEGER مرتين ومقارنتهما؟",
    "options": [
      "قد تتساوى القيمتان لأن الدقة تُفقد بعد الحد الآمن",
      "يُرمى خطأ Overflow",
      "يتحول الناتج إلى BigInt تلقائياً",
      "يصبح الناتج Infinity"
    ],
    "answer": 0,
    "explanation": "بعد الحد الآمن لا تُمثَّل كل الأعداد الصحيحة المتتالية، فتتقارب القيم."
  },
  {
    "id": "js-06-036",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "hard",
    "question": "لماذا قد يعيد (1.005).toFixed(2) القيمة '1.00'؟",
    "options": [
      "لأن toFixed تقصّ دائماً دون تقريب",
      "لأن الوسيط 2 غير صالح",
      "لأن التمثيل الثنائي الفعلي لـ 1.005 أصغر قليلاً من القيمة العشرية",
      "لأن الناتج سلسلة"
    ],
    "answer": 2,
    "explanation": "التقريب يعمل على القيمة الثنائية المخزنة لا على النص العشري المكتوب."
  },
  {
    "id": "js-06-037",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "hard",
    "question": "ماذا تفعل BigInt.asUintN()؟",
    "options": [
      "تقتطع قيمة BigInt إلى عدد محدد من البتات كعدد غير موقّع",
      "تحوّل BigInt إلى Number",
      "تحسب الجذر التربيعي",
      "تحوّل القيمة إلى سلسلة ثنائية"
    ],
    "answer": 0,
    "explanation": "asUintN تحاكي التفاف الأعداد Unsigned بعرض بتات محدد."
  },
  {
    "id": "js-06-038",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "hard",
    "question": "ما ناتج العملية البتية التالية ولماذا؟",
    "code": "(2 ** 31) | 0",
    "options": [
      "2147483648",
      "0",
      "خطأ RangeError",
      "-2147483648 لأن العمليات البتية تحوّل إلى عدد صحيح موقّع 32 بت"
    ],
    "answer": 3,
    "explanation": "العوامل البتية تعمل على أعداد صحيحة موقعة بعرض 32 بت، فيحدث التفاف Overflow."
  },
  {
    "id": "js-06-039",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "hard",
    "question": "ما ناتج Math.sign(-0)؟",
    "code": "Math.sign(-0)",
    "options": [
      "0",
      "-0",
      "-1",
      "NaN"
    ],
    "answer": 1,
    "explanation": "Math.sign تحافظ على إشارة الصفر فتعيد -0 للقيمة -0."
  },
  {
    "id": "js-06-040",
    "topic": "Numbers, Math and BigInt",
    "difficulty": "hard",
    "question": "متى تعيد Number.isSafeInteger() القيمة true؟",
    "options": [
      "عندما تكون القيمة عدداً صحيحاً ضمن مجال التمثيل الآمن",
      "لأي عدد صحيح مهما كبر",
      "للسلاسل الرقمية أيضاً",
      "لأي قيمة BigInt"
    ],
    "answer": 0,
    "explanation": "الدالة تجمع بين كون القيمة عدداً صحيحاً ووقوعها ضمن الحد الآمن."
  },
  {
    "id": "js-07-001",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما قيمة length في المصفوفة التالية؟",
    "code": "[10, 20, 30].length",
    "options": [
      "3",
      "2",
      "30",
      "undefined"
    ],
    "answer": 0,
    "explanation": "length تعيد عدد العناصر في المصفوفة."
  },
  {
    "id": "js-07-002",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج الوصول إلى عنصر بفهرس خارج النطاق؟",
    "code": "const a=[1,2];\na[5]",
    "options": [
      "null",
      "خطأ RangeError",
      "undefined",
      "0"
    ],
    "answer": 2,
    "explanation": "الوصول إلى فهرس غير موجود يعيد undefined."
  },
  {
    "id": "js-07-003",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ماذا تفعل push() وماذا تعيد؟",
    "code": "const a=[1];\na.push(2)",
    "options": [
      "تضيف 2 في النهاية وتعيد الطول الجديد 2",
      "تضيف في البداية وتعيد العنصر",
      "تضيف دون تغيير المصفوفة",
      "تحذف آخر عنصر"
    ],
    "answer": 0,
    "explanation": "push تعدّل المصفوفة بإضافة عناصر في النهاية وتعيد طولها الجديد."
  },
  {
    "id": "js-07-004",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج pop() وأثرها؟",
    "code": "const a=[1,2,3];\na.pop()",
    "options": [
      "تعيد 1 وتصبح [2,3]",
      "تعيد [1,2] دون تعديل",
      "تعيد الطول 2",
      "تعيد 3 وتصبح المصفوفة [1,2]"
    ],
    "answer": 3,
    "explanation": "pop تزيل آخر عنصر وتعيده."
  },
  {
    "id": "js-07-005",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما الفرق بين shift() وunshift()؟",
    "options": [
      "shift تزيل أول عنصر، وunshift تضيف عناصر في البداية",
      "shift تضيف في النهاية، وunshift تزيل من النهاية",
      "كلاهما يزيل من البداية",
      "كلاهما لا يعدّل المصفوفة"
    ],
    "answer": 0,
    "explanation": "shift وunshift تعملان على بداية المصفوفة إزالة وإضافة."
  },
  {
    "id": "js-07-006",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج includes() التالي؟",
    "code": "[1,2,3].includes(2)",
    "options": [
      "true",
      "false",
      "1",
      "2"
    ],
    "answer": 0,
    "explanation": "includes تعيد true عند وجود القيمة في المصفوفة."
  },
  {
    "id": "js-07-007",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ماذا تعيد indexOf() عند غياب العنصر؟",
    "code": "[1,2].indexOf(9)",
    "options": [
      "undefined",
      "-1",
      "false",
      "0"
    ],
    "answer": 1,
    "explanation": "indexOf تعيد -1 عند عدم العثور على العنصر."
  },
  {
    "id": "js-07-008",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج join() التالي؟",
    "code": "['a','b','c'].join('-')",
    "options": [
      "'a-b-c'",
      "['a-b-c']",
      "'abc'",
      "'a,b,c'"
    ],
    "answer": 0,
    "explanation": "join تدمج العناصر في سلسلة واحدة بالفاصل المحدد."
  },
  {
    "id": "js-07-009",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "هل تعدّل slice() المصفوفة الأصلية؟",
    "code": "const a=[1,2,3];\na.slice(1)",
    "options": [
      "لا، تعيد [2,3] وتبقى a كما هي",
      "نعم، تصبح a هي [2,3]",
      "نعم، تُفرَّغ a",
      "تعيد العنصر الأول فقط"
    ],
    "answer": 0,
    "explanation": "slice دالة غير معدِّلة Non-Mutating تعيد نسخة جزئية."
  },
  {
    "id": "js-07-010",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "هل تعدّل splice() المصفوفة الأصلية؟",
    "options": [
      "نعم، splice تعدّل المصفوفة بإزالة أو إضافة عناصر",
      "لا، تعيد نسخة دائماً",
      "تعدّل فقط عند الإضافة",
      "تعدّل فقط عند الحذف"
    ],
    "answer": 0,
    "explanation": "splice من الدوال المعدِّلة Mutating على عكس slice."
  },
  {
    "id": "js-07-011",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج concat() التالي؟",
    "code": "[1].concat([2,3])",
    "options": [
      "[[1],[2,3]]",
      "[1,[2,3]]",
      "[1,2,3]",
      "خطأ TypeError"
    ],
    "answer": 2,
    "explanation": "concat تدمج المصفوفات في مصفوفة جديدة دون تعديل الأصلية."
  },
  {
    "id": "js-07-012",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "هل تعدّل reverse() المصفوفة الأصلية؟",
    "options": [
      "لا، تعيد نسخة معكوسة فقط",
      "تحذف العناصر المكررة",
      "نعم، تعكس ترتيب العناصر في المصفوفة نفسها وتعيدها",
      "تعيد العناصر مرتبة تصاعدياً"
    ],
    "answer": 2,
    "explanation": "reverse دالة معدِّلة تعكس الترتيب في المكان نفسه."
  },
  {
    "id": "js-07-013",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج sort() الافتراضي على الأعداد التالية؟",
    "code": "[10, 2, 1].sort()",
    "options": [
      " [1, 2, 10]",
      " [10, 2, 1] دون تغيير",
      "خطأ TypeError",
      "[1, 10, 2] لأن المقارنة الافتراضية نصية"
    ],
    "answer": 3,
    "explanation": "sort الافتراضية تحوّل العناصر إلى سلاسل وتقارنها نصياً."
  },
  {
    "id": "js-07-014",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما الغرض الأساسي من forEach()؟",
    "options": [
      "إنشاء مصفوفة محوّلة",
      "تصفية العناصر",
      "البحث عن عنصر",
      "تنفيذ دالة على كل عنصر دون إعادة مصفوفة جديدة"
    ],
    "answer": 3,
    "explanation": "forEach للتنفيذ الجانبي على العناصر وتعيد undefined."
  },
  {
    "id": "js-07-015",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ماذا تعيد map()؟",
    "code": "[1,2,3].map(x => x * 2)",
    "options": [
      "تعدّل الأصلية إلى [2,4,6]",
      "[2,4,6] في مصفوفة جديدة",
      "الرقم 6",
      "undefined"
    ],
    "answer": 1,
    "explanation": "map تنشئ مصفوفة جديدة بنتائج الدالة على كل عنصر."
  },
  {
    "id": "js-07-016",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ماذا تعيد filter()؟",
    "code": "[1,2,3,4].filter(x => x % 2 === 0)",
    "options": [
      "true",
      "[2,4]",
      "2",
      "مصفوفة بنفس الطول دائماً"
    ],
    "answer": 1,
    "explanation": "filter تعيد العناصر التي تحقق الشرط فقط."
  },
  {
    "id": "js-07-017",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما الفرق بين find() وfilter()؟",
    "options": [
      "find تعيد مصفوفة، وfilter تعيد عنصراً",
      "لا فرق بينهما",
      "find تعمل على الأعداد فقط",
      "find تعيد أول عنصر مطابق، وfilter تعيد مصفوفة بكل المطابقات"
    ],
    "answer": 3,
    "explanation": "find تتوقف عند أول تطابق وتعيده، بينما filter تجمع كل المطابقات."
  },
  {
    "id": "js-07-018",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ماذا تعيد findIndex() عند غياب التطابق؟",
    "code": "[1,2].findIndex(x => x > 5)",
    "options": [
      "undefined",
      "false",
      "null",
      "-1"
    ],
    "answer": 3,
    "explanation": "findIndex تعيد فهرس أول تطابق أو -1 عند غيابه."
  },
  {
    "id": "js-07-019",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما الفرق بين some() وevery()؟",
    "options": [
      "some من الكل، وevery من واحد",
      "كلاهما يعيد مصفوفة",
      "كلاهما يعيد فهرساً",
      "some تتحقق من عنصر واحد على الأقل، وevery من كل العناصر"
    ],
    "answer": 3,
    "explanation": "some تعيد true عند أول نجاح، وevery تتطلب نجاح الجميع."
  },
  {
    "id": "js-07-020",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما دور القيمة الابتدائية في reduce()؟",
    "code": "[1,2,3].reduce((s,x)=>s+x, 0)",
    "options": [
      "هي آخر عنصر",
      "هي عدد التكرارات",
      "هي قيمة المجمّع Accumulator عند البداية",
      "تُتجاهل دائماً"
    ],
    "answer": 2,
    "explanation": "تبدأ reduce بالمجمّع مساوياً للقيمة الابتدائية ثم تدمج العناصر تباعاً."
  },
  {
    "id": "js-07-021",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما قيمة length لمصفوفة أُنشئت بالصيغة التالية؟",
    "options": [
      "3",
      "2",
      "1",
      "يحدث خطأ بسبب الفراغ"
    ],
    "answer": 0,
    "explanation": "الفراغ بين الفاصلتين يمثل عنصراً غائباً (hole) في الموضع 1، لكن طول المصفوفة يبقى 3 لأن أعلى فهرس هو 2.",
    "code": "const a = [1, , 3];\na.length"
  },
  {
    "id": "js-07-022",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ماذا تفعل Array.from()؟",
    "options": [
      "تحوّل المصفوفة إلى سلسلة",
      "تفرز العناصر",
      "تنشئ مصفوفة من قيمة قابلة للتكرار Iterable أو شبيهة بالمصفوفة",
      "تحذف العناصر المكررة"
    ],
    "answer": 2,
    "explanation": "Array.from تبني مصفوفة جديدة من مصادر مثل String أو Set."
  },
  {
    "id": "js-07-023",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج flat() الافتراضي؟",
    "code": "[1,[2,[3]]].flat()",
    "options": [
      "[1,2,[3]]",
      " [1,2,3]",
      "[[1,2,3]]",
      "خطأ TypeError"
    ],
    "answer": 0,
    "explanation": "flat الافتراضية تسطّح مستوى واحداً فقط من التداخل."
  },
  {
    "id": "js-07-024",
    "topic": "Arrays",
    "difficulty": "easy",
    "question": "ما ناتج at() بفهرس سالب على مصفوفة؟",
    "code": "[10,20,30].at(-1)",
    "options": [
      "10",
      "30",
      "undefined",
      "-1"
    ],
    "answer": 1,
    "explanation": "at تقبل فهارس سالبة من نهاية المصفوفة."
  },
  {
    "id": "js-07-025",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "كيف نفرز الأعداد تصاعدياً بشكل صحيح باستخدام sort()؟",
    "options": [
      "باستخدام sort() دون وسيط",
      "باستخدام reverse() بعد sort() دائماً",
      "بتحويلها إلى سلاسل أولاً",
      "بتمرير دالة مقارنة (a,b) => a - b"
    ],
    "answer": 3,
    "explanation": "دالة المقارنة العددية تضمن الترتيب الرقمي لا النصي."
  },
  {
    "id": "js-07-026",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ماذا تعيد splice()؟",
    "code": "const a=[1,2,3,4];\na.splice(1,2)",
    "options": [
      "المصفوفة المعدّلة [1,4] فقط",
      "مصفوفة بالعناصر المحذوفة [2,3] وتصبح a هي [1,4]",
      "العنصر المحذوف الأول فقط",
      "الطول الجديد"
    ],
    "answer": 1,
    "explanation": "splice تعيد العناصر المحذوفة وتعدّل المصفوفة الأصلية."
  },
  {
    "id": "js-07-027",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "لماذا تُعد نسخة slice() نسخة سطحية Shallow Copy؟",
    "options": [
      "لأنها تنسخ العناصر الأولى فقط",
      "لأنها لا تنسخ الأعداد",
      "لأن العناصر الكائنية المتداخلة تبقى مشتركة بالمرجع بين النسختين",
      "لأن طولها مختلف دائماً"
    ],
    "answer": 2,
    "explanation": "النسخ السطحي ينسخ المراجع لا الكائنات المتداخلة نفسها."
  },
  {
    "id": "js-07-028",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تفكيك Destructuring مع Rest التالي؟",
    "code": "const [first, ...rest] = [1,2,3];\nrest",
    "options": [
      "3",
      " [1,2]",
      "undefined",
      "[2,3]"
    ],
    "answer": 3,
    "explanation": "نمط Rest يجمع بقية العناصر في مصفوفة جديدة."
  },
  {
    "id": "js-07-029",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "كيف ندمج مصفوفتين دون تعديل أي منهما باستخدام Spread؟",
    "options": [
      "باستخدام a.push(...b)",
      "بكتابة [...a, ...b] لإنشاء مصفوفة جديدة",
      "باستخدام a.splice(b)",
      "باستخدام a.length += b.length"
    ],
    "answer": 1,
    "explanation": "Spread داخل مصفوفة جديدة ينسخ العناصر دون تعديل الأصليتين."
  },
  {
    "id": "js-07-030",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما أثر تمرير Infinity إلى flat()؟",
    "options": [
      "تسطّح مستوى واحداً",
      "ترمي خطأ",
      "تحذف العناصر المتداخلة",
      "تسطّح كل مستويات التداخل مهما عمقت"
    ],
    "answer": 3,
    "explanation": "flat(Infinity) تسطّح التداخل بالكامل."
  },
  {
    "id": "js-07-031",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما الفرق بين flatMap() وmap() ثم flat()؟",
    "options": [
      "flatMap تسطّح كل المستويات",
      "flatMap تدمج الخطوتين وتسطّح مستوى واحداً من نتائج الدالة",
      "map وحدها تسطّح تلقائياً",
      "لا فرق إطلاقاً"
    ],
    "answer": 1,
    "explanation": "flatMap تعادل map متبوعة بـ flat(1) في عملية واحدة."
  },
  {
    "id": "js-07-032",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ماذا تعيد entries() في المصفوفة؟",
    "options": [
      "مصفوفة بالقيم فقط",
      "مكرر Iterator بأزواج [index, value] لكل عنصر",
      "كائناً بالفهارس",
      "سلسلة نصية"
    ],
    "answer": 1,
    "explanation": "entries تتيح التكرار على الفهرس والقيمة معاً."
  },
  {
    "id": "js-07-033",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "هل تعدّل copyWithin() المصفوفة الأصلية؟",
    "options": [
      "لا، تعيد نسخة جديدة",
      "تحذف العناصر المنسوخة من مصدرها",
      "نعم، تنسخ جزءاً من العناصر إلى موضع آخر داخل المصفوفة نفسها",
      "تعمل على السلاسل فقط"
    ],
    "answer": 2,
    "explanation": "copyWithin دالة معدِّلة تعمل داخل المصفوفة ذاتها."
  },
  {
    "id": "js-07-034",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ميزة toSorted() مقارنة بـ sort()؟",
    "options": [
      "أسرع دائماً في كل الحالات",
      "تفرز نصياً فقط",
      "تعيد مصفوفة مرتبة جديدة دون تعديل الأصلية",
      "تحذف العناصر المكررة"
    ],
    "answer": 2,
    "explanation": "toSorted هي النسخة غير المعدِّلة من sort."
  },
  {
    "id": "js-07-035",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ماذا تفعل الدالة with() في المصفوفات؟",
    "options": [
      "تعيد نسخة جديدة مع استبدال عنصر عند فهرس محدد دون تعديل الأصلية",
      "تعدّل العنصر في الأصلية",
      "تحذف عنصراً",
      "تضيف عنصراً في النهاية"
    ],
    "answer": 0,
    "explanation": "with تنشئ نسخة معدّلة عند موضع واحد وتبقي الأصلية كما هي."
  },
  {
    "id": "js-07-036",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما الفرق بين Array.of(3) وArray(3)؟",
    "options": [
      "كلاهما [3]",
      "الأولى [3] والثانية مصفوفة طولها 3 بلا عناصر فعلية",
      "كلاهما طولهما 3 بلا عناصر",
      "الأولى ترمي خطأ"
    ],
    "answer": 1,
    "explanation": "Array بعدد واحد تنشئ طولاً، بينما Array.of تعامله كعنصر."
  },
  {
    "id": "js-07-037",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ماذا يحدث عند استخدام delete على عنصر مصفوفة؟",
    "code": "const a=[1,2,3];\ndelete a[1]",
    "options": [
      "ينقص الطول إلى 2",
      "يبقى الطول 3 ويصبح الموضع فارغاً Hole",
      "تُزاح العناصر لملء الفراغ",
      "يُرمى خطأ"
    ],
    "answer": 1,
    "explanation": "delete تزيل الخاصية دون تغيير length، فينشأ موضع فارغ."
  },
  {
    "id": "js-07-038",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "لماذا تعثر includes() على NaN بينما لا تعثر indexOf()؟",
    "code": "[NaN].includes(NaN); [NaN].indexOf(NaN)",
    "options": [
      "لأن indexOf تعمل على السلاسل فقط",
      "لأن includes تستخدم مقارنة SameValueZero وindexOf تستخدم المساواة الصارمة",
      "لأن NaN غير موجود فعلياً",
      "لأن includes تحوّل NaN إلى صفر"
    ],
    "answer": 1,
    "explanation": "SameValueZero تعتبر NaN مساوية لنفسها، بخلاف ===."
  },
  {
    "id": "js-07-039",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ماذا يحدث عند استدعاء reduce() على مصفوفة فارغة دون قيمة ابتدائية؟",
    "code": "[] .reduce((a,b)=>a+b)",
    "options": [
      "يعيد 0",
      "يُرمى TypeError",
      "يعيد undefined",
      "يعيد مصفوفة فارغة"
    ],
    "answer": 1,
    "explanation": "لا يوجد عنصر أول ليكون المجمّع الابتدائي، فيُرمى خطأ."
  },
  {
    "id": "js-07-040",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "هل يمكن إيقاف forEach() مبكراً باستخدام break؟",
    "options": [
      "نعم، break يوقفها فوراً",
      "نعم، باستخدام return فقط",
      "لا، break لا يعمل داخل دالة الرد Callback في forEach",
      "نعم، باستخدام continue"
    ],
    "answer": 2,
    "explanation": "للتوقف المبكر نستخدم حلقة for...of أو some أو every بحسب الهدف."
  },
  {
    "id": "js-07-041",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج تسلسل map ثم filter التالي؟",
    "code": "[1,2,3].map(x=>x*2).filter(x=>x>2)",
    "options": [
      " [2,4,6]",
      " [1,2,3]",
      "6",
      "[4,6]"
    ],
    "answer": 3,
    "explanation": "تُضاعف العناصر أولاً ثم تُصفّى القيم الأكبر من 2."
  },
  {
    "id": "js-07-042",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما فائدة الوسيط الثاني في Array.from()؟",
    "options": [
      "دالة تحويل تُطبَّق على كل عنصر أثناء إنشاء المصفوفة",
      "تحديد طول المصفوفة",
      "تحديد الفاصل النصي",
      "فرز العناصر"
    ],
    "answer": 0,
    "explanation": "Array.from(source, mapFn) تحوّل العناصر أثناء البناء مثل map."
  },
  {
    "id": "js-07-043",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ماذا تعيد toReversed()؟",
    "options": [
      "تعكس الأصلية نفسها",
      "أول عنصر بعد العكس",
      "نسخة جديدة معكوسة الترتيب دون تعديل الأصلية",
      "مصفوفة مرتبة"
    ],
    "answer": 2,
    "explanation": "toReversed هي النسخة غير المعدِّلة من reverse."
  },
  {
    "id": "js-07-044",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ماذا تعيد toSpliced() مقارنة بـ splice()؟",
    "options": [
      "مصفوفة جديدة بعد الحذف والإضافة دون تعديل الأصلية",
      "العناصر المحذوفة فقط",
      "تعدّل الأصلية وتعيدها",
      "الطول الجديد"
    ],
    "answer": 0,
    "explanation": "toSpliced تنفذ عملية splice على نسخة جديدة."
  },
  {
    "id": "js-07-045",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج إنشاء مصفوفة من سلسلة باستخدام Spread؟",
    "code": "[...'abc']",
    "options": [
      "['a','b','c']",
      "['abc']",
      "'abc'",
      "خطأ TypeError"
    ],
    "answer": 0,
    "explanation": "السلاسل قابلة للتكرار، فيفكك Spread أحرفها إلى عناصر."
  },
  {
    "id": "js-07-046",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "كيف نتحقق أن كل العناصر تحقق شرطاً ونحصل على قيمة منطقية؟",
    "options": [
      "باستخدام map()",
      "باستخدام join()",
      "باستخدام every() مع دالة الشرط",
      "باستخدام length فقط"
    ],
    "answer": 2,
    "explanation": "every تعيد true فقط إذا نجح الشرط على جميع العناصر."
  },
  {
    "id": "js-07-047",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما أثر تمرير دالة مقارنة تعيد قيمة موجبة في sort()؟",
    "options": [
      "يعني حذفهما",
      "يعني تساويهما",
      "يعني عكس المصفوفة كلها",
      "يعني أن العنصر الأول يأتي بعد الثاني في الترتيب"
    ],
    "answer": 3,
    "explanation": "إشارة نتيجة المقارنة تحدد الترتيب النسبي للعنصرين."
  },
  {
    "id": "js-07-048",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "لماذا قد تكون sort() خطرة على مصفوفة مشتركة بين أجزاء التطبيق؟",
    "options": [
      "لأنها تعدّل المصفوفة الأصلية فيتأثر كل من يشاركها بالمرجع",
      "لأنها تحذف العناصر",
      "لأنها تعيد سلسلة",
      "لأنها تعمل مرة واحدة فقط"
    ],
    "answer": 0,
    "explanation": "التعديل في المكان نفسه يظهر لكل المراجع، والحل نسخة أو toSorted."
  },
  {
    "id": "js-07-049",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما ناتج fill() التالي وأثرها؟",
    "code": "const a=[1,2,3];\na.fill(0,1)",
    "options": [
      "تعيد [0,0,0] دون تعديل",
      "تصبح a هي [1,0,0] وتعيد المصفوفة نفسها",
      "تصبح [0,2,3]",
      "تحذف العناصر بعد الفهرس 1"
    ],
    "answer": 1,
    "explanation": "fill تملأ من فهرس البداية حتى النهاية وتعدّل الأصلية."
  },
  {
    "id": "js-07-050",
    "topic": "Arrays",
    "difficulty": "medium",
    "question": "ما الفرق العملي بين findLast() وfind()؟",
    "options": [
      "findLast تعيد فهرساً",
      "find تبحث من النهاية",
      "لا فرق بينهما",
      "findLast تبحث من النهاية وتعيد آخر تطابق، وfind من البداية"
    ],
    "answer": 3,
    "explanation": "اتجاه البحث هو الفرق، وكلاهما يعيد العنصر نفسه."
  },
  {
    "id": "js-07-051",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "هل ترتيب sort() مستقر Stable في JavaScript الحديثة؟",
    "options": [
      "لا، الترتيب عشوائي دائماً",
      "مستقر فقط للأعداد",
      "مستقر فقط دون دالة مقارنة",
      "نعم، العناصر المتساوية بحسب المقارنة تحتفظ بترتيبها الأصلي"
    ],
    "answer": 3,
    "explanation": "منذ ES2019 أصبحت sort مستقرة بحسب المواصفة."
  },
  {
    "id": "js-07-052",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "كيف تتعامل map() مع المواضع الفارغة Holes؟",
    "code": "const a=[1,,3];\na.map(x=>x*2)",
    "options": [
      "تتخطى الموضع الفارغ وتبقيه فارغاً في الناتج",
      "تحوّله إلى NaN",
      "تحوّله إلى undefined محسوب",
      "ترمي خطأ"
    ],
    "answer": 0,
    "explanation": "دوال مثل map وforEach تتخطى المواضع الفارغة غير الموجودة كخصائص."
  },
  {
    "id": "js-07-053",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ماذا يفعل Spread بالمواضع الفارغة عند نسخ مصفوفة؟",
    "code": "const a=[1,,3];\n[...a]",
    "options": [
      "يبقيه فارغاً كما هو",
      "يحذفه فينقص الطول",
      "يرمي خطأ",
      "يحوّل الموضع الفارغ إلى عنصر undefined فعلي"
    ],
    "answer": 3,
    "explanation": "التكرار عبر Iterator يقرأ المواضع الفارغة كـ undefined."
  },
  {
    "id": "js-07-054",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "كيف تتعامل flat() مع المواضع الفارغة؟",
    "code": "[1,,[2,,3]].flat()",
    "options": [
      "تزيل المواضع الفارغة من الناتج",
      "تبقيها كلها",
      "تحوّلها إلى null",
      "ترمي خطأ"
    ],
    "answer": 0,
    "explanation": "flat تتخطى المواضع الفارغة أثناء التسطيح."
  },
  {
    "id": "js-07-055",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما ناتج splice() بفهرس بداية سالب؟",
    "code": "const a=[1,2,3,4];\na.splice(-2,1)",
    "options": [
      "تحذف العنصر الأول",
      "لا تحذف شيئاً",
      "تحذف العنصر 3 وتصبح a هي [1,2,4]",
      "ترمي خطأ"
    ],
    "answer": 2,
    "explanation": "الفهرس السالب في splice يُحسب من نهاية المصفوفة."
  },
  {
    "id": "js-07-056",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ماذا يحدث عند تقليص length يدوياً؟",
    "code": "const a=[1,2,3];\na.length=1",
    "options": [
      "تبقى العناصر مخفية فقط",
      "يُرمى خطأ",
      "يتحول الناتج إلى سلسلة",
      "تُحذف العناصر الزائدة وتصبح a هي [1]"
    ],
    "answer": 3,
    "explanation": "تعيين length أصغر يحذف العناصر الواقعة بعد الطول الجديد."
  },
  {
    "id": "js-07-057",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ماذا يحدث عند زيادة length يدوياً؟",
    "code": "const a=[1];\na.length=3",
    "options": [
      "تُملأ بـ undefined فعلية",
      "تصبح المواضع الجديدة فارغة Holes لا undefined فعلية",
      "تُملأ بأصفار",
      "يُرمى خطأ"
    ],
    "answer": 1,
    "explanation": "زيادة الطول تنشئ مواضع فارغة دون خصائص فعلية."
  },
  {
    "id": "js-07-058",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "أين توضع قيم undefined والمواضع الفارغة بعد sort()؟",
    "options": [
      "في البداية دائماً",
      "تُحذف نهائياً",
      "في نهاية المصفوفة، ولا تُمرَّر إلى دالة المقارنة",
      "تُقارن كأصفار"
    ],
    "answer": 2,
    "explanation": "sort تنقل undefined والمواضع الفارغة إلى النهاية دون مقارنتها."
  },
  {
    "id": "js-07-059",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "لماذا لا تتساوى مصفوفتان متطابقتا المحتوى بـ ===؟",
    "code": "[1,2] === [1,2]",
    "options": [
      "لأن العناصر أعداد",
      "لأن المقارنة بالمرجع Reference لا بالمحتوى",
      "لأن الطول مختلف",
      "لأن === تعمل على السلاسل فقط"
    ],
    "answer": 1,
    "explanation": "كل مصفوفة كائن مستقل، والمساواة تتطلب المرجع نفسه."
  },
  {
    "id": "js-07-060",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما أثر تعديل كائن متداخل بعد نسخ المصفوفة بـ Spread؟",
    "options": [
      "يظهر التعديل في النسختين لأن الكائن المتداخل مشترك بالمرجع",
      "لا يظهر إلا في الأصلية",
      "تُنسخ الكائنات عميقاً تلقائياً",
      "يُرمى خطأ"
    ],
    "answer": 0,
    "explanation": "النسخ السطحي يشارك الكائنات المتداخلة بين النسختين."
  },
  {
    "id": "js-07-061",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ماذا يحدث عند استدعاء with() بفهرس خارج النطاق؟",
    "code": "[1,2].with(5, 9)",
    "options": [
      "تُمدَّد المصفوفة حتى الفهرس 5",
      "تُتجاهل العملية",
      "يُرمى RangeError",
      "يُضاف العنصر في النهاية"
    ],
    "answer": 2,
    "explanation": "with تتطلب فهرساً صالحاً داخل حدود المصفوفة."
  },
  {
    "id": "js-07-062",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "هل تُزار العناصر المضافة أثناء تنفيذ forEach()؟",
    "options": [
      "نعم، تُزار كلها دائماً",
      "نعم، لكن مرة واحدة فقط",
      "يُرمى خطأ",
      "لا، نطاق التكرار يُحدَّد قبل البدء فلا تُزار الإضافات اللاحقة"
    ],
    "answer": 3,
    "explanation": "forEach تحدد الطول الابتدائي، والعناصر المضافة بعده لا تُعالج."
  },
  {
    "id": "js-07-063",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "كيف تتعامل reduce() مع المواضع الفارغة؟",
    "options": [
      "تعاملها كصفر",
      "تتخطاها ولا تستدعي دالة الرد لها",
      "تعاملها كـ undefined محسوب",
      "ترمي خطأ دائماً"
    ],
    "answer": 1,
    "explanation": "reduce تتخطى المواضع غير الموجودة كخصائص."
  },
  {
    "id": "js-07-064",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما ناتج Array.from() على مصفوفة ذات مواضع فارغة؟",
    "code": "Array.from([1,,3])",
    "options": [
      " [1,,3] بموضع فارغ",
      " [1,3]",
      "[1, undefined, 3] بعناصر فعلية",
      "خطأ TypeError"
    ],
    "answer": 2,
    "explanation": "Array.from تقرأ كل فهرس وتنشئ عناصر فعلية بقيمة undefined."
  },
  {
    "id": "js-07-065",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "لماذا قد يعطي فرز كائنات بدالة مقارنة ناقصة نتائج غير متوقعة؟",
    "options": [
      "لأن المقارنة يجب أن تكون متسقة ومتعدية Transitive وإلا فالترتيب غير مضمون",
      "لأن sort لا تعمل مع الكائنات",
      "لأن الكائنات تُحوَّل إلى سلاسل دائماً",
      "لأن الدالة تُستدعى مرة واحدة"
    ],
    "answer": 0,
    "explanation": "دالة مقارنة غير متسقة تنتهك عقد الفرز فيصبح الناتج غير محدد."
  },
  {
    "id": "js-07-066",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما الفرق بين keys() وObject.keys() على مصفوفة ذات مواضع فارغة؟",
    "options": [
      "كلاهما يعيد الفهارس نفسها دائماً",
      "keys() تكرر كل الفهارس بما فيها الفارغة، وObject.keys تعيد الموجودة فقط",
      "keys() تعيد القيم",
      "Object.keys تعيد أعداداً لا سلاسل"
    ],
    "answer": 1,
    "explanation": "مكرر keys يشمل كل مواضع الطول، بينما Object.keys تعدّ الخصائص الموجودة."
  },
  {
    "id": "js-07-067",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ماذا يحدث عند تعيين خاصية غير رقمية على مصفوفة؟",
    "code": "const a=[1,2];\na.note='hi';\na.length",
    "options": [
      "تصبح length تساوي 3",
      "يُرمى خطأ",
      "تبقى length تساوي 2 وتُحفظ note كخاصية عادية",
      "تُحذف note فوراً"
    ],
    "answer": 2,
    "explanation": "المصفوفات كائنات تقبل خصائص إضافية لا تؤثر في length."
  },
  {
    "id": "js-07-068",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "كيف تتصرف includes() مع المواضع الفارغة عند البحث عن undefined؟",
    "code": "const a=[1,,3];\na.includes(undefined)",
    "options": [
      "تعيد false دائماً",
      "ترمي خطأ",
      "تعيد true لأن الموضع الفارغ يُقرأ كـ undefined",
      "تعيد -1"
    ],
    "answer": 2,
    "explanation": "includes تقرأ كل فهرس، والموضع الفارغ يعطي undefined."
  },
  {
    "id": "js-07-069",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "ما أثر تعديل عناصر لاحقة أثناء map() على الناتج؟",
    "options": [
      "تُلتقط نسخة كاملة قبل البدء",
      "يُرمى خطأ",
      "تُتجاهل كل التعديلات",
      "تُقرأ القيم عند زيارة كل فهرس، فيظهر التعديل السابق لزيارته في الناتج"
    ],
    "answer": 3,
    "explanation": "map تقرأ العنصر وقت معالجته، لا نسخة مسبقة من القيم."
  },
  {
    "id": "js-07-070",
    "topic": "Arrays",
    "difficulty": "hard",
    "question": "لماذا لا تصلح مقارنة المصفوفات عبر JSON.stringify دائماً؟",
    "options": [
      "لأنها بطيئة فقط",
      "لأنها حساسة لترتيب الخصائص وتحوّل قيماً مثل undefined وNaN بشكل مضلل",
      "لأنها لا تعمل مع الأعداد",
      "لأنها تعيد كائناً لا سلسلة"
    ],
    "answer": 1,
    "explanation": "التسلسل النصي ليس مساواة بنيوية موثوقة لكل الحالات."
  },
  {
    "id": "js-08-001",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "كيف نصل إلى خاصية اسمها معروف وثابت في كائن؟",
    "code": "const user={name:'Sara'};\nuser.name",
    "options": [
      "باستخدام user[name] دون اقتباس",
      "باستخدام user->name",
      "باستخدام Dot Notation فتعيد 'Sara'",
      "باستخدام user::name"
    ],
    "answer": 2,
    "explanation": "النقطة تصل إلى خاصية باسم ثابت معروف وقت الكتابة."
  },
  {
    "id": "js-08-002",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "متى نحتاج Bracket Notation للوصول إلى خاصية؟",
    "options": [
      "دائماً دون استثناء",
      "عند الوصول إلى الدوال فقط",
      "عندما يكون اسم الخاصية متغيراً أو يحتوي مسافات ورموزاً خاصة",
      "عند حذف خاصية فقط"
    ],
    "answer": 2,
    "explanation": "الأقواس تقيّم تعبيراً ليكون اسم الخاصية، فتناسب الأسماء الديناميكية."
  },
  {
    "id": "js-08-003",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "كيف نضيف خاصية جديدة إلى كائن موجود؟",
    "code": "const o={};\no.age=25",
    "options": [
      "باستخدام o.push('age')",
      "باستخدام o.add(age)",
      "لا يمكن إضافة خصائص بعد الإنشاء",
      "بالتعيين المباشر o.age = 25"
    ],
    "answer": 3,
    "explanation": "الكائنات قابلة للتوسع افتراضياً فيمكن إضافة خصائص بالتعيين."
  },
  {
    "id": "js-08-004",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ماذا يفعل عامل delete على خاصية كائن؟",
    "code": "const o={a:1,b:2};\ndelete o.a",
    "options": [
      "يزيل الخاصية a من الكائن",
      "يجعل قيمتها undefined مع بقائها",
      "يفرّغ الكائن كله",
      "يرمي خطأ دائماً"
    ],
    "answer": 0,
    "explanation": "delete يزيل الخاصية نفسها من الكائن."
  },
  {
    "id": "js-08-005",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ما وظيفة عامل in؟",
    "code": "'name' in {name:'Sara'}",
    "options": [
      "إضافة خاصية جديدة",
      "التحقق من وجود الخاصية في الكائن أو سلسلة البروتوتايب",
      "حذف خاصية",
      "تحويل الكائن إلى مصفوفة"
    ],
    "answer": 1,
    "explanation": "in يعيد true إذا وُجدت الخاصية في الكائن أو ما يرث منه."
  },
  {
    "id": "js-08-006",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ماذا تعيد Object.keys()؟",
    "code": "Object.keys({a:1,b:2})",
    "options": [
      "مصفوفة بأسماء الخصائص ['a','b']",
      "مصفوفة بالقيم [1,2]",
      "أزواج المفتاح والقيمة",
      "عدد الخصائص"
    ],
    "answer": 0,
    "explanation": "Object.keys تعيد أسماء الخصائص الخاصة القابلة للعد."
  },
  {
    "id": "js-08-007",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ماذا تعيد Object.values()؟",
    "code": "Object.values({a:1,b:2})",
    "options": [
      "مصفوفة بالقيم [1,2]",
      "مصفوفة بالأسماء",
      "أزواج المفتاح والقيمة",
      "سلسلة JSON"
    ],
    "answer": 0,
    "explanation": "Object.values تعيد قيم الخصائص الخاصة القابلة للعد."
  },
  {
    "id": "js-08-008",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ماذا تعيد Object.entries()؟",
    "code": "Object.entries({a:1})",
    "options": [
      "مصفوفة أزواج [['a',1]]",
      "كائناً جديداً",
      "مصفوفة بالأسماء فقط",
      "سلسلة نصية"
    ],
    "answer": 0,
    "explanation": "entries تعيد كل خاصية كزوج [key, value]."
  },
  {
    "id": "js-08-009",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ما ناتج تفكيك Destructuring التالي؟",
    "code": "const {name} = {name:'Sara', age:25};\nname",
    "options": [
      "الكائن كله",
      "undefined",
      "'Sara'",
      "25"
    ],
    "answer": 2,
    "explanation": "التفكيك يستخرج قيمة الخاصية name في متغير بالاسم نفسه."
  },
  {
    "id": "js-08-010",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "كيف نعيد تسمية خاصية أثناء التفكيك؟",
    "options": [
      "بكتابة const {name as userName} = obj",
      "بكتابة const {userName = name} = obj",
      "بكتابة const {name: userName} = obj",
      "لا يمكن إعادة التسمية"
    ],
    "answer": 2,
    "explanation": "الصيغة property: newName تستخرج الخاصية في متغير باسم مختلف."
  },
  {
    "id": "js-08-011",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "متى تُستخدم القيمة الافتراضية في تفكيك الكائنات؟",
    "code": "const {role='user'} = {};\nrole",
    "options": [
      "عندما تكون null فقط",
      "دائماً متجاهلة القيمة الفعلية",
      "عندما تكون قيمة الخاصية undefined فيُستخدم 'user'",
      "عند غياب الكائن كله"
    ],
    "answer": 2,
    "explanation": "القيمة الافتراضية في التفكيك تعمل عند undefined تحديداً."
  },
  {
    "id": "js-08-012",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ما وظيفة Optional Chaining بالصيغة ?.؟",
    "code": "user?.address?.city",
    "options": [
      "الوصول الآمن دون خطأ إذا كانت قيمة وسيطة null أو undefined",
      "تحويل القيمة إلى سلسلة",
      "حذف الخاصية إن وُجدت",
      "إنشاء خصائص مفقودة"
    ],
    "answer": 0,
    "explanation": "?. توقف التقييم وتعيد undefined عند قيمة خالية بدل رمي خطأ."
  },
  {
    "id": "js-08-013",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ما اختصار Shorthand Property في تعريف الكائن؟",
    "code": "const name='Sara';\nconst o={name};",
    "options": [
      "ينشئ خاصية اسمها فارغ",
      "ينسخ الكائن",
      "ينشئ خاصية name قيمتها قيمة المتغير name",
      "يحذف المتغير"
    ],
    "answer": 2,
    "explanation": "عند تطابق اسم الخاصية والمتغير يكفي كتابة الاسم مرة واحدة."
  },
  {
    "id": "js-08-014",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ما فائدة Computed Property Name؟",
    "code": "const key='age';\nconst o={[key]:25};",
    "options": [
      "حساب قيمة الخاصية فقط",
      "استخدام قيمة متغير كاسم خاصية عند إنشاء الكائن",
      "حذف خاصية ديناميكية",
      "فرز الخصائص"
    ],
    "answer": 1,
    "explanation": "الأقواس المعقوفة داخل التعريف تقيّم التعبير ليكون اسم الخاصية."
  },
  {
    "id": "js-08-015",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ماذا يفعل Object.freeze()؟",
    "options": [
      "يحذف كل الخصائص",
      "يحوّل الكائن إلى سلسلة",
      "يمنع قراءة الخصائص",
      "يمنع إضافة الخصائص أو حذفها أو تعديل قيمها في المستوى الأول"
    ],
    "answer": 3,
    "explanation": "freeze يجعل الكائن غير قابل للتعديل سطحياً."
  },
  {
    "id": "js-08-016",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ما ناتج JSON.stringify() على كائن بسيط؟",
    "code": "JSON.stringify({a:1})",
    "options": [
      "الكائن نفسه",
      "مصفوفة ['a',1]",
      "undefined",
      "السلسلة '{\"a\":1}'"
    ],
    "answer": 3,
    "explanation": "stringify تحوّل الكائن إلى نص JSON."
  },
  {
    "id": "js-08-017",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ماذا تفعل JSON.parse()؟",
    "options": [
      "تحوّل الكائن إلى نص",
      "تتحقق من وجود خاصية",
      "تحوّل نص JSON الصالح إلى قيمة JavaScript",
      "تنسخ الكائن عميقاً دائماً"
    ],
    "answer": 2,
    "explanation": "parse هي العملية العكسية لـ stringify."
  },
  {
    "id": "js-08-018",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "ماذا يحدث عند تعيين كائن إلى متغير آخر؟",
    "code": "const a={x:1};\nconst b=a;\nb.x=2;\na.x",
    "options": [
      "يعيد 1 لأن النسخ مستقل",
      "يعيد 2 لأن a وb يشيران إلى الكائن نفسه",
      "يُرمى خطأ",
      "يعيد undefined"
    ],
    "answer": 1,
    "explanation": "تعيين الكائنات ينسخ المرجع لا المحتوى."
  },
  {
    "id": "js-08-019",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "أي تعبير يتحقق أن الخاصية موجودة في الكائن نفسه لا موروثة من سلسلة النموذج؟",
    "options": [
      "\"toString\" in user",
      "Object.hasOwn(user, \"name\")",
      "user.hasOwnProperty === true",
      "\"name\" in Object.prototype"
    ],
    "answer": 1,
    "explanation": "Object.hasOwn تتحقق من الخصائص الذاتية فقط، بينما عامل in يبحث أيضاً في سلسلة النموذج الأولي.",
    "code": "const user = { name: \"Sara\" };"
  },
  {
    "id": "js-08-020",
    "topic": "Objects",
    "difficulty": "easy",
    "question": "كيف نتحقق أن خاصية موجودة في الكائن نفسه لا موروثة؟",
    "options": [
      "باستخدام عامل in فقط",
      "باستخدام Object.hasOwn(obj, 'prop')",
      "باستخدام typeof",
      "بمقارنة القيمة بـ null"
    ],
    "answer": 1,
    "explanation": "Object.hasOwn تتحقق من الخصائص الخاصة Own دون سلسلة البروتوتايب."
  },
  {
    "id": "js-08-021",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "هل يعدّل Object.assign() الهدف Target؟",
    "code": "const t={a:1};\nObject.assign(t,{b:2})",
    "options": [
      "لا، يعيد نسخة جديدة دائماً",
      "يعدّل المصدر فقط",
      "يحذف خصائص الهدف",
      "نعم، يضيف إلى t نفسه ويعيده"
    ],
    "answer": 3,
    "explanation": "assign ينسخ الخصائص إلى الهدف المعدَّل ويعيد المرجع نفسه."
  },
  {
    "id": "js-08-022",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "لماذا نسخة الكائن بـ Spread سطحية؟",
    "options": [
      "لأنها تنسخ خاصية واحدة",
      "لأنها لا تنسخ القيم البدائية",
      "لأن الكائنات المتداخلة تبقى مشتركة بالمرجع",
      "لأنها تحذف الدوال"
    ],
    "answer": 2,
    "explanation": "Spread ينسخ الخصائص العليا فقط ولا يستنسخ المتداخلة."
  },
  {
    "id": "js-08-023",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ما دور Getter في الكائن؟",
    "options": [
      "دالة لحذف الخاصية",
      "دالة تُستدعى عند قراءة الخاصية وكأنها قيمة عادية",
      "خاصية لا يمكن قراءتها",
      "طريقة لفرز الخصائص"
    ],
    "answer": 1,
    "explanation": "Getter يسمح بحساب القيمة ديناميكياً عند كل قراءة."
  },
  {
    "id": "js-08-024",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ما دور Setter في الكائن؟",
    "options": [
      "دالة لقراءة الخاصية فقط",
      "حذف الخاصية عند التعيين",
      "تحويل الكائن إلى مصفوفة",
      "دالة تُستدعى عند تعيين قيمة للخاصية للتحقق أو المعالجة"
    ],
    "answer": 3,
    "explanation": "Setter يعترض التعيين فيمكنه التحقق من القيمة قبل حفظها."
  },
  {
    "id": "js-08-025",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ما القيم الافتراضية لسمات خاصية تُعرَّف بـ Object.defineProperty()؟",
    "options": [
      "كلها true كما في التعيين العادي",
      "writable فقط true",
      "enumerable فقط true",
      "writable وenumerable وconfigurable كلها false ما لم تُذكر"
    ],
    "answer": 3,
    "explanation": "defineProperty تجعل السمات false افتراضياً بخلاف الإنشاء العادي."
  },
  {
    "id": "js-08-026",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ماذا تعيد Object.getOwnPropertyDescriptor()؟",
    "options": [
      "قيمة الخاصية فقط",
      "كائناً يصف سمات الخاصية مثل writable وenumerable وconfigurable",
      "مصفوفة بكل الخصائص",
      "سلسلة JSON"
    ],
    "answer": 1,
    "explanation": "الوصف Descriptor يكشف إعدادات الخاصية الداخلية."
  },
  {
    "id": "js-08-027",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ما المقصود بسلسلة البروتوتايب Prototype Chain؟",
    "options": [
      "قائمة بكل الكائنات في البرنامج",
      "ترتيب خصائص الكائن",
      "نسخ الخصائص عند الإنشاء",
      "بحث المحرك عن الخاصية في الكائن ثم في بروتوتايبه تباعاً حتى null"
    ],
    "answer": 3,
    "explanation": "الوراثة في JavaScript تتم عبر سلسلة مراجع البروتوتايب."
  },
  {
    "id": "js-08-028",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ما ميزة Object.create(null)؟",
    "options": [
      "ينشئ كائناً مجمداً",
      "ينشئ مصفوفة فارغة",
      "ينشئ كائناً بلا بروتوتايب فلا يرث خصائص مثل toString",
      "يحذف كل الخصائص الموروثة من Object نفسه"
    ],
    "answer": 2,
    "explanation": "الكائن بلا بروتوتايب مناسب كقاموس نقي للمفاتيح."
  },
  {
    "id": "js-08-029",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ما الفرق بين in وObject.hasOwn()؟",
    "options": [
      "hasOwn تشمل الموروثة، وin لا",
      "لا فرق بينهما",
      "in تشمل الخصائص الموروثة، وhasOwn تقتصر على الخاصة",
      "in تعمل على المصفوفات فقط"
    ],
    "answer": 2,
    "explanation": "الفرق هو نطاق البحث: السلسلة كاملة مقابل الكائن نفسه."
  },
  {
    "id": "js-08-030",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ماذا تفعل Object.fromEntries()؟",
    "options": [
      "تحوّل أزواج [key, value] إلى كائن",
      "تحوّل الكائن إلى أزواج",
      "تفرز الخصائص",
      "تحذف الخصائص المكررة من مصفوفة"
    ],
    "answer": 0,
    "explanation": "fromEntries هي العملية العكسية لـ Object.entries."
  },
  {
    "id": "js-08-031",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "هل يجمّد Object.freeze() الكائنات المتداخلة أيضاً؟",
    "options": [
      "نعم، يجمّد كل المستويات",
      "يجمّد المستوى الثاني فقط",
      "لا، التجميد سطحي والمتداخلة تبقى قابلة للتعديل ما لم تُجمَّد بنفسها",
      "يحذف المتداخلة"
    ],
    "answer": 2,
    "explanation": "freeze يعمل على خصائص المستوى الأول فقط."
  },
  {
    "id": "js-08-032",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ما الفرق بين Object.seal() وObject.freeze()؟",
    "options": [
      "freeze يسمح بالإضافة",
      "seal يمنع القراءة",
      "seal يمنع الإضافة والحذف لكن يسمح بتعديل القيم، وfreeze يمنع التعديل أيضاً",
      "لا فرق بينهما"
    ],
    "answer": 2,
    "explanation": "seal أخف قيداً من freeze لأنه يبقي القيم قابلة للكتابة."
  },
  {
    "id": "js-08-033",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ماذا يسمح Object.preventExtensions() بعد تطبيقه؟",
    "options": [
      "إضافة خصائص فقط",
      "تعديل الخصائص الموجودة وحذفها، دون إضافة خصائص جديدة",
      "لا شيء إطلاقاً",
      "قراءة الخصائص فقط"
    ],
    "answer": 1,
    "explanation": "preventExtensions يمنع الإضافة فقط ويبقي الحذف والتعديل."
  },
  {
    "id": "js-08-034",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ما الفرق بين ?? و|| عند التعامل مع القيم الافتراضية؟",
    "options": [
      "لا فرق بينهما",
      "|| تعمل مع null فقط",
      "?? تعمل مع null وundefined فقط، و|| تعمل مع كل القيم Falsy مثل 0 و''",
      "?? تحوّل القيمة إلى Boolean"
    ],
    "answer": 2,
    "explanation": "Nullish Coalescing أدق عندما تكون 0 أو '' قيماً صالحة."
  },
  {
    "id": "js-08-035",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ماذا يجمع نمط Rest في تفكيك الكائنات؟",
    "code": "const {a, ...rest}={a:1,b:2,c:3};\nrest",
    "options": [
      "القيم فقط في مصفوفة",
      "الخاصية a وحدها",
      "undefined",
      "بقية الخصائص في كائن جديد {b:2,c:3}"
    ],
    "answer": 3,
    "explanation": "Rest في التفكيك يجمع الخصائص المتبقية في كائن جديد."
  },
  {
    "id": "js-08-036",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "لماذا تُستخدم مفاتيح Symbol في الكائنات؟",
    "options": [
      "لإنشاء مفاتيح فريدة لا تتصادم مع أسماء الخصائص النصية",
      "لجعل الخاصية قابلة للعد دائماً",
      "لتحويل الكائن إلى مصفوفة",
      "لجعل القيمة ثابتة"
    ],
    "answer": 0,
    "explanation": "كل Symbol فريد، فيصلح لمفاتيح خاصة لا تتعارض مع غيرها."
  },
  {
    "id": "js-08-037",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ماذا يحدث لقيمة this عند استخراج دالة من كائن واستدعائها منفردة؟",
    "code": "const o={x:1,get(){return this.x}};\nconst f=o.get;\nf()",
    "options": [
      "لا تعود this تشير إلى o فقد تكون undefined في الوضع الصارم",
      "تبقى تشير إلى o دائماً",
      "تشير إلى الدالة نفسها",
      "يُرمى خطأ عند الاستخراج"
    ],
    "answer": 0,
    "explanation": "this تُحدَّد بطريقة الاستدعاء لا بمكان تعريف الدالة العادية."
  },
  {
    "id": "js-08-038",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "كيف تختلف الدالة السهمية Arrow Function في التعامل مع this؟",
    "options": [
      "تملك this خاصة دائماً",
      "this فيها تشير إلى الكائن الحاوي دائماً",
      "لا يمكن استخدامها كطريقة Method أبداً",
      "تلتقط this من النطاق المحيط بها وقت التعريف ولا تملك this خاصة"
    ],
    "answer": 3,
    "explanation": "الدوال السهمية ترث this معجمياً Lexically من محيطها."
  },
  {
    "id": "js-08-039",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ما ترتيب مفاتيح الكائن عند التكرار عليها؟",
    "options": [
      "بترتيب الإدخال دائماً دون استثناء",
      "أبجدياً دائماً",
      "عشوائياً",
      "المفاتيح العددية الصحيحة تصاعدياً أولاً، ثم النصية بترتيب الإدخال، ثم Symbol"
    ],
    "answer": 3,
    "explanation": "المواصفة تحدد ترتيباً خاصاً للمفاتيح الشبيهة بالفهارس."
  },
  {
    "id": "js-08-040",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ماذا يفعل JSON.stringify() بقيم undefined والدوال داخل كائن؟",
    "options": [
      "يحذف الخصائص ذات هذه القيم من الناتج",
      "يحوّلها إلى null",
      "يحوّلها إلى سلاسل",
      "يرمي خطأ دائماً"
    ],
    "answer": 0,
    "explanation": "خصائص undefined والدوال وSymbol تُستبعد من JSON للكائنات."
  },
  {
    "id": "js-08-041",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ما دور دالة toJSON() في كائن؟",
    "options": [
      "تحذف الكائن بعد التسلسل",
      "تحوّل الكائن إلى مصفوفة",
      "تمنع التسلسل نهائياً",
      "تحدد التمثيل الذي يستخدمه JSON.stringify عند تسلسل الكائن"
    ],
    "answer": 3,
    "explanation": "إن وُجدت toJSON استدعاها stringify وأخذ ناتجها."
  },
  {
    "id": "js-08-042",
    "topic": "Objects",
    "difficulty": "medium",
    "question": "ما الفرق بين Object.is() وعامل ===؟",
    "options": [
      "لا فرق بينهما إطلاقاً",
      "Object.is تميّز بين 0 و-0 وتعتبر NaN مساوية لنفسها",
      "Object.is تقارن المحتوى عميقاً",
      "=== تميّز بين 0 و-0"
    ],
    "answer": 1,
    "explanation": "Object.is أدق في حالتي الصفر الموقّع وNaN."
  },
  {
    "id": "js-08-043",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ماذا يمنع جعل configurable تساوي false؟",
    "options": [
      "حذف الخاصية وتغيير سماتها أو تحويلها بين بيانات ووصول",
      "قراءة قيمة الخاصية",
      "تعديل القيمة دائماً",
      "عدّ الخاصية في الحلقات"
    ],
    "answer": 0,
    "explanation": "configurable false تقفل تعريف الخاصية وحذفها."
  },
  {
    "id": "js-08-044",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ماذا يحدث عند التعيين لخاصية writable تساوي false في الوضع الصارم Strict Mode؟",
    "options": [
      "يُتجاهل التعيين بصمت",
      "تُحذف الخاصية",
      "تتغير القيمة رغم ذلك",
      "يُرمى TypeError"
    ],
    "answer": 3,
    "explanation": "في الوضع الصارم يفشل التعيين بصوت عالٍ، وفي غيره يُتجاهل بصمت."
  },
  {
    "id": "js-08-045",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ماذا يحدث عند التعيين لخاصية لها Getter دون Setter في الوضع الصارم؟",
    "options": [
      "يُنشأ Setter تلقائياً",
      "يُرمى TypeError لأن الخاصية للقراءة فقط فعلياً",
      "تُحذف الخاصية",
      "تُحفظ القيمة في خاصية جديدة"
    ],
    "answer": 1,
    "explanation": "غياب Setter يجعل التعيين غير مسموح في الوضع الصارم."
  },
  {
    "id": "js-08-046",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ما أثر Object.freeze() على سمات الخصائص؟",
    "options": [
      "يجعل enumerable false",
      "يجعل configurable false وwritable false لخصائص البيانات",
      "يحذف Getter وSetter",
      "يجعل كل السمات true"
    ],
    "answer": 1,
    "explanation": "التجميد يقفل السمات إضافة إلى منع الإضافة والحذف."
  },
  {
    "id": "js-08-047",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ما الفرق بين كتابة __proto__ في تعريف كائن وكخاصية محسوبة؟",
    "options": [
      "كلاهما يعيّن البروتوتايب",
      "في التعريف العادي تعيّن البروتوتايب، وبصيغة ['__proto__'] تنشئ خاصية عادية",
      "كلاهما ينشئ خاصية عادية",
      "كلاهما يرمي خطأ"
    ],
    "answer": 1,
    "explanation": "الصيغة الحرفية __proto__ لها معنى خاص، والمحسوبة تتجاوزه."
  },
  {
    "id": "js-08-048",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ماذا تعيد Reflect.ownKeys() مقارنة بـ Object.keys()؟",
    "options": [
      "المفاتيح النصية القابلة للعد فقط",
      "كل المفاتيح الخاصة بما فيها Symbol وغير القابلة للعد",
      "القيم فقط",
      "المفاتيح الموروثة أيضاً"
    ],
    "answer": 1,
    "explanation": "Reflect.ownKeys أشمل من Object.keys في نوع المفاتيح وعدّها."
  },
  {
    "id": "js-08-049",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "كيف نحصل على مفاتيح Symbol الخاصة بكائن؟",
    "options": [
      "باستخدام Object.keys()",
      "باستخدام Object.getOwnPropertySymbols()",
      "باستخدام حلقة for...in",
      "باستخدام JSON.stringify()"
    ],
    "answer": 1,
    "explanation": "مفاتيح Symbol لا تظهر في Object.keys وتحتاج دالتها الخاصة."
  },
  {
    "id": "js-08-050",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ما دور Proxy في التعامل مع الكائنات؟",
    "options": [
      "اعتراض عمليات مثل القراءة والكتابة والحذف عبر Traps للتحكم فيها",
      "نسخ الكائن عميقاً",
      "تجميد الكائن",
      "تحويل الكائن إلى مصفوفة"
    ],
    "answer": 0,
    "explanation": "Proxy يلف الكائن ويعترض العمليات الأساسية عليه."
  },
  {
    "id": "js-08-051",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "لماذا يُعد structuredClone() أفضل من JSON للنسخ العميق في حالات كثيرة؟",
    "options": [
      "لأنه أسرع دائماً في كل الحالات",
      "لأنه ينسخ الدوال أيضاً",
      "لأنه يعمل دون ذاكرة",
      "لأنه يدعم أنواعاً مثل Date وMap وSet ويحافظ عليها، بينما JSON يفقدها"
    ],
    "answer": 3,
    "explanation": "structuredClone يحافظ على أنواع مدمجة لا يمثلها JSON بأمانة."
  },
  {
    "id": "js-08-052",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ما قيد مفاتيح WeakMap؟",
    "options": [
      "يجب أن تكون كائنات أو رموزاً مسجلة، ولا تمنع جمعها من الذاكرة Garbage Collection",
      "يجب أن تكون سلاسل فقط",
      "يجب أن تكون أعداداً",
      "لا يمكن حذف مفاتيحها"
    ],
    "answer": 0,
    "explanation": "WeakMap تربط البيانات بالكائنات دون إبقائها حية في الذاكرة."
  },
  {
    "id": "js-08-053",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ما ميزة Map على الكائن العادي كمخزن مفاتيح وقيم؟",
    "options": [
      "مفاتيحها سلاسل فقط",
      "تقبل مفاتيح من أي نوع وتحافظ على ترتيب الإدخال وتعرف حجمها بـ size",
      "لا يمكن التكرار عليها",
      "حجمها غير معروف"
    ],
    "answer": 1,
    "explanation": "Map مصممة للقواميس بمفاتيح متنوعة وترتيب مضمون."
  },
  {
    "id": "js-08-054",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "هل الحقول الخاصة #private في الأصناف Class خصائص عادية؟",
    "options": [
      "نعم، تظهر في Object.keys",
      "نعم، يمكن الوصول إليها بالأقواس",
      "لا، هي أسماء خاصة لا تظهر كمفاتيح ولا يمكن الوصول إليها من خارج الصنف",
      "هي مجرد اتفاق تسمية"
    ],
    "answer": 2,
    "explanation": "الحقول الخاصة آلية لغة حقيقية للخصوصية لا مجرد اصطلاح."
  },
  {
    "id": "js-08-055",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "هل دوال البروتوتايب في Class قابلة للعد Enumerable؟",
    "options": [
      "نعم، تظهر في for...in",
      "لا، دوال الصنف على البروتوتايب غير قابلة للعد افتراضياً",
      "نعم، تظهر في Object.keys",
      "قابلة للعد عند الوراثة فقط"
    ],
    "answer": 1,
    "explanation": "تعريف الصنف يجعل دواله غير قابلة للعد بخلاف التعيين اليدوي."
  },
  {
    "id": "js-08-056",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ماذا تعيد Object.isFrozen() على قيمة بدائية؟",
    "code": "Object.isFrozen(42)",
    "options": [
      "true لأن القيم البدائية تُعد مجمدة فعلياً",
      "false دائماً",
      "خطأ TypeError",
      "undefined"
    ],
    "answer": 0,
    "explanation": "القيم البدائية غير قابلة للتعديل فتُعد مجمدة بحسب المواصفة."
  },
  {
    "id": "js-08-057",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ما الفرق بين Object.assign() وObject.defineProperties() عند وجود Setter؟",
    "options": [
      "assign يستدعي Setter في الهدف، وdefineProperties يعرّف الخاصية مباشرة دون استدعائه",
      "كلاهما يستدعي Setter",
      "defineProperties يستدعي Setter وassign لا",
      "كلاهما يتجاهل Setter"
    ],
    "answer": 0,
    "explanation": "assign يعمل بمنطق التعيين Set، والتعريف المباشر يتجاوز Setter."
  },
  {
    "id": "js-08-058",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "كيف يتعامل Spread مع Getter في الكائن المصدر؟",
    "options": [
      "يستدعي Getter ويأخذ قيمته كخاصية بيانات عادية في النسخة",
      "ينسخ Getter نفسه كما هو",
      "يتجاهل الخاصية",
      "يرمي خطأ"
    ],
    "answer": 0,
    "explanation": "Spread يقرأ القيم فيحوّل خصائص الوصول إلى قيم ثابتة في النسخة."
  },
  {
    "id": "js-08-059",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "لماذا قد يسبب دمج كائنات من مدخلات غير موثوقة بـ Object.assign خطر Prototype Pollution؟",
    "options": [
      "لأن assign بطيء",
      "لأنه يحذف الخصائص",
      "لأنه يحوّل القيم إلى سلاسل",
      "لأن مفاتيح مثل __proto__ قد تعدّل بروتوتايب الكائنات إذا لم تُنقَّ المدخلات"
    ],
    "answer": 3,
    "explanation": "التلاعب بالبروتوتايب عبر مفاتيح خاصة خطر أمني يجب التحقق منه."
  },
  {
    "id": "js-08-060",
    "topic": "Objects",
    "difficulty": "hard",
    "question": "ماذا يحدث عند محاولة إعادة تعريف خاصية configurable تساوي false بـ defineProperty؟",
    "options": [
      "ينجح التغيير دائماً",
      "تُحذف الخاصية",
      "يُرمى TypeError عند محاولة تغيير سماتها",
      "يُتجاهل بصمت في كل الأوضاع"
    ],
    "answer": 2,
    "explanation": "قفل configurable يمنع إعادة التعريف ويرمي خطأ عند المحاولة."
  },
  {
    "id": "js-09-001",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما ناتج استدعاء الدالة التالية؟",
    "code": "function greet(name){return 'Hi '+name;} console.log(greet('Sara'));",
    "options": [
      "Hi Sara",
      "Hi undefined",
      "greet Sara",
      "خطأ لأن الدالة لا تطبع"
    ],
    "answer": 0,
    "explanation": "return تعيد النص المدمج مع قيمة المعامل name."
  },
  {
    "id": "js-09-002",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "أي وصف أدق لـ function declaration؟",
    "options": [
      "لا يمكن استدعاؤها إلا بعد تعريفها دائماً",
      "تُعرّف دالة باسم ويمكن استدعاؤها قبل موضع تعريفها في نفس النطاق بسبب hoisting",
      "هي قيمة لا يمكن تمريرها لدالة أخرى",
      "لا تقبل معاملات"
    ],
    "answer": 1,
    "explanation": "إعلان الدالة يُرفع كاملاً إلى بداية نطاقه."
  },
  {
    "id": "js-09-003",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما ناتج typeof لدالة مجهولة الاسم؟",
    "code": "console.log(typeof function(){});",
    "options": [
      "object",
      "undefined",
      "function",
      "Function"
    ],
    "answer": 2,
    "explanation": "عامل typeof يعيد 'function' للدوال."
  },
  {
    "id": "js-09-004",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما قيمة x؟",
    "code": "const add=(a,b)=>a+b; const x=add(2,3);",
    "options": [
      "23",
      "undefined",
      "الدالة نفسها",
      "5"
    ],
    "answer": 3,
    "explanation": "جسم arrow function المختصر يعيد ناتج التعبير ضمنياً."
  },
  {
    "id": "js-09-005",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "متى تُستخدم القيمة الافتراضية للمعامل؟",
    "code": "function f(a=10){return a;} console.log(f());",
    "options": [
      "عند غياب الوسيط أو تمرير undefined",
      "عند تمرير null فقط",
      "عند تمرير 0 فقط",
      "دائماً وتتجاهل الوسيط"
    ],
    "answer": 0,
    "explanation": "القيمة الافتراضية تعمل عند غياب الوسيط أو كونه undefined."
  },
  {
    "id": "js-09-006",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما ناتج f(5)؟",
    "code": "function f(a=10){return a;} console.log(f(5));",
    "options": [
      "10",
      "5",
      "undefined",
      "NaN"
    ],
    "answer": 1,
    "explanation": "الوسيط الممرر يسبق القيمة الافتراضية."
  },
  {
    "id": "js-09-007",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما نوع rest parameter داخل الدالة؟",
    "code": "function sum(...nums){return nums;} console.log(Array.isArray(sum(1,2)));",
    "options": [
      "arguments object",
      "string",
      "Array حقيقية",
      "Set"
    ],
    "answer": 2,
    "explanation": "rest parameter يجمع الوسائط المتبقية في Array."
  },
  {
    "id": "js-09-008",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما ناتج جمع rest parameters باستخدام reduce؟",
    "code": "function sum(...n){return n.reduce((a,b)=>a+b,0);} console.log(sum(1,2,3));",
    "options": [
      "123",
      "undefined",
      "[1,2,3]",
      "6"
    ],
    "answer": 3,
    "explanation": "reduce تجمع عناصر المصفوفة بدءاً من 0."
  },
  {
    "id": "js-09-009",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما المقصود بـ callback function؟",
    "options": [
      "دالة تُمرَّر وسيطاً لتُستدعى لاحقاً من دالة أخرى",
      "دالة تستدعي نفسها",
      "دالة بلا اسم حتماً",
      "دالة تعيد دالة حتماً"
    ],
    "answer": 0,
    "explanation": "callback تُسلَّم كقيمة وتستدعيها الجهة المستقبِلة."
  },
  {
    "id": "js-09-010",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما المقصود بـ higher-order function؟",
    "options": [
      "دالة فيها معاملات كثيرة",
      "دالة تقبل دالة وسيطاً أو تعيد دالة",
      "دالة داخل class",
      "دالة سريعة التنفيذ"
    ],
    "answer": 1,
    "explanation": "هذا هو تعريف الدالة عالية الرتبة."
  },
  {
    "id": "js-09-011",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما ناتج استدعاء arrow function تعيد ثابتاً؟",
    "code": "const f=()=>42; console.log(f());",
    "options": [
      "undefined",
      "()=>42",
      "42",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "استدعاء f ينفذ جسمها ويعيد 42."
  },
  {
    "id": "js-09-012",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ماذا تعيد دالة بلا return صريح؟",
    "code": "function f(){let x=1;} console.log(f());",
    "options": [
      "null",
      "1",
      "0",
      "undefined"
    ],
    "answer": 3,
    "explanation": "غياب return يعني إعادة undefined."
  },
  {
    "id": "js-09-013",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما ناتج closure تعيد متغيراً من الدالة الخارجية؟",
    "code": "function outer(){let x=5; return ()=>x;} console.log(outer()());",
    "options": [
      "5",
      "undefined",
      "خطأ لأن x محلية",
      "الدالة الداخلية"
    ],
    "answer": 0,
    "explanation": "الدالة الداخلية closure تحتفظ ببيئة x المعجمية."
  },
  {
    "id": "js-09-014",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما المقصود بـ closure؟",
    "options": [
      "نسخة من كود الدالة",
      "دالة مع احتفاظها بالوصول إلى متغيرات نطاقها المعجمي حتى بعد انتهاء الدالة الخارجية",
      "دالة مغلقة لا تقبل وسائط",
      "كائن يخزن النتائج فقط"
    ],
    "answer": 1,
    "explanation": "closure يجمع الدالة وبيئتها المعجمية."
  },
  {
    "id": "js-09-015",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما ناتج العداد؟",
    "code": "function make(){let c=0; return ()=>++c;} const inc=make(); inc(); console.log(inc());",
    "options": [
      "1",
      "0",
      "2",
      "undefined"
    ],
    "answer": 2,
    "explanation": "كل استدعاء يزيد نفس c المحفوظة في closure."
  },
  {
    "id": "js-09-016",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "هل تتشارك نسختا عداد منفصلتان نفس المتغير؟",
    "code": "function make(){let c=0;return()=>++c;} const a=make(),b=make(); a();a(); console.log(b());",
    "options": [
      "نعم، الناتج 3",
      "نعم، الناتج 2",
      "لا، الناتج 0",
      "لا، الناتج 1 لأن لكل استدعاء make بيئة مستقلة"
    ],
    "answer": 3,
    "explanation": "كل تنفيذ للدالة الخارجية ينشئ بيئة معجمية جديدة."
  },
  {
    "id": "js-09-017",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما ناتج IIFE التالية؟",
    "code": "console.log((function(){return 7;})());",
    "options": [
      "7",
      "الدالة نفسها",
      "undefined",
      "خطأ صياغة"
    ],
    "answer": 0,
    "explanation": "الأقواس الأخيرة تستدعي الدالة فوراً."
  },
  {
    "id": "js-09-018",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "أي عبارة صحيحة عن arrow function؟",
    "options": [
      "لها prototype خاص قابل للإنشاء بـ new",
      "ليس لها this أو arguments خاصة بها",
      "تُرفع كإعلان دالة",
      "لا يمكن أن تعيد قيمة"
    ],
    "answer": 1,
    "explanation": "arrow function تلتقط this وarguments من النطاق المحيط."
  },
  {
    "id": "js-09-019",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما ناتج method تقرأ this.v من كائنها؟",
    "code": "const obj={v:3, get(){return this.v;}}; console.log(obj.get());",
    "options": [
      "undefined",
      "NaN",
      "3",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "استدعاء method عبر obj يجعل this تشير إلى obj."
  },
  {
    "id": "js-09-020",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما دور return في دالة؟",
    "options": [
      "طباعة قيمة فقط",
      "إعادة تشغيل الدالة",
      "تعريف متغير عام",
      "إنهاء تنفيذ الدالة وإعادة قيمة للمستدعي"
    ],
    "answer": 3,
    "explanation": "return ينهي التنفيذ ويمرر القيمة."
  },
  {
    "id": "js-09-021",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما ناتج تمرير دالة دون استدعائها؟",
    "code": "function hi(){return 'hi';} const f=hi; console.log(typeof f);",
    "options": [
      "function",
      "string",
      "undefined",
      "hi"
    ],
    "answer": 0,
    "explanation": "hi دون أقواس مرجع للدالة لا نتيجة استدعائها."
  },
  {
    "id": "js-09-022",
    "topic": "Functions and closures",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين parameter وargument؟",
    "options": [
      "لا فرق إطلاقاً",
      "parameter اسم في التعريف وargument قيمة عند الاستدعاء",
      "parameter قيمة وargument اسم",
      "كلاهما نوع بيانات"
    ],
    "answer": 1,
    "explanation": "التعريف يستقبل بأسماء، والاستدعاء يمرر قيماً."
  },
  {
    "id": "js-09-023",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج استدعاء function declaration قبل موضعها؟",
    "code": "console.log(f()); function f(){return 'ok';}",
    "options": [
      "ReferenceError",
      "undefined",
      "ok",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "function declaration مرفوعة بالكامل."
  },
  {
    "id": "js-09-024",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما قيمة var تحمل function expression قبل الإسناد؟",
    "code": "console.log(f); var f=function(){return 1;};",
    "options": [
      "الدالة",
      "ReferenceError",
      "1",
      "undefined"
    ],
    "answer": 3,
    "explanation": "var تُرفع بقيمة undefined، والإسناد يحدث لاحقاً."
  },
  {
    "id": "js-09-025",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج named function expression تحسب factorial؟",
    "code": "const f=function fact(n){return n<=1?1:n*fact(n-1);}; console.log(f(4));",
    "options": [
      "24",
      "12",
      "4",
      "ReferenceError"
    ],
    "answer": 0,
    "explanation": "اسم fact متاح داخل جسم الدالة للاستدعاء الذاتي."
  },
  {
    "id": "js-09-026",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "لماذا يفشل استدعاء arrow function قبل تعريفها بـ const؟",
    "code": "console.log(f()); const f=()=>1;",
    "options": [
      "لأن arrow لا تُستدعى",
      "لأن f في temporal dead zone قبل التهيئة",
      "لأن console.log لا يقبل دوال",
      "لأن الناتج undefined دائماً"
    ],
    "answer": 1,
    "explanation": "const لا يمكن الوصول إليها قبل تنفيذ إعلانها."
  },
  {
    "id": "js-09-027",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج الكود مع var داخل حلقة؟",
    "code": "const fs=[]; for(var i=0;i<3;i++) fs.push(()=>i); console.log(fs[0]());",
    "options": [
      "0",
      "1",
      "3",
      "undefined"
    ],
    "answer": 2,
    "explanation": "var واحدة مشتركة وقيمتها النهائية 3."
  },
  {
    "id": "js-09-028",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج الكود مع let داخل حلقة؟",
    "code": "const fs=[]; for(let i=0;i<3;i++) fs.push(()=>i); console.log(fs[1]());",
    "options": [
      "3",
      "0",
      "2",
      "1"
    ],
    "answer": 3,
    "explanation": "let تنشئ ربطاً جديداً لكل تكرار."
  },
  {
    "id": "js-09-029",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "كيف تُصلح مشكلة var في الحلقة دون تغييرها إلى let؟",
    "options": [
      "لفّ جسم التكرار في IIFE تستقبل i معاملاً مستقلاً",
      "إضافة return للحلقة",
      "استخدام typeof",
      "حذف closure"
    ],
    "answer": 0,
    "explanation": "المعامل في كل استدعاء IIFE ربط مستقل تلتقطه الدالة الداخلية."
  },
  {
    "id": "js-09-030",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج الوصول إلى متغير خاص عبر closure؟",
    "code": "function make(){let secret=42; return {get:()=>secret};} console.log(make().get());",
    "options": [
      "undefined",
      "42",
      "خطأ لأن secret خاصة",
      "null"
    ],
    "answer": 1,
    "explanation": "closure توفر وصولاً مضبوطاً لمتغير غير مكشوف مباشرة."
  },
  {
    "id": "js-09-031",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما فائدة closure في إخفاء البيانات؟",
    "options": [
      "تشفير البيانات تلقائياً",
      "منع أي تعديل نهائياً",
      "إبقاء متغيرات خاصة لا تُصل إلا عبر دوال مكشوفة",
      "جعل المتغير عاماً"
    ],
    "answer": 2,
    "explanation": "المتغير يبقى في البيئة المعجمية ولا يظهر كخاصية."
  },
  {
    "id": "js-09-032",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج currying التالي؟",
    "code": "const add=a=>b=>a+b; console.log(add(2)(3));",
    "options": [
      "undefined",
      "23",
      "الدالة الداخلية",
      "5"
    ],
    "answer": 3,
    "explanation": "add(2) تعيد دالة تتذكر a=2 ثم تستقبل 3."
  },
  {
    "id": "js-09-033",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما المقصود بـ partial application؟",
    "options": [
      "تثبيت بعض الوسائط مسبقاً لإنتاج دالة أخص",
      "تنفيذ نصف الدالة فقط دون نتيجة",
      "حذف معاملات من التعريف",
      "استدعاء الدالة مرتين"
    ],
    "answer": 0,
    "explanation": "تُبنى دالة جديدة بوسائط مثبتة جزئياً."
  },
  {
    "id": "js-09-034",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج composition؟",
    "code": "const f=x=>x+1, g=x=>x*2; const h=x=>g(f(x)); console.log(h(3));",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "answer": 1,
    "explanation": "f(3)=4 ثم g(4)=8."
  },
  {
    "id": "js-09-035",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "أي دالة pure؟",
    "options": [
      "تعدل متغيراً عاماً",
      "تطبع في console",
      "تعيد نفس الناتج لنفس المدخلات دون آثار جانبية ملحوظة",
      "تعتمد على الوقت الحالي"
    ],
    "answer": 2,
    "explanation": "النقاء يعني حتمية وغياب side effects."
  },
  {
    "id": "js-09-036",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "لماذا memoization مفيدة؟",
    "options": [
      "حذف الدالة بعد أول استدعاء",
      "تحويل الدالة إلى class",
      "منع recursion",
      "تخزين نتائج استدعاءات سابقة لتجنب إعادة حساب مكلفة"
    ],
    "answer": 3,
    "explanation": "الذاكرة المؤقتة تعيد النتيجة المحفوظة للمدخل نفسه."
  },
  {
    "id": "js-09-037",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما خطر memoization بلا حدود؟",
    "options": [
      "نمو استهلاك الذاكرة مع كثرة المدخلات المختلفة",
      "تغير نتيجة الدالة حتماً",
      "إلغاء closures",
      "بطء أول استدعاء فقط"
    ],
    "answer": 0,
    "explanation": "cache غير المحدود يحتفظ بمدخلات متزايدة."
  },
  {
    "id": "js-09-038",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج قيمة افتراضية تعتمد على معامل سابق؟",
    "code": "function f(a,b= a*2){return b;} console.log(f(4));",
    "options": [
      "undefined",
      "8",
      "4",
      "ReferenceError"
    ],
    "answer": 1,
    "explanation": "القيمة الافتراضية يمكنها استخدام معامل سابق."
  },
  {
    "id": "js-09-039",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج تمرير undefined لمعامل له قيمة افتراضية؟",
    "code": "function f(a=1,b){return [a,b];} console.log(f(undefined,2));",
    "options": [
      "[undefined,2]",
      "[1,undefined]",
      "[1,2]",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "undefined صريحة تُفعّل القيمة الافتراضية."
  },
  {
    "id": "js-09-040",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما طول rest parameter عند تمرير أربعة وسائط؟",
    "code": "function f(...args){return args.length;} console.log(f(1,2,3,4));",
    "options": [
      "3",
      "undefined",
      "خطأ",
      "4"
    ],
    "answer": 3,
    "explanation": "rest يجمع الوسائط الأربعة."
  },
  {
    "id": "js-09-041",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "أين يجب أن يقع rest parameter؟",
    "options": [
      "آخر معامل في قائمة المعاملات",
      "أول معامل دائماً",
      "بين أي معاملين",
      "داخل جسم الدالة فقط"
    ],
    "answer": 0,
    "explanation": "لا يسمح بمعامل بعده لأنه يجمع الباقي."
  },
  {
    "id": "js-09-042",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج استخدام arguments في دالة عادية؟",
    "code": "function f(){return arguments[1];} console.log(f('a','b'));",
    "options": [
      "a",
      "b",
      "undefined",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "arguments كائن شبيه بالمصفوفة يحمل الوسائط."
  },
  {
    "id": "js-09-043",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "لماذا يُفضّل rest على arguments غالباً؟",
    "options": [
      "لأنه أسرع دائماً بلا استثناء",
      "لأنه يلغي الحاجة لمعاملات",
      "لأنه Array حقيقية وأوضح، ويعمل مع arrow عبر المعاملات",
      "لأنه يغير this"
    ],
    "answer": 2,
    "explanation": "rest يدعم دوال المصفوفات مباشرة ويعبّر عن القصد."
  },
  {
    "id": "js-09-044",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج map تضرب كل عنصر في عشرة؟",
    "code": "const nums=[1,2,3]; console.log(nums.map(n=>n*10));",
    "options": [
      "[1,2,3]",
      "60",
      "undefined",
      "[10,20,30]"
    ],
    "answer": 3,
    "explanation": "map تطبق callback على كل عنصر وتنتج مصفوفة جديدة."
  },
  {
    "id": "js-09-045",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما الفرق بين map وforEach من حيث القيمة المعادة؟",
    "options": [
      "map تعيد مصفوفة جديدة وforEach تعيد undefined",
      "كلاهما يعيد مصفوفة",
      "forEach تعيد مصفوفة وmap undefined",
      "لا فرق"
    ],
    "answer": 0,
    "explanation": "اختر map عند الحاجة لتحويل القيم."
  },
  {
    "id": "js-09-046",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج عداد closure بعد زيادة واحدة وقراءة القيمة؟",
    "code": "function counter(){let n=0; return {inc:()=>++n, get:()=>n};} const c=counter(); c.inc(); console.log(c.get());",
    "options": [
      "0",
      "1",
      "2",
      "undefined"
    ],
    "answer": 1,
    "explanation": "الدالتان تتشاركان نفس بيئة n."
  },
  {
    "id": "js-09-047",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج recursion التالي؟",
    "code": "function sum(n){return n===0?0:n+sum(n-1);} console.log(sum(4));",
    "options": [
      "4",
      "24",
      "10",
      "0"
    ],
    "answer": 2,
    "explanation": "4+3+2+1+0=10."
  },
  {
    "id": "js-09-048",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما شرط أساسي لسلامة recursion؟",
    "options": [
      "استخدام var",
      "وجود callback",
      "إعادة دالة",
      "حالة أساسية base case تقترب منها الاستدعاءات وتنهيها"
    ],
    "answer": 3,
    "explanation": "بلا base case يستمر الاستدعاء حتى نفاد call stack."
  },
  {
    "id": "js-09-049",
    "topic": "Functions and closures",
    "difficulty": "medium",
    "question": "ما ناتج تمرير callback تربّع القيمة إلى apply؟",
    "code": "const apply=(fn,v)=>fn(v); console.log(apply(x=>x*x,5));",
    "options": [
      "25",
      "5",
      "الدالة",
      "undefined"
    ],
    "answer": 0,
    "explanation": "apply تستدعي callback الممررة بالقيمة 5."
  },
  {
    "id": "js-09-050",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج الكود الدقيق؟",
    "code": "let x=1; function f(){console.log(x);} function g(){let x=2; f();} g();",
    "options": [
      "2",
      "1",
      "undefined",
      "ReferenceError"
    ],
    "answer": 1,
    "explanation": "النطاق معجمي: f ترى x حيث عُرّفت لا حيث استُدعيت."
  },
  {
    "id": "js-09-051",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج دالتين تتشاركان متغير closure بعد زيادتين؟",
    "code": "function make(){let n=0; return [()=>++n,()=>n];} const [inc,get]=make(); inc(); inc(); console.log(get());",
    "options": [
      "0",
      "1",
      "2",
      "undefined"
    ],
    "answer": 2,
    "explanation": "الدالتان من نفس البيئة وتتشاركان n."
  },
  {
    "id": "js-09-052",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج closure الثالثة الملتقطة لمتغير let داخل حلقة؟",
    "code": "const fs=[]; for(let i=0;i<3;i++){let j=i*10; fs.push(()=>j);} console.log(fs[2]());",
    "options": [
      "30",
      "2",
      "undefined",
      "20"
    ],
    "answer": 3,
    "explanation": "j ربط جديد في كل تكرار بقيمة 20 عند i=2."
  },
  {
    "id": "js-09-053",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج closure بعد تعديل المتغير الملتقط قبل استدعائها؟",
    "code": "function outer(){let x=1; const inner=()=>x; x=2; return inner;} console.log(outer()());",
    "options": [
      "2",
      "1",
      "undefined",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "closure تلتقط المتغير نفسه لا نسخة من قيمته وقت الإنشاء."
  },
  {
    "id": "js-09-054",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج استدعاء دالة داخلية معلنة بعد return؟",
    "code": "function f(){return g(); function g(){return 9;}} console.log(f());",
    "options": [
      "ReferenceError",
      "9",
      "undefined",
      "TypeError"
    ],
    "answer": 1,
    "explanation": "إعلان g مرفوع داخل نطاق f."
  },
  {
    "id": "js-09-055",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما نوع f بعد إسناد رقم إلى اسم function declaration؟",
    "code": "var f=1; function f(){} console.log(typeof f);",
    "options": [
      "function",
      "undefined",
      "number",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "إسناد var=1 يحدث بعد رفع الدالة فيطغى عليها."
  },
  {
    "id": "js-09-056",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما نوع f عند إعلان var بنفس اسم دالة دون إسناد؟",
    "code": "function f(){} var f; console.log(typeof f);",
    "options": [
      "undefined",
      "number",
      "خطأ",
      "function"
    ],
    "answer": 3,
    "explanation": "var بلا إسناد لا يمسح قيمة الدالة المرفوعة."
  },
  {
    "id": "js-09-057",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج arrow داخل method تقرأ this.x؟",
    "code": "const obj={x:1, m(){const f=()=>this.x; return f();}}; console.log(obj.m());",
    "options": [
      "1",
      "undefined",
      "NaN",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "arrow تلتقط this من method المحيطة وهي obj."
  },
  {
    "id": "js-09-058",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما قيمة length لدالة بمعاملين عاديين؟",
    "code": "function f(a,b){} console.log(f.length);",
    "options": [
      "0",
      "2",
      "undefined",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "length للدالة عدد المعاملات قبل أول قيمة افتراضية أو rest."
  },
  {
    "id": "js-09-059",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما قيمة length لدالة فيها قيمة افتراضية في المنتصف؟",
    "code": "function f(a,b=1,c){} console.log(f.length);",
    "options": [
      "3",
      "2",
      "1",
      "0"
    ],
    "answer": 2,
    "explanation": "العد يتوقف قبل أول معامل له قيمة افتراضية."
  },
  {
    "id": "js-09-060",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما قيمة length لدالة معاملاتها rest فقط؟",
    "code": "const f=(...args)=>args; console.log(f.length);",
    "options": [
      "1",
      "undefined",
      "خطأ",
      "0"
    ],
    "answer": 3,
    "explanation": "rest parameter لا يُحسب في length."
  },
  {
    "id": "js-09-061",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج makeAdder المثبتة على خمسة عند إضافة اثنين؟",
    "code": "function makeAdder(a){return function(b){return a+b;};} const add5=makeAdder(5); console.log(add5(2));",
    "options": [
      "7",
      "52",
      "undefined",
      "الدالة"
    ],
    "answer": 0,
    "explanation": "الدالة المعادة تتذكر a=5."
  },
  {
    "id": "js-09-062",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "أي تصميم debounce صحيح مفاهيمياً؟",
    "options": [
      "تنفيذ فوري عند كل استدعاء",
      "closure تحتفظ بـ timer وتعيد ضبطه عند كل استدعاء قبل تنفيذ مؤجل",
      "حذف callback بعد أول مرة",
      "استخدام recursion بلا توقف"
    ],
    "answer": 1,
    "explanation": "debounce يؤجل التنفيذ حتى تهدأ الاستدعاءات، والtimer في closure."
  },
  {
    "id": "js-09-063",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "أي تصميم throttle صحيح مفاهيمياً؟",
    "options": [
      "تأجيل بلا حد",
      "تنفيذ كل الاستدعاءات دفعة واحدة",
      "closure تتذكر آخر تنفيذ وتمنع التنفيذ قبل مرور الفاصل",
      "إلغاء الدالة الأصلية"
    ],
    "answer": 2,
    "explanation": "throttle يحد معدل التنفيذ بالاحتفاظ بحالة زمنية."
  },
  {
    "id": "js-09-064",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج دالة once عند استدعائها ثانية بوسيط مختلف؟",
    "code": "function once(fn){let done=false,result; return (...a)=>{if(!done){done=true;result=fn(...a);} return result;};} const f=once(x=>x+1); f(1); console.log(f(10));",
    "options": [
      "11",
      "undefined",
      "خطأ",
      "2"
    ],
    "answer": 3,
    "explanation": "closure تحفظ done والنتيجة فلا يعاد تنفيذ fn."
  },
  {
    "id": "js-09-065",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج pipe تزيد واحداً ثم تضرب في ثلاثة؟",
    "code": "const pipe=(...fns)=>x=>fns.reduce((v,fn)=>fn(v),x); console.log(pipe(x=>x+1,x=>x*3)(2));",
    "options": [
      "9",
      "7",
      "6",
      "5"
    ],
    "answer": 0,
    "explanation": "(2+1)*3=9 بالترتيب من اليسار."
  },
  {
    "id": "js-09-066",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج arrow تلتقط arguments من الدالة المحيطة؟",
    "code": "function f(){return ()=>arguments[0];} console.log(f('z')());",
    "options": [
      "undefined",
      "z",
      "خطأ",
      "الدالة الداخلية"
    ],
    "answer": 1,
    "explanation": "arrow تلتقط arguments من الدالة العادية المحيطة."
  },
  {
    "id": "js-09-067",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج عداد IIFE يبدأ من مئة بعد أول استدعاء؟",
    "code": "const counter=(()=>{let n=100; return ()=>++n;})(); console.log(counter());",
    "options": [
      "100",
      "undefined",
      "101",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "IIFE أنشأت بيئة خاصة n=100 ثم زادتها الدالة المعادة."
  },
  {
    "id": "js-09-068",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "لماذا قد يسبب الاحتفاظ بـ closure تسرب ذاكرة؟",
    "options": [
      "لأن closures لا تُجمع أبداً حتى لو انقطع الوصول",
      "لأنها تنسخ الكود",
      "لأنها تلغي garbage collection عالمياً",
      "لأن بيئتها المعجمية تبقى حية ما دامت الدالة قابلة للوصول فتحتفظ ببيانات كبيرة"
    ],
    "answer": 3,
    "explanation": "الوصول للدالة يبقي متغيرات بيئتها قابلة للوصول."
  },
  {
    "id": "js-09-069",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج get بعد set داخل closure مشتركة؟",
    "code": "function test(){let a=1; return {get:()=>a, set:v=>a=v};} const t=test(); t.set(8); console.log(t.get());",
    "options": [
      "8",
      "1",
      "undefined",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "get وset تتشاركان نفس a القابلة للتعديل."
  },
  {
    "id": "js-09-070",
    "topic": "Functions and closures",
    "difficulty": "hard",
    "question": "ما ناتج currying بثلاثة مستويات تجمع القيم؟",
    "code": "const f=x=>y=>z=>x+y+z; console.log(f(1)(2)(3));",
    "options": [
      "123",
      "6",
      "undefined",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "كل مستوى closure يتذكر معامله حتى المستوى الأخير."
  },
  {
    "id": "js-10-001",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "في استدعاء method مثل obj.m()، إلى ماذا تشير this عادة؟",
    "options": [
      "إلى الدالة نفسها",
      "إلى global دائماً",
      "إلى obj",
      "إلى آخر وسيط"
    ],
    "answer": 2,
    "explanation": "موضع الاستدعاء قبل النقطة يحدد this."
  },
  {
    "id": "js-10-002",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما ناتج method تعيد this.name من كائنها؟",
    "code": "const o={name:'Sara', hi(){return this.name;}}; console.log(o.hi());",
    "options": [
      "undefined",
      "o",
      "خطأ",
      "Sara"
    ],
    "answer": 3,
    "explanation": "this داخل hi هي o."
  },
  {
    "id": "js-10-003",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "أي عبارة صحيحة عن arrow function وthis؟",
    "options": [
      "تلتقط this معجمياً من النطاق المحيط ولا تملك this خاصة",
      "this فيها هي الكائن المستدعي دائماً",
      "this فيها undefined دائماً",
      "يمكن تغيير this لها بـ call"
    ],
    "answer": 0,
    "explanation": "ربط arrow بـ this ثابت من موضع تعريفها."
  },
  {
    "id": "js-10-004",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما دور prototype في JavaScript؟",
    "options": [
      "نسخة من كل كائن",
      "كائن تُورث منه الخصائص والطرق عبر سلسلة",
      "قائمة معاملات الدالة",
      "نوع بيانات مستقل"
    ],
    "answer": 1,
    "explanation": "البحث عن خاصية يصعد prototype chain."
  },
  {
    "id": "js-10-005",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما ناتج استدعاء method على نسخة من class؟",
    "code": "class A{hi(){return 'hi';}} console.log(new A().hi());",
    "options": [
      "undefined",
      "خطأ",
      "hi",
      "A"
    ],
    "answer": 2,
    "explanation": "طريقة hi موجودة على A.prototype."
  },
  {
    "id": "js-10-006",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما دور constructor داخل class؟",
    "options": [
      "تعريف كل الطرق",
      "حذف النسخة",
      "ربط this بـ global",
      "تهيئة النسخة الجديدة عند استخدام new"
    ],
    "answer": 3,
    "explanation": "constructor يُستدعى عند إنشاء instance."
  },
  {
    "id": "js-10-007",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما قيمة خاصية هيأها constructor في النسخة؟",
    "code": "class P{constructor(n){this.n=n;}} console.log(new P('Ali').n);",
    "options": [
      "Ali",
      "undefined",
      "P",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "constructor أسند n إلى النسخة."
  },
  {
    "id": "js-10-008",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ماذا تعني extends؟",
    "options": [
      "نسخ كائن",
      "class ترث من class أخرى",
      "إنهاء class",
      "جعل الطرق static"
    ],
    "answer": 1,
    "explanation": "extends تنشئ علاقة وراثة بين prototypes."
  },
  {
    "id": "js-10-009",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما دور super داخل constructor مشتقة؟",
    "options": [
      "استدعاء أي method عامة",
      "إنشاء نسخة ثانية",
      "استدعاء constructor الأب قبل استخدام this",
      "حذف خصائص الأب"
    ],
    "answer": 2,
    "explanation": "يجب استدعاء super قبل لمس this في derived class."
  },
  {
    "id": "js-10-010",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما معنى static method؟",
    "options": [
      "طريقة خاصة سرية",
      "طريقة لا تعيد قيمة",
      "طريقة تُستدعى تلقائياً",
      "طريقة على class نفسها لا على النسخ"
    ],
    "answer": 3,
    "explanation": "تُستدعى مثل ClassName.method()."
  },
  {
    "id": "js-10-011",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما ناتج استدعاء static method عبر class نفسها؟",
    "code": "class M{static hi(){return 1;}} console.log(M.hi());",
    "options": [
      "1",
      "undefined",
      "خطأ",
      "M"
    ],
    "answer": 0,
    "explanation": "hi static على M نفسها."
  },
  {
    "id": "js-10-012",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما فائدة getter؟",
    "options": [
      "إنشاء خاصية سرية",
      "قراءة خاصية محسوبة بصيغة الوصول للخاصية",
      "حذف خاصية",
      "تحويل class إلى دالة"
    ],
    "answer": 1,
    "explanation": "get يجعل الاستدعاء يبدو كقراءة property."
  },
  {
    "id": "js-10-013",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما فائدة setter؟",
    "options": [
      "قراءة خاصية فقط",
      "جعل خاصية ثابتة حتماً",
      "اعتراض إسناد خاصية للتحقق أو التحويل قبل الحفظ",
      "إخفاء class"
    ],
    "answer": 2,
    "explanation": "set يُستدعى عند الإسناد."
  },
  {
    "id": "js-10-014",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما ناتج instanceof؟",
    "code": "class A{} const a=new A(); console.log(a instanceof A);",
    "options": [
      "false",
      "undefined",
      "خطأ",
      "true"
    ],
    "answer": 3,
    "explanation": "A.prototype في سلسلة a."
  },
  {
    "id": "js-10-015",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "هل toString للكائن العادي هي نفسها في Object.prototype؟",
    "code": "const o={}; console.log(o.toString===Object.prototype.toString);",
    "options": [
      "true",
      "false",
      "undefined",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "toString موروثة من Object.prototype."
  },
  {
    "id": "js-10-016",
    "topic": "this, prototypes and classes",
    "difficulty": "easy",
    "question": "ما معنى private field بصيغة #x؟",
    "options": [
      "حقل عام مميز بلون",
      "حقل خاص لا يُصل إليه من خارج جسم class",
      "تعليق داخل class",
      "خاصية static حتماً"
    ],
    "answer": 1,
    "explanation": "# تجعل الحقل مقيداً بنطاق class."
  },
  {
    "id": "js-10-017",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما ناتج فصل method عن كائنها في strict mode؟",
    "code": "'use strict'; const o={x:1,m(){return this.x;}}; const f=o.m; console.log(f());",
    "options": [
      "1",
      "undefined دون خطأ",
      "TypeError لأن this undefined",
      "0"
    ],
    "answer": 2,
    "explanation": "الاستدعاء العادي في strict يجعل this تساوي undefined."
  },
  {
    "id": "js-10-018",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "كيف تثبّت this لدالة عند تمريرها callback؟",
    "options": [
      "نسخ الدالة باسم جديد",
      "استخدام typeof",
      "حذف الأقواس",
      "استخدام bind لإنتاج دالة مربوطة بالكائن"
    ],
    "answer": 3,
    "explanation": "bind يعيد دالة جديدة بـ this مثبتة."
  },
  {
    "id": "js-10-019",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما الفرق بين call وapply؟",
    "options": [
      "call تمرر الوسائط مفردة وapply تمررها في مصفوفة/شبيه مصفوفة",
      "call للclasses فقط",
      "apply لا تحدد this",
      "لا فرق في الوسائط"
    ],
    "answer": 0,
    "explanation": "كلاهما يستدعي فوراً مع this محددة، ويختلف تمرير الوسائط."
  },
  {
    "id": "js-10-020",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما الفرق بين bind وcall؟",
    "options": [
      "bind يستدعي فوراً دائماً",
      "bind يعيد دالة لاستدعاء لاحق وcall يستدعي فوراً",
      "call يعيد دالة دائماً",
      "لا فرق"
    ],
    "answer": 1,
    "explanation": "bind لا ينفذ الدالة الأصلية عند إنشائه."
  },
  {
    "id": "js-10-021",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما ناتج call مع this فيها x ووسيط إضافي؟",
    "code": "function f(a){return this.x+a;} console.log(f.call({x:10},5));",
    "options": [
      "5",
      "undefined",
      "15",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "call جعلت this هي الكائن ومررت a=5."
  },
  {
    "id": "js-10-022",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما ناتج apply تمرر الوسائط في مصفوفة؟",
    "code": "function f(a,b){return a+b;} console.log(f.apply(null,[2,3]));",
    "options": [
      "[2,3]",
      "undefined",
      "خطأ",
      "5"
    ],
    "answer": 3,
    "explanation": "apply فككت المصفوفة إلى وسيطين."
  },
  {
    "id": "js-10-023",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما ناتج method مربوطة بـ bind بعد فصلها عن كائنها؟",
    "code": "const o={x:7,m(){return this.x;}}; const f=o.m.bind(o); console.log(f());",
    "options": [
      "7",
      "undefined",
      "خطأ",
      "o"
    ],
    "answer": 0,
    "explanation": "bind ثبتت this على o رغم فصل الدالة."
  },
  {
    "id": "js-10-024",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ماذا يحدث عند استدعاء constructor function بـ new؟",
    "options": [
      "تُستدعى كدالة عادية بلا كائن",
      "يُنشأ كائن جديد يرتبط بـ prototype الدالة ويصبح this ثم يُعاد ضمنياً غالباً",
      "تتحول إلى class",
      "تُحذف prototype"
    ],
    "answer": 1,
    "explanation": "new تنشئ وتربط وتهيئ النسخة."
  },
  {
    "id": "js-10-025",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما ناتج method على prototype دالة constructor؟",
    "code": "function P(n){this.n=n;} P.prototype.hi=function(){return this.n;}; console.log(new P('Lina').hi());",
    "options": [
      "undefined",
      "P",
      "Lina",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "hi موروثة وthis هي النسخة."
  },
  {
    "id": "js-10-026",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "أين تُحفظ method معرّفة داخل class عادة؟",
    "options": [
      "داخل كل نسخة نسخة مستقلة",
      "على global",
      "داخل constructor فقط",
      "على ClassName.prototype وتتشاركها النسخ"
    ],
    "answer": 3,
    "explanation": "طرق class توضع على prototype."
  },
  {
    "id": "js-10-027",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "هل prototype النسخة يساوي A.prototype؟",
    "code": "class A{} const a=new A(),b=new A(); console.log(Object.getPrototypeOf(a)===A.prototype);",
    "options": [
      "true",
      "false",
      "undefined",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "prototype النسخة هو A.prototype."
  },
  {
    "id": "js-10-028",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما الفرق بين hasOwnProperty وعامل in؟",
    "options": [
      "in للذاتية فقط",
      "الأولى للخاصية الذاتية فقط وin يشمل الموروثة",
      "كلاهما للموروثة فقط",
      "لا فرق"
    ],
    "answer": 1,
    "explanation": "in يبحث في السلسلة كلها."
  },
  {
    "id": "js-10-029",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما ناتج hasOwnProperty وin لخاصية موروثة؟",
    "code": "const proto={x:1}; const o=Object.create(proto); console.log(o.hasOwnProperty('x'), 'x' in o);",
    "options": [
      "true true",
      "false false",
      "false true",
      "true false"
    ],
    "answer": 2,
    "explanation": "x موروثة لا ذاتية، لكن in تجدها."
  },
  {
    "id": "js-10-030",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ماذا يفعل Object.create(null)؟",
    "options": [
      "ينشئ كائناً فارغاً له Object.prototype",
      "يحذف كائناً",
      "ينشئ class",
      "ينشئ كائناً بلا prototype"
    ],
    "answer": 3,
    "explanation": "prototype الكائن الناتج null فلا يرث toString مثلاً."
  },
  {
    "id": "js-10-031",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما نوع toString في كائن بلا prototype؟",
    "code": "const o=Object.create(null); console.log(typeof o.toString);",
    "options": [
      "undefined",
      "function",
      "object",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "لا سلسلة وراثة تصل إلى Object.prototype."
  },
  {
    "id": "js-10-032",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما ناتج تجاوز method في subclass؟",
    "code": "class A{hi(){return 'A';}} class B extends A{hi(){return 'B';}} console.log(new B().hi());",
    "options": [
      "A",
      "B",
      "AB",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "البحث يجد hi الأقرب في B.prototype أولاً."
  },
  {
    "id": "js-10-033",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "كيف تستدعي method الأب من subclass؟",
    "options": [
      "this.super.method()",
      "parent.method() دائماً",
      "super.method()",
      "A.method() على النسخة"
    ],
    "answer": 2,
    "explanation": "super في method تشير إلى prototype الأب."
  },
  {
    "id": "js-10-034",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما ناتج method مشتقة تجمع super.hi مع حرف إضافي؟",
    "code": "class A{hi(){return 'A';}} class B extends A{hi(){return super.hi()+'B';}} console.log(new B().hi());",
    "options": [
      "BA",
      "B",
      "خطأ",
      "AB"
    ],
    "answer": 3,
    "explanation": "super.hi() تعيد A ثم تُضاف B."
  },
  {
    "id": "js-10-035",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما ناتج getter يحسب ضعف قيمة النسخة؟",
    "code": "class C{get double(){return this.n*2;} constructor(){this.n=4;}} console.log(new C().double);",
    "options": [
      "8",
      "الدالة",
      "undefined",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "getter يُستدعى عند قراءة double دون أقواس."
  },
  {
    "id": "js-10-036",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما ناتج setter يرفض القيمة السالبة؟",
    "code": "class C{set v(x){this._v=x>0?x:0;} get v(){return this._v;}} const c=new C(); c.v=-5; console.log(c.v);",
    "options": [
      "-5",
      "0",
      "undefined",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "setter تحقق من القيمة وحفظ 0."
  },
  {
    "id": "js-10-037",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "لماذا لا تعمل static method على instance مباشرة؟",
    "code": "class A{static hi(){return 1;}} console.log(new A().hi());",
    "options": [
      "لأن static تعني private",
      "لأن new ممنوعة مع static",
      "لأنها على A لا على A.prototype، فيحدث TypeError",
      "لأن hi تعيد رقماً"
    ],
    "answer": 2,
    "explanation": "النسخة ترث من A.prototype لا من A نفسها."
  },
  {
    "id": "js-10-038",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "هل النسخة المعادة من static factory تنتمي إلى class؟",
    "code": "class A{static make(){return new A();}} console.log(A.make() instanceof A);",
    "options": [
      "false",
      "undefined",
      "خطأ",
      "true"
    ],
    "answer": 3,
    "explanation": "static method يمكنها إنشاء نسخة وإعادتها."
  },
  {
    "id": "js-10-039",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما أثر إسناد خاصية موجودة في prototype إلى النسخة؟",
    "options": [
      "تنشأ خاصية ذاتية تحجب الموروثة دون تعديل prototype",
      "تتعدل prototype لكل النسخ",
      "تُحذف الموروثة",
      "يحدث خطأ"
    ],
    "answer": 0,
    "explanation": "الإسناد العادي ينشئ own property على النسخة."
  },
  {
    "id": "js-10-040",
    "topic": "this, prototypes and classes",
    "difficulty": "medium",
    "question": "ما قيمتا x في prototype والنسخة بعد إسناد النسخة؟",
    "code": "const p={x:1}; const o=Object.create(p); o.x=2; console.log(p.x,o.x);",
    "options": [
      "2 2",
      "1 2",
      "1 1",
      "undefined 2"
    ],
    "answer": 1,
    "explanation": "x على o تحجب x على p دون تغيير p."
  },
  {
    "id": "js-10-041",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج arrow معادة من method بعد فصلها؟",
    "code": "const o={x:1,m(){return ()=>this.x;}}; const f=o.m(); console.log(f());",
    "options": [
      "undefined",
      "خطأ",
      "1",
      "NaN"
    ],
    "answer": 2,
    "explanation": "arrow التقطت this من m وهي o."
  },
  {
    "id": "js-10-042",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج محاولة تغيير this لـ arrow بـ call؟",
    "code": "const o={x:1,m(){return ()=>this.x;}}; const f=o.m(); console.log(f.call({x:9}));",
    "options": [
      "9",
      "undefined",
      "خطأ",
      "1"
    ],
    "answer": 3,
    "explanation": "this في arrow معجمية لا يغيرها call."
  },
  {
    "id": "js-10-043",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج bind ثانٍ على دالة مربوطة أصلاً؟",
    "code": "function f(){return this.x;} const g=f.bind({x:1}).bind({x:2}); console.log(g());",
    "options": [
      "1",
      "2",
      "undefined",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "أول bind يثبت this ولا يغيره bind لاحق."
  },
  {
    "id": "js-10-044",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج الكود عند استخدام new مع دالة مربوطة؟",
    "code": "function P(n){this.n=n;} const Q=P.bind({n:'x'}); console.log(new Q('y').n);",
    "options": [
      "x",
      "y",
      "undefined",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "new تتجاوز this المربوطة وتنشئ نسخة جديدة."
  },
  {
    "id": "js-10-045",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ماذا يحدث عند استدعاء class دون new؟",
    "code": "class A{} A();",
    "options": [
      "ينشأ كائن عادي",
      "يعيد undefined",
      "TypeError",
      "يعيد A"
    ],
    "answer": 2,
    "explanation": "class constructor لا يُستدعى كدالة عادية."
  },
  {
    "id": "js-10-046",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما قيمة x عندما يعيد constructor كائناً صريحاً؟",
    "code": "class A{constructor(){return {x:9};}} console.log(new A().x);",
    "options": [
      "undefined",
      "خطأ",
      "A",
      "9"
    ],
    "answer": 3,
    "explanation": "إعادة كائن صريح من constructor تحل محل النسخة."
  },
  {
    "id": "js-10-047",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "هل إعادة قيمة بدائية من constructor تلغي النسخة مع new؟",
    "code": "function P(){return 5;} console.log(new P() instanceof P);",
    "options": [
      "true",
      "false",
      "5",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "إعادة قيمة بدائية من constructor تُتجاهل مع new."
  },
  {
    "id": "js-10-048",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج قراءة private field عبر method داخل class؟",
    "code": "class A{#x=3; get(){return this.#x;}} console.log(new A().get());",
    "options": [
      "undefined",
      "3",
      "خطأ صياغة",
      "#x"
    ],
    "answer": 1,
    "explanation": "الوصول إلى #x مسموح داخل جسم class."
  },
  {
    "id": "js-10-049",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج محاولة قراءة #x من الخارج؟",
    "code": "class A{#x=3;} const a=new A(); console.log(a.#x);",
    "options": [
      "3",
      "undefined",
      "SyntaxError",
      "null"
    ],
    "answer": 2,
    "explanation": "اسم الحقل الخاص غير متاح خارج class."
  },
  {
    "id": "js-10-050",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج زيادة static private field عبر static method؟",
    "code": "class A{static #count=0; static inc(){return ++this.#count;}} console.log(A.inc());",
    "options": [
      "0",
      "undefined",
      "خطأ",
      "1"
    ],
    "answer": 3,
    "explanation": "الحقل الخاص الثابت يُصل إليه داخل class عبر this في static method."
  },
  {
    "id": "js-10-051",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج instanceof بعد تغيير prototype؟",
    "code": "class A{} const a=new A(); Object.setPrototypeOf(a,{}); console.log(a instanceof A);",
    "options": [
      "false",
      "true",
      "undefined",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "لم تعد A.prototype في سلسلة a."
  },
  {
    "id": "js-10-052",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج instanceof بعد استبدال A.prototype؟",
    "code": "function A(){} const a=new A(); A.prototype={}; console.log(a instanceof A);",
    "options": [
      "true",
      "false",
      "خطأ",
      "undefined"
    ],
    "answer": 1,
    "explanation": "instanceof يقارن بـ A.prototype الحالية لا القديمة التي ترتبط بها a."
  },
  {
    "id": "js-10-053",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج قراءة خاصية عبر سلسلة prototype من مستويين؟",
    "code": "const a={}; const b=Object.create(a); const c=Object.create(b); a.x=5; console.log(c.x);",
    "options": [
      "undefined",
      "خطأ",
      "5",
      "null"
    ],
    "answer": 2,
    "explanation": "البحث يصعد c ثم b ثم a."
  },
  {
    "id": "js-10-054",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما نهاية prototype chain لكائن عادي؟",
    "options": [
      "global ثم undefined",
      "Function.prototype فقط",
      "لا نهاية",
      "Object.prototype ثم null"
    ],
    "answer": 3,
    "explanation": "Object.getPrototypeOf(Object.prototype) يساوي null."
  },
  {
    "id": "js-10-055",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما prototype الخاص بـ Object.prototype؟",
    "code": "console.log(Object.getPrototypeOf(Object.prototype));",
    "options": [
      "null",
      "Object.prototype",
      "undefined",
      "{}"
    ],
    "answer": 0,
    "explanation": "قمة السلسلة prototypeها null."
  },
  {
    "id": "js-10-056",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "هل prototype الخاص بـ subclass نفسها هو superclass؟",
    "code": "class A{} class B extends A{} console.log(Object.getPrototypeOf(B)===A);",
    "options": [
      "false",
      "true",
      "undefined",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "extends تربط B نفسها بـ A لوراثة static أيضاً."
  },
  {
    "id": "js-10-057",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج وراثة static method؟",
    "code": "class A{static hi(){return 'A';}} class B extends A{} console.log(B.hi());",
    "options": [
      "undefined",
      "TypeError",
      "A",
      "B"
    ],
    "answer": 2,
    "explanation": "B ترث static عبر ربط B بـ A."
  },
  {
    "id": "js-10-058",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما ناتج getter موروث عندما تغير النسخة x؟",
    "code": "const o={x:2,get y(){return this.x*10;}}; const p=Object.create(o); p.x=3; console.log(p.y);",
    "options": [
      "20",
      "undefined",
      "خطأ",
      "30"
    ],
    "answer": 3,
    "explanation": "getter موروث لكن this عند القراءة هي p."
  },
  {
    "id": "js-10-059",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما خطر تعديل Object.prototype بإضافة خاصية؟",
    "options": [
      "تظهر الخاصية موروثة في أغلب الكائنات وقد تكسر حلقات وتوقعات",
      "يحذف كل الكائنات",
      "يمنع إنشاء classes",
      "لا أثر إطلاقاً"
    ],
    "answer": 0,
    "explanation": "تلويث prototype يؤثر في سلسلة معظم الكائنات."
  },
  {
    "id": "js-10-060",
    "topic": "this, prototypes and classes",
    "difficulty": "hard",
    "question": "ما مجموع خاصيتي superclass وsubclass بعد super؟",
    "code": "class B{constructor(){this.x=1;}} class D extends B{constructor(){super(); this.y=2;}} const d=new D(); console.log(d.x+d.y);",
    "options": [
      "1",
      "3",
      "2",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "super هيأت x ثم أضاف D قيمة y."
  },
  {
    "id": "js-11-001",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج تفكيك المصفوفة؟",
    "code": "const [a,b]=[1,2]; console.log(a+b);",
    "options": [
      "12",
      "undefined",
      "3",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "a=1 وb=2."
  },
  {
    "id": "js-11-002",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج تفكيك الكائن؟",
    "code": "const {name}={name:'Sara',age:20}; console.log(name);",
    "options": [
      "undefined",
      "age",
      "خطأ",
      "Sara"
    ],
    "answer": 3,
    "explanation": "التفكيك بالاسم يطابق خاصية name."
  },
  {
    "id": "js-11-003",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "كيف تعيد تسمية خاصية عند التفكيك؟",
    "code": "const {name:n}={name:'Sara'}; console.log(n);",
    "options": [
      "بصيغة name:n فيصبح المتغير n",
      "بصيغة n:name",
      "باستخدام as حتماً",
      "لا يمكن"
    ],
    "answer": 0,
    "explanation": "اليسار اسم الخاصية واليمين اسم المتغير الجديد."
  },
  {
    "id": "js-11-004",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج القيمة الافتراضية في التفكيك؟",
    "code": "const {x=5}={}; console.log(x);",
    "options": [
      "undefined",
      "5",
      "null",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "غياب x يجعل قيمتها undefined فتعمل القيمة الافتراضية."
  },
  {
    "id": "js-11-005",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج مبادلة متغيرين بالتفكيك؟",
    "code": "let a=1,b=2; [a,b]=[b,a]; console.log(a,b);",
    "options": [
      "1 2",
      "2 2",
      "2 1",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "المصفوفة اليمنى تُقيّم أولاً ثم تُسند."
  },
  {
    "id": "js-11-006",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما دور rest في تفكيك مصفوفة؟",
    "code": "const [first,...rest]=[1,2,3]; console.log(rest);",
    "options": [
      "1",
      "3",
      "undefined",
      "[2,3]"
    ],
    "answer": 3,
    "explanation": "rest يجمع العناصر المتبقية في مصفوفة."
  },
  {
    "id": "js-11-007",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما دور rest في تفكيك كائن؟",
    "code": "const {a,...rest}={a:1,b:2,c:3}; console.log(rest);",
    "options": [
      "{b:2,c:3}",
      "{a:1}",
      "[2,3]",
      "undefined"
    ],
    "answer": 0,
    "explanation": "rest يجمع الخصائص المتبقية في كائن جديد."
  },
  {
    "id": "js-11-008",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج spread لمصفوفة؟",
    "code": "console.log([...[1,2],3]);",
    "options": [
      "[[1,2],3]",
      "[1,2,3]",
      "[3,1,2]",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "spread ينشر العناصر داخل المصفوفة الجديدة."
  },
  {
    "id": "js-11-009",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج spread لكائن؟",
    "code": "console.log({...{a:1},b:2});",
    "options": [
      "{b:2}",
      "[{a:1},2]",
      "{a:1,b:2}",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "spread ينشر خصائص الكائن."
  },
  {
    "id": "js-11-010",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج نشر string؟",
    "code": "console.log([...'ab']);",
    "options": [
      "['ab']",
      "'ab'",
      "خطأ",
      "['a','b']"
    ],
    "answer": 3,
    "explanation": "string قابل للتكرار حرفاً حرفاً هنا."
  },
  {
    "id": "js-11-011",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين spread وrest؟",
    "options": [
      "spread ينشر عناصر/خصائص وrest يجمع المتبقي",
      "كلاهما يجمع فقط",
      "كلاهما ينشر فقط",
      "spread للكائنات فقط"
    ],
    "answer": 0,
    "explanation": "السياق يحدد: في الاستدعاء/الإنشاء نشر، وفي التفكيك/المعاملات جمع."
  },
  {
    "id": "js-11-012",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما المقصود بـ iterable؟",
    "options": [
      "أي كائن له length فقط حتماً",
      "كائن يطبق Symbol.iterator فيعيد iterator",
      "مصفوفة فقط",
      "دالة generator فقط"
    ],
    "answer": 1,
    "explanation": "وجود Symbol.iterator يجعل الكائن قابلاً لـ for...of والنشر."
  },
  {
    "id": "js-11-013",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما المقصود بـ iterator؟",
    "options": [
      "مصفوفة نتائج",
      "دالة بلا معاملات حتماً",
      "كائن له next() تعيد {value,done}",
      "class خاصة"
    ],
    "answer": 2,
    "explanation": "هذا هو iterator protocol."
  },
  {
    "id": "js-11-014",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج for...of على مصفوفة؟",
    "code": "let s=0; for(const n of [1,2,3]) s+=n; console.log(s);",
    "options": [
      "123",
      "0",
      "undefined",
      "6"
    ],
    "answer": 3,
    "explanation": "for...of يمر على القيم."
  },
  {
    "id": "js-11-015",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "ما دور yield في generator؟",
    "options": [
      "إنتاج قيمة وإيقاف التنفيذ مؤقتاً حتى next التالية",
      "إنهاء generator نهائياً دائماً",
      "رمي خطأ",
      "إعادة تشغيل الدالة من البداية"
    ],
    "answer": 0,
    "explanation": "yield يعلّق التنفيذ مع حفظ الحالة."
  },
  {
    "id": "js-11-016",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "easy",
    "question": "كيف تعرّف generator function؟",
    "options": [
      "بصيغة async function فقط",
      "بصيغة function* name(){}",
      "بإضافة yield خارج دالة",
      "باستخدام class*"
    ],
    "answer": 1,
    "explanation": "النجمة بعد function تميز generator."
  },
  {
    "id": "js-11-017",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج التفكيك المتداخل؟",
    "code": "const {user:{name}}={user:{name:'Lina'}}; console.log(name);",
    "options": [
      "undefined",
      "user",
      "Lina",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "التفكيك يصل إلى خاصية name داخل user."
  },
  {
    "id": "js-11-018",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج تخطي عناصر؟",
    "code": "const [,b,,d]=[1,2,3,4]; console.log(b,d);",
    "options": [
      "1 3",
      "undefined 4",
      "خطأ",
      "2 4"
    ],
    "answer": 3,
    "explanation": "الفراغات تتخطى المواضع المقابلة."
  },
  {
    "id": "js-11-019",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج التفكيك مع default وnull؟",
    "code": "const {x=5}={x:null}; console.log(x);",
    "options": [
      "null",
      "5",
      "undefined",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "القيمة الافتراضية تعمل مع undefined فقط لا null."
  },
  {
    "id": "js-11-020",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج تفكيك معاملات دالة؟",
    "code": "function f({a,b=2}){return a+b;} console.log(f({a:1}));",
    "options": [
      "1",
      "3",
      "undefined",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "a من الكائن وb بقيمتها الافتراضية."
  },
  {
    "id": "js-11-021",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "لماذا قد يفشل تفكيك معامل كائن عند استدعاء بلا وسيط؟",
    "code": "function f({a}){return a;} f();",
    "options": [
      "لأن a خاصة",
      "لأن الدالة لا تعيد",
      "لأنه يحاول تفكيك undefined فيحدث TypeError",
      "لأن الكائن فارغ حتماً"
    ],
    "answer": 2,
    "explanation": "لا يمكن قراءة خاصية من undefined؛ الحل default مثل ={} للمعامل."
  },
  {
    "id": "js-11-022",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج نسخ مصفوفة بـ spread ثم تعديل النسخة؟",
    "code": "const a=[1,2]; const b=[...a]; b.push(3); console.log(a.length,b.length);",
    "options": [
      "3 3",
      "2 2",
      "خطأ",
      "2 3"
    ],
    "answer": 3,
    "explanation": "spread أنشأ مصفوفة جديدة مستقلة في مستواها الأعلى."
  },
  {
    "id": "js-11-023",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "هل spread ينسخ الكائنات المتداخلة نسخاً عميقاً؟",
    "code": "const a={x:{n:1}}; const b={...a}; b.x.n=9; console.log(a.x.n);",
    "options": [
      "لا، الناتج 9 لأن النسخ سطحي",
      "نعم، الناتج 1",
      "الناتج undefined",
      "يحدث خطأ"
    ],
    "answer": 0,
    "explanation": "الكائن المتداخل نفسه مشترك بين النسختين."
  },
  {
    "id": "js-11-024",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج دمج كائنين متعارضين؟",
    "code": "console.log({...{a:1,b:1},...{b:2}});",
    "options": [
      "{a:1,b:1}",
      "{a:1,b:2}",
      "{b:2}",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "الخاصية اللاحقة تطغى على السابقة بنفس الاسم."
  },
  {
    "id": "js-11-025",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج تمرير مصفوفة بـ spread لدالة؟",
    "code": "function sum(a,b,c){return a+b+c;} console.log(sum(...[1,2,3]));",
    "options": [
      "[1,2,3]",
      "undefined",
      "6",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "spread حول العناصر إلى وسائط منفصلة."
  },
  {
    "id": "js-11-026",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج إزالة التكرار بـ Set وspread؟",
    "code": "console.log([...new Set([1,1,2])]);",
    "options": [
      "[1,1,2]",
      "{1,2}",
      "خطأ",
      "[1,2]"
    ],
    "answer": 3,
    "explanation": "Set يحتفظ بقيم فريدة ثم يُنشر إلى مصفوفة."
  },
  {
    "id": "js-11-027",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج تفكيك Map في حلقة؟",
    "code": "for(const [k,v] of new Map([['a',1]])) console.log(k,v);",
    "options": [
      "a 1",
      "undefined 1",
      "a undefined",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "كل عنصر في Map زوج [key,value] يُفكك."
  },
  {
    "id": "js-11-028",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما نتيجة أول next على iterator مصفوفة؟",
    "code": "const it=[10,20][Symbol.iterator](); console.log(it.next());",
    "options": [
      "{value:10,done:true}",
      "{value:10,done:false}",
      "10",
      "undefined"
    ],
    "answer": 1,
    "explanation": "أول next يعيد العنصر الأول مع done false."
  },
  {
    "id": "js-11-029",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج استنفاد iterator؟",
    "code": "const it=[1][Symbol.iterator](); it.next(); console.log(it.next());",
    "options": [
      "{value:1,done:false}",
      "null",
      "{value:undefined,done:true}",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "بعد آخر عنصر يصبح done true."
  },
  {
    "id": "js-11-030",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج generator بسيط؟",
    "code": "function* g(){yield 1; yield 2;} const it=g(); console.log(it.next().value,it.next().value);",
    "options": [
      "2 1",
      "undefined undefined",
      "خطأ",
      "1 2"
    ],
    "answer": 3,
    "explanation": "كل next تستأنف حتى yield التالية."
  },
  {
    "id": "js-11-031",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "هل يعمل جسم generator عند استدعائه مباشرة؟",
    "code": "function* g(){console.log('run'); yield 1;} const it=g(); console.log('created');",
    "options": [
      "لا، يطبع created أولاً ولا يعمل الجسم حتى next",
      "نعم، يطبع run ثم created",
      "يطبع run مرتين",
      "يحدث خطأ"
    ],
    "answer": 0,
    "explanation": "استدعاء generator ينشئ iterator دون تنفيذ الجسم."
  },
  {
    "id": "js-11-032",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج تحويل generator إلى مصفوفة؟",
    "code": "function* g(){yield 1;yield 2;} console.log([...g()]);",
    "options": [
      "{1,2}",
      "[1,2]",
      "undefined",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "generator iterator قابل للنشر حتى ينتهي."
  },
  {
    "id": "js-11-033",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما دور yield* ؟",
    "options": [
      "إنهاء generator فوراً",
      "مضاعفة القيمة",
      "تفويض التكرار إلى iterable أو generator آخر",
      "تحويل yield إلى return"
    ],
    "answer": 2,
    "explanation": "yield* يمرر قيم المفوَّض إليه تباعاً."
  },
  {
    "id": "js-11-034",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج yield*؟",
    "code": "function* inner(){yield 1;yield 2;} function* outer(){yield* inner(); yield 3;} console.log([...outer()]);",
    "options": [
      "[3,1,2]",
      "[[1,2],3]",
      "خطأ",
      "[1,2,3]"
    ],
    "answer": 3,
    "explanation": "outer ينتج قيم inner ثم 3."
  },
  {
    "id": "js-11-035",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما فائدة generator في التسلسلات الكبيرة؟",
    "options": [
      "إنتاج القيم كسولاً عند الطلب دون بناء كل النتائج في الذاكرة",
      "تسريع كل العمليات حتماً",
      "إلغاء الحلقات",
      "تخزين النتائج تلقائياً"
    ],
    "answer": 0,
    "explanation": "lazy evaluation يوفر ذاكرة ووقتاً عند عدم الحاجة للكل."
  },
  {
    "id": "js-11-036",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج تفكيك string؟",
    "code": "const [a,b]='xy'; console.log(a,b);",
    "options": [
      "xy undefined",
      "x y",
      "undefined undefined",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "string iterable فيُفكك إلى حروفه."
  },
  {
    "id": "js-11-037",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج إرسال قيمة إلى generator عبر next؟",
    "code": "function* g(){const x=yield 1; yield x*2;} const it=g(); it.next(); console.log(it.next(10).value);",
    "options": [
      "10",
      "1",
      "20",
      "undefined"
    ],
    "answer": 2,
    "explanation": "قيمة next(10) تصبح نتيجة تعبير yield المعلّق."
  },
  {
    "id": "js-11-038",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ماذا يحدث لقيمة أول next مرسلة إلى generator؟",
    "code": "function* g(){const x=yield 1; yield x;} const it=g(); console.log(it.next(99).value,it.next().value);",
    "options": [
      "99 99",
      "1 99",
      "خطأ",
      "1 undefined"
    ],
    "answer": 3,
    "explanation": "لا yield معلّق يستقبل أول قيمة، فتُتجاهل."
  },
  {
    "id": "js-11-039",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج return داخل generator عند نشرها؟",
    "code": "function* g(){yield 1; return 2;} console.log([...g()]);",
    "options": [
      "[1]",
      "[1,2]",
      "[2]",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "قيمة return النهائية لا تُنتج كعنصر في التكرار."
  },
  {
    "id": "js-11-040",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج next بعد return في generator؟",
    "code": "function* g(){yield 1; return 2;} const it=g(); it.next(); console.log(it.next());",
    "options": [
      "{value:2,done:false}",
      "{value:2,done:true}",
      "{value:undefined,done:false}",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "return تنهي generator وقيمتها تظهر في نتيجة next الختامية."
  },
  {
    "id": "js-11-041",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما أثر it.return(v) على generator معلّق؟",
    "options": [
      "يستأنفه من البداية",
      "يتجاهل finally دائماً",
      "ينهيه مبكراً مع تنفيذ finally إن وجدت ويعيد {value:v,done:true}",
      "يرمي خطأ حتماً"
    ],
    "answer": 2,
    "explanation": "return على iterator يغلقه بصورة منظمة."
  },
  {
    "id": "js-11-042",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما أثر it.throw(err) داخل generator بلا catch؟",
    "options": [
      "يتجاهله",
      "يعيد yield نفسها",
      "يحوله إلى قيمة",
      "يرمي الخطأ عند موضع yield المعلّق وينهي generator إن لم يُلتقط"
    ],
    "answer": 3,
    "explanation": "throw يحقن استثناء في نقطة التعليق."
  },
  {
    "id": "js-11-043",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج generator لا نهائي مع أخذ 3 قيم؟",
    "code": "function* nat(){let n=1; while(true) yield n++;} const it=nat(); console.log(it.next().value,it.next().value,it.next().value);",
    "options": [
      "1 2 3",
      "لا ينتهي أبداً عند الإنشاء",
      "undefined",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "اللانهاية آمنة ما دمت تطلب عدداً محدوداً فقط."
  },
  {
    "id": "js-11-044",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "لماذا نشر generator لا نهائي في مصفوفة خطر؟",
    "options": [
      "لأنه يعيد undefined",
      "لأنه لن ينتهي وسيستهلك وقتاً وذاكرة بلا حد",
      "لأنه يمنع yield",
      "لأنه يحول القيم إلى string"
    ],
    "answer": 1,
    "explanation": "spread يطلب القيم حتى done التي لا تأتي."
  },
  {
    "id": "js-11-045",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج كائن iterable مخصص؟",
    "code": "const o={[Symbol.iterator](){let n=0; return {next:()=>n<2?{value:++n,done:false}:{done:true}};}}; console.log([...o]);",
    "options": [
      "[0,1]",
      "undefined",
      "[1,2]",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "Symbol.iterator أعاد iterator ينتج 1 ثم 2."
  },
  {
    "id": "js-11-046",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما الفرق بين iterable وiterator من حيث إعادة الاستخدام؟",
    "options": [
      "كلاهما قابل لإعادة البدء دائماً",
      "iterator يعطي iterable جديداً",
      "لا فرق",
      "iterable قد يعطي iterator جديداً كل مرة، بينما iterator نفسه حالة تقدم تُستهلك"
    ],
    "answer": 3,
    "explanation": "المصفوفة iterable، ونتيجة Symbol.iterator حالة واحدة."
  },
  {
    "id": "js-11-047",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج تفكيك iterator جزئياً ثم نشره؟",
    "code": "const it=[1,2,3][Symbol.iterator](); const [first]=it; console.log(first,[...it]);",
    "options": [
      "1 [2,3]",
      "1 [1,2,3]",
      "undefined [2,3]",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "التفكيك استهلك العنصر الأول من نفس iterator."
  },
  {
    "id": "js-11-048",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج rest بعد تفكيك كائن مع getter؟",
    "code": "let calls=0; const o={get a(){calls++;return 1;},b:2}; const {a,...rest}=o; console.log(a,calls,rest);",
    "options": [
      "1 0 {b:2}",
      "1 1 {b:2}",
      "undefined 1 {a:1,b:2}",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "قراءة a تستدعي getter مرة، وrest يجمع الباقي."
  },
  {
    "id": "js-11-049",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما ترتيب تقييم defaults في تفكيك متعدد؟",
    "code": "let i=0; const [a=++i,b=++i]=[]; console.log(a,b);",
    "options": [
      "2 1",
      "1 1",
      "1 2",
      "undefined"
    ],
    "answer": 2,
    "explanation": "القيم الافتراضية تُقيّم من اليسار إلى اليمين عند الحاجة."
  },
  {
    "id": "js-11-050",
    "topic": "Destructuring, spread/rest, iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج دمج مصفوفتين مع الحفاظ على الأصل؟",
    "code": "const a=[1],b=[2]; const c=[...a,...b]; console.log(c,a);",
    "options": [
      "[1,2] [1,2]",
      "[[1],[2]] [1]",
      "خطأ",
      "[1,2] [1]"
    ],
    "answer": 3,
    "explanation": "spread يبني مصفوفة جديدة دون تعديل a."
  },
  {
    "id": "js-12-001",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "ما دور try...catch؟",
    "options": [
      "تنفيذ كود قد يرمي خطأ والتقاطه في catch بدل إيقاف البرنامج",
      "منع كل الأخطاء من الحدوث",
      "تحويل الأخطاء إلى قيم ناجحة دائماً",
      "إعادة تشغيل البرنامج"
    ],
    "answer": 0,
    "explanation": "catch يعالج الاستثناء المرمى داخل try."
  },
  {
    "id": "js-12-002",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "ما رسالة الخطأ الملتقطة في catch؟",
    "code": "try{throw new Error('x');}catch(e){console.log(e.message);}",
    "options": [
      "Error",
      "x",
      "undefined",
      "لا يطبع شيئاً"
    ],
    "answer": 1,
    "explanation": "e.message تحمل رسالة الخطأ."
  },
  {
    "id": "js-12-003",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "متى يعمل finally؟",
    "options": [
      "عند الخطأ فقط",
      "عند النجاح فقط",
      "بعد try أو catch سواء حدث خطأ أم لا، في المسار الطبيعي للإنهاء",
      "قبل try"
    ],
    "answer": 2,
    "explanation": "finally مخصص للتنظيف المضمون."
  },
  {
    "id": "js-12-004",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "ما ترتيب طباعة try ثم finally دون خطأ؟",
    "code": "try{console.log('a');}finally{console.log('b');}",
    "options": [
      "b ثم a",
      "a فقط",
      "b فقط",
      "a ثم b"
    ],
    "answer": 3,
    "explanation": "try يعمل ثم finally."
  },
  {
    "id": "js-12-005",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "ما دور throw؟",
    "options": [
      "رمي قيمة كاستثناء ينتقل لأقرب catch مناسب",
      "طباعة خطأ فقط",
      "إنهاء البرنامج حتماً",
      "إعادة قيمة ناجحة"
    ],
    "answer": 0,
    "explanation": "throw يبدأ انتشار الاستثناء."
  },
  {
    "id": "js-12-006",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "أي نوع خطأ ينتج عن قراءة خاصية من undefined؟",
    "code": "const x=undefined; console.log(x.y);",
    "options": [
      "SyntaxError",
      "TypeError",
      "RangeError",
      "ReferenceError"
    ],
    "answer": 1,
    "explanation": "العملية غير صالحة على undefined."
  },
  {
    "id": "js-12-007",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "أي نوع خطأ ينتج عن استخدام متغير غير معرّف؟",
    "code": "console.log(notDefinedVar);",
    "options": [
      "TypeError",
      "SyntaxError",
      "ReferenceError",
      "RangeError"
    ],
    "answer": 2,
    "explanation": "المرجع غير موجود في النطاق."
  },
  {
    "id": "js-12-008",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "أي نوع خطأ يرتبط بصياغة غير صالحة؟",
    "options": [
      "TypeError",
      "RangeError",
      "URIError",
      "SyntaxError"
    ],
    "answer": 3,
    "explanation": "المحلل يرفض الكود المخالف لقواعد اللغة."
  },
  {
    "id": "js-12-009",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "ما خاصية name في كائن Error؟",
    "options": [
      "اسم نوع الخطأ مثل Error أو TypeError",
      "اسم المتغير",
      "اسم الدالة المستدعية حتماً",
      "رسالة الخطأ"
    ],
    "answer": 0,
    "explanation": "name يحدد صنف الخطأ."
  },
  {
    "id": "js-12-010",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "ما خاصية message في Error؟",
    "options": [
      "تتبع الاستدعاءات",
      "وصف نصي للخطأ",
      "رمز رقمي حتماً",
      "اسم الملف فقط"
    ],
    "answer": 1,
    "explanation": "message تشرح ما حدث."
  },
  {
    "id": "js-12-011",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "ما فائدة stack في Error؟",
    "options": [
      "حفظ نتائج الدالة",
      "منع الخطأ",
      "تتبع سلسلة الاستدعاءات وقت إنشاء/رمي الخطأ للتشخيص",
      "تحويل الخطأ إلى string فقط"
    ],
    "answer": 2,
    "explanation": "stack يساعد على تحديد موضع المشكلة."
  },
  {
    "id": "js-12-012",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "هل يمكن رمي قيمة غير Error؟",
    "code": "try{throw 'oops';}catch(e){console.log(e);}",
    "options": [
      "لا، خطأ صياغة",
      "نعم ويتحول تلقائياً إلى Error",
      "فقط الأرقام",
      "نعم، يطبع oops لكن يُفضّل Error لمعلوماته"
    ],
    "answer": 3,
    "explanation": "JavaScript تسمح برمي أي قيمة، والممارسة الجيدة رمي Error."
  },
  {
    "id": "js-12-013",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "ما ناتج catch دون معامل؟",
    "code": "try{throw 1;}catch{console.log('caught');}",
    "options": [
      "caught",
      "خطأ صياغة",
      "لا يطبع",
      "1"
    ],
    "answer": 0,
    "explanation": "optional catch binding يسمح بحذف المعامل عند عدم الحاجة له."
  },
  {
    "id": "js-12-014",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "ماذا يحدث إن لم توجد catch لخطأ مرمى؟",
    "options": [
      "يُتجاهل تلقائياً",
      "ينتشر الاستثناء للأعلى وقد ينهي التنفيذ إن لم يُلتقط",
      "يتحول إلى undefined",
      "يعيد تشغيل try"
    ],
    "answer": 1,
    "explanation": "الاستثناء غير الملتقط يصعد call stack."
  },
  {
    "id": "js-12-015",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "ما الفرق بين الخطأ المتوقع وغير المتوقع في المعالجة؟",
    "options": [
      "كلاهما يُبتلع بصمت",
      "غير المتوقع يُخفى عن السجلات",
      "المتوقع يُعالج محلياً برسالة/بديل، وغير المتوقع يُسجّل ويُصعّد غالباً",
      "لا فرق عملي"
    ],
    "answer": 2,
    "explanation": "المعالجة الجيدة تميز ما يمكن التعافي منه."
  },
  {
    "id": "js-12-016",
    "topic": "Error handling",
    "difficulty": "easy",
    "question": "لماذا لا يُنصح بـ catch فارغ يبتلع الخطأ؟",
    "options": [
      "لأنه خطأ صياغة",
      "لأنه يمنع finally",
      "لأنه يغير نوع الخطأ",
      "لأنه يخفي الفشل ويصعّب التشخيص وقد يترك حالة فاسدة"
    ],
    "answer": 3,
    "explanation": "الصمت عن الخطأ يخفي سببه وأثره."
  },
  {
    "id": "js-12-017",
    "topic": "Error handling",
    "difficulty": "medium",
    "question": "ما ترتيب finally وقيمة return من try؟",
    "code": "function f(){try{return 1;}finally{console.log('fin');}} console.log(f());",
    "options": [
      "يطبع fin ثم 1",
      "يطبع 1 ثم fin",
      "يطبع fin فقط",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "finally يعمل قبل إتمام return فعلياً."
  },
  {
    "id": "js-12-018",
    "topic": "Error handling",
    "difficulty": "medium",
    "question": "ما ناتج return داخل finally؟",
    "code": "function f(){try{return 1;}finally{return 2;}} console.log(f());",
    "options": [
      "1",
      "2",
      "undefined",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "return في finally يطغى على return في try، وهي ممارسة مربكة."
  },
  {
    "id": "js-12-019",
    "topic": "Error handling",
    "difficulty": "medium",
    "question": "كيف تعيد رمي خطأ بعد تسجيله؟",
    "options": [
      "استخدام return e",
      "حذف catch",
      "استخدام throw e داخل catch بعد التسجيل",
      "استدعاء finally"
    ],
    "answer": 2,
    "explanation": "rethrow يحفظ انتشار الخطأ للمستوى الأعلى."
  },
  {
    "id": "js-12-020",
    "topic": "Error handling",
    "difficulty": "medium",
    "question": "ما فائدة custom error class؟",
    "options": [
      "منع الأخطاء",
      "تسريع الكود حتماً",
      "إخفاء stack",
      "تمييز نوع خطأ التطبيق ومعالجة انتقائية بـ instanceof"
    ],
    "answer": 3,
    "explanation": "class ترث Error تمنح نوعاً دلالياً واضحاً."
  },
  {
    "id": "js-12-021",
    "topic": "Error handling",
    "difficulty": "medium",
    "question": "ما ناتج instanceof لخطأ مخصص يرث Error؟",
    "code": "class ValidationError extends Error{} try{throw new ValidationError('bad');}catch(e){console.log(e instanceof ValidationError,e instanceof Error);}",
    "options": [
      "true true",
      "true false",
      "false true",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "النسخة من subclass هي أيضاً Error."
  },
  {
    "id": "js-12-022",
    "topic": "Error handling",
    "difficulty": "medium",
    "question": "كيف تعالج أنواع أخطاء مختلفة في catch واحد؟",
    "options": [
      "مقارنة message فقط دائماً",
      "فحص instanceof أو e.name ثم معالجة كل نوع وإعادة رمي غير المعروف",
      "ابتلاع الكل",
      "استخدام finally للتمييز"
    ],
    "answer": 1,
    "explanation": "الفحص النوعي أدق من مطابقة نص الرسالة."
  },
  {
    "id": "js-12-023",
    "topic": "Error handling",
    "difficulty": "medium",
    "question": "ما ناتج try متداخل؟",
    "code": "try{try{throw new Error('inner');}catch(e){throw new Error('outer');}}catch(e){console.log(e.message);}",
    "options": [
      "inner",
      "undefined",
      "outer",
      "لا يطبع"
    ],
    "answer": 2,
    "explanation": "catch الداخلي رمى خطأ جديداً التقطه الخارجي."
  },
  {
    "id": "js-12-024",
    "topic": "Error handling",
    "difficulty": "medium",
    "question": "أين يجب وضع كود تنظيف مورد كإغلاق اتصال؟",
    "options": [
      "في بداية try فقط",
      "بعد catch دون finally رغم وجود return",
      "داخل رسالة الخطأ",
      "في finally لضمان تنفيذه عند النجاح والفشل"
    ],
    "answer": 3,
    "explanation": "finally يضمن التنظيف في مسارات الخروج."
  },
  {
    "id": "js-12-025",
    "topic": "Error handling",
    "difficulty": "hard",
    "question": "ما ناتج رمي خطأ داخل finally؟",
    "code": "try{try{throw new Error('a');}finally{throw new Error('b');}}catch(e){console.log(e.message);}",
    "options": [
      "b",
      "a",
      "ab",
      "لا يطبع"
    ],
    "answer": 0,
    "explanation": "خطأ finally يستبدل الاستثناء الجاري."
  },
  {
    "id": "js-12-026",
    "topic": "Error handling",
    "difficulty": "hard",
    "question": "ما ناتج التقاط رفض Promise باستخدام await وcatch؟",
    "code": "async function f(){try{await Promise.reject(new Error('x'));}catch(e){return e.message;}} f().then(console.log);",
    "options": [
      "خطأ غير ملتقط",
      "x",
      "undefined",
      "لا يطبع"
    ],
    "answer": 1,
    "explanation": "await داخل try يجعل رفض Promise قابلاً للالتقاط بـ catch."
  },
  {
    "id": "js-12-027",
    "topic": "Error handling",
    "difficulty": "hard",
    "question": "لماذا لا يلتقط try...catch خطأ callback مؤجل تلقائياً؟",
    "code": "try{setTimeout(()=>{throw new Error('late');},0);}catch(e){console.log('caught');}",
    "options": [
      "لأن setTimeout يلغي الأخطاء",
      "لأن throw داخل arrow ممنوع",
      "لأن callback يعمل لاحقاً بعد خروج try من call stack",
      "لأن catch يعمل قبل try"
    ],
    "answer": 2,
    "explanation": "الالتقاط متزامن مع مكدس الاستدعاء الحالي."
  },
  {
    "id": "js-12-028",
    "topic": "Error handling",
    "difficulty": "hard",
    "question": "ما الفرق بين سبب خطأ جديد وcause؟",
    "code": "try{throw new Error('low');}catch(e){throw new Error('high',{cause:e});}",
    "options": [
      "cause يلغي الخطأ الجديد",
      "cause رسالة بديلة فقط",
      "لا يمكن حفظ الأصل",
      "cause يحفظ الخطأ الأصلي سياقاً دون فقدانه عند التغليف"
    ],
    "answer": 3,
    "explanation": "خيار cause يربط الخطأ المغلف بسببه."
  },
  {
    "id": "js-12-029",
    "topic": "Error handling",
    "difficulty": "hard",
    "question": "ما ناتج فحص cause؟",
    "code": "const e=new Error('high',{cause:new Error('low')}); console.log(e.cause.message);",
    "options": [
      "low",
      "high",
      "undefined",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "cause يشير إلى كائن الخطأ الأصلي."
  },
  {
    "id": "js-12-030",
    "topic": "Error handling",
    "difficulty": "hard",
    "question": "أي ممارسة أفضل عند تحويل خطأ منخفض المستوى لرسالة مستخدم؟",
    "options": [
      "عرض stack كاملاً للمستخدم",
      "رمي/عرض رسالة آمنة مفهومة مع تسجيل التفاصيل داخلياً وحفظ cause عند الحاجة",
      "ابتلاع الخطأ وادعاء النجاح",
      "عرض بيانات حساسة للتشخيص"
    ],
    "answer": 1,
    "explanation": "الفصل بين رسالة المستخدم وتفاصيل التشخيص أكثر أماناً ووضوحاً."
  },
  {
    "id": "js-13-001",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "ما الحالات الثلاث الممكنة لكائن Promise؟",
    "options": [
      "pending ثم fulfilled أو rejected",
      "running ثم stopped أو paused",
      "open ثم closed أو locked",
      "waiting ثم success فقط"
    ],
    "answer": 0,
    "explanation": "يبدأ Promise بحالة pending، ثم يستقر إما fulfilled بقيمة أو rejected بسبب خطأ."
  },
  {
    "id": "js-13-002",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "متى تُستدعى دالة onFulfilled الممررة إلى then؟",
    "options": [
      "فور إنشاء Promise دائماً",
      "عند تحقق Promise بقيمة",
      "عند رفض Promise فقط",
      "قبل تنفيذ executor"
    ],
    "answer": 1,
    "explanation": "تُجدول onFulfilled لتعمل بعد تحقق Promise، وتستقبل قيمة التحقق."
  },
  {
    "id": "js-13-003",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "ما وظيفة catch في سلسلة Promise؟",
    "options": [
      "إلغاء Promise",
      "تحويل القيمة إلى نص",
      "معالجة حالة rejected",
      "تكرار التنفيذ تلقائياً"
    ],
    "answer": 2,
    "explanation": "catch اختصار لمعالجة الرفض، وتستقبل سبب الرفض أو الخطأ."
  },
  {
    "id": "js-13-004",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "متى يعمل callback الممرر إلى finally؟",
    "options": [
      "عند التحقق فقط",
      "عند الرفض فقط",
      "قبل بدء العملية فقط",
      "عند الاستقرار تحققاً أو رفضاً"
    ],
    "answer": 3,
    "explanation": "finally مناسب للتنظيف لأنه يعمل بعد استقرار Promise في الحالتين."
  },
  {
    "id": "js-13-005",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "ماذا تعيد دالة معلنة بـ async دائماً؟",
    "options": [
      "Promise",
      "undefined دائماً",
      "القيمة الخام مباشرة",
      "callback"
    ],
    "answer": 0,
    "explanation": "أي قيمة تعيدها async function تُغلَّف في Promise متحقق، ما لم ترمِ خطأ."
  },
  {
    "id": "js-13-006",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "ماذا يفعل await داخل async function؟",
    "options": [
      "يجمّد خيط JavaScript كله",
      "يوقف استكمال الدالة حتى يستقر Promise دون حظر الخيط",
      "يلغي بقية المهام",
      "يحوّل الكود إلى متزامن بالكامل"
    ],
    "answer": 1,
    "explanation": "await يعلّق استكمال الدالة الحالية فقط، ويبقى event loop قادراً على تنفيذ مهام أخرى."
  },
  {
    "id": "js-13-007",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "ما نتيجة Promise.resolve(5)؟",
    "options": [
      "Promise مرفوض بالقيمة 5",
      "رقم 5 مباشرة",
      "Promise متحقق بالقيمة 5",
      "Promise يبقى pending"
    ],
    "answer": 2,
    "explanation": "Promise.resolve ينشئ Promise متحققاً بالقيمة الممررة إذا لم تكن thenable."
  },
  {
    "id": "js-13-008",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "ما نتيجة Promise.reject(new Error('x'))؟",
    "options": [
      "Promise متحقق بالخطأ",
      "رمي الخطأ فوراً خارج أي سلسلة",
      "Promise pending",
      "Promise مرفوض بسبب الخطأ"
    ],
    "answer": 3,
    "explanation": "ينشئ Promise مرفوضاً، ويلزم معالجة الرفض بـ catch أو try/catch مع await."
  },
  {
    "id": "js-13-009",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "متى يعمل executor الممرر إلى new Promise؟",
    "options": [
      "مباشرة وبشكل متزامن أثناء الإنشاء",
      "بعد انتهاء كل microtasks",
      "عند أول then فقط",
      "بعد setTimeout"
    ],
    "answer": 0,
    "explanation": "executor يُستدعى فوراً أثناء إنشاء Promise، أما callbacks الخاصة بـ then فتُجدول لاحقاً."
  },
  {
    "id": "js-13-010",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "إلى أي نوع من المهام ينتمي callback الخاص بـ setTimeout؟",
    "options": [
      "microtask",
      "macrotask",
      "synchronous task",
      "render task فقط"
    ],
    "answer": 1,
    "explanation": "مؤقتات setTimeout تُجدول كمهام macrotask، وتعمل بعد إفراغ microtask queue."
  },
  {
    "id": "js-13-011",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "إلى أي قائمة تُضاف callbacks الخاصة بـ then عند استقرار Promise؟",
    "options": [
      "macrotask queue",
      "call stack مباشرة",
      "microtask queue",
      "event listener queue فقط"
    ],
    "answer": 2,
    "explanation": "ردود Promise تعمل كـ microtasks بعد انتهاء الكود المتزامن الحالي."
  },
  {
    "id": "js-13-012",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "ما ترتيب التنفيذ؟",
    "code": "console.log('A'); Promise.resolve().then(() => console.log('B')); console.log('C');",
    "options": [
      "A ثم B ثم C",
      "B ثم A ثم C",
      "A ثم C ثم B مع B قبل C",
      "A ثم C ثم B"
    ],
    "answer": 3,
    "explanation": "الكود المتزامن A وC يعمل أولاً، ثم microtask الخاصة بـ then تطبع B."
  },
  {
    "id": "js-13-013",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "ماذا يحدث عند await لقيمة ليست Promise مثل await 7؟",
    "options": [
      "تُعامل كقيمة متحقق بها ويستمر التنفيذ في microtask",
      "يحدث TypeError دائماً",
      "تتجاهل الدالة بقية الكود",
      "تتحول إلى macrotask"
    ],
    "answer": 0,
    "explanation": "await يغلّف القيمة العادية كـ Promise متحقق، واستكمال الدالة يُجدول كـ microtask."
  },
  {
    "id": "js-13-014",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "إذا رمت async function خطأ قبل أي await، فماذا يحدث؟",
    "options": [
      "ينهار البرنامج فوراً دائماً",
      "تعيد Promise مرفوضاً بذلك الخطأ",
      "تعيد undefined",
      "تعيد Promise متحققاً بالخطأ"
    ],
    "answer": 1,
    "explanation": "الخطأ داخل async function يتحول إلى رفض للـ Promise المعاد، لا إلى رمي متزامن للمستدعي."
  },
  {
    "id": "js-13-015",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "ما قيمة تحقق Promise المعاد من async () => 42؟",
    "options": [
      "undefined",
      "Promise آخر غير مستقر",
      "42",
      "لا توجد قيمة"
    ],
    "answer": 2,
    "explanation": "return 42 داخل async function يجعل Promise يتحقق بالقيمة 42."
  },
  {
    "id": "js-13-016",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "easy",
    "question": "ماذا تعيد p.then(fn)؟",
    "options": [
      "نفس p دائماً",
      "undefined",
      "قيمة fn مباشرة",
      "Promise جديداً"
    ],
    "answer": 3,
    "explanation": "then يعيد Promise جديداً يمثل نتيجة callback، وهذا أساس chaining."
  },
  {
    "id": "js-13-017",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ما ترتيب طباعة الأرقام مع setTimeout وPromise؟",
    "code": "console.log(1); setTimeout(() => console.log(2)); Promise.resolve().then(() => console.log(3)); console.log(4);",
    "options": [
      "1, 4, 3, 2",
      "1, 3, 4, 2",
      "1, 4, 2, 3",
      "1, 2, 3, 4"
    ],
    "answer": 0,
    "explanation": "المتزامن أولاً، ثم microtask الخاصة بـ Promise، ثم macrotask المؤقت."
  },
  {
    "id": "js-13-018",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "إذا أُضيف ثلاثة callbacks بـ then إلى Promise متحقق أصلاً، فبأي ترتيب تعمل؟",
    "options": [
      "بترتيب عكسي",
      "بترتيب إضافتها",
      "عشوائياً",
      "الأخير فقط يعمل"
    ],
    "answer": 1,
    "explanation": "ردود Promise تُجدول وتعمل بترتيب تسجيلها على Promise نفسه."
  },
  {
    "id": "js-13-019",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ماذا يطبع الكود بعد معالجة رفض بـ catch وإعادة قيمة؟",
    "code": "Promise.reject('e').catch(() => 10).then(v => console.log(v));",
    "options": [
      "e",
      "undefined",
      "10",
      "لا شيء"
    ],
    "answer": 2,
    "explanation": "catch عالج الرفض وأعاد 10، فأصبح Promise التالي متحققاً بالقيمة 10."
  },
  {
    "id": "js-13-020",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ماذا يحدث إذا رمى callback داخل then خطأ؟",
    "options": [
      "يُبتلع الخطأ",
      "يتحقق Promise التالي بـ undefined",
      "يتوقف event loop",
      "يُرفض Promise التالي ويصل الخطأ إلى catch لاحق"
    ],
    "answer": 3,
    "explanation": "رمي خطأ داخل then يرفض Promise المشتق، فينتقل إلى أقرب معالج رفض."
  },
  {
    "id": "js-13-021",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ماذا يطبع الكود بعد finally يعيد قيمة مختلفة؟",
    "code": "Promise.resolve(3).finally(() => 99).then(v => console.log(v));",
    "options": [
      "3",
      "99",
      "undefined",
      "لا شيء"
    ],
    "answer": 0,
    "explanation": "finally لا يغيّر قيمة التحقق الأصلية ما لم يرمِ خطأ أو يعيد Promise مرفوضاً."
  },
  {
    "id": "js-13-022",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "إذا رمى callback الخاص بـ finally خطأ بعد تحقق Promise، فما النتيجة؟",
    "options": [
      "تبقى القيمة الأصلية",
      "يُرفض Promise الناتج بخطأ finally",
      "يُتجاهل الخطأ",
      "يعمل catch السابق فقط"
    ],
    "answer": 1,
    "explanation": "خطأ finally يستبدل الاستقرار الأصلي ويجعل الناتج مرفوضاً بذلك الخطأ."
  },
  {
    "id": "js-13-023",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "بأي ترتيب تأتي نتائج Promise.all إذا استقرت الوعود بترتيب مختلف عن ترتيب الإدخال؟",
    "options": [
      "بترتيب الاستقرار",
      "بترتيب عكسي",
      "بترتيب الإدخال الأصلي",
      "حسب حجم القيمة"
    ],
    "answer": 2,
    "explanation": "Promise.all يحفظ مواضع النتائج مطابقة لترتيب عناصر المصفوفة المدخلة."
  },
  {
    "id": "js-13-024",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ماذا يفعل Promise.all عند رفض أحد الوعود؟",
    "options": [
      "ينتظر الجميع ثم يعيد النجاحات",
      "يتجاهل الرفض",
      "يعيد مصفوفة فارغة",
      "يُرفض بسبب أول رفض يحدث زمنياً"
    ],
    "answer": 3,
    "explanation": "Promise.all يفشل سريعاً عند أول رفض، رغم أن العمليات الأخرى قد تستمر في الخلفية."
  },
  {
    "id": "js-13-025",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ما ميزة Promise.allSettled مقارنة بـ Promise.all؟",
    "options": [
      "ينتظر استقرار الجميع ويعيد حالة كل واحد دون رفض بسبب عنصر",
      "يلغي العمليات البطيئة",
      "يعيد أول نجاح فقط",
      "يحوّل الأخطاء إلى قيم نجاح"
    ],
    "answer": 0,
    "explanation": "allSettled يعيد مصفوفة كائنات فيها status وقيمة أو سبب لكل Promise."
  },
  {
    "id": "js-13-026",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ماذا يعيد Promise.race؟",
    "options": [
      "أول تحقق فقط متجاهلاً الرفض",
      "نتيجة أول Promise يستقر تحققاً أو رفضاً",
      "مجموع النتائج",
      "آخر Promise يستقر"
    ],
    "answer": 1,
    "explanation": "race يتبنى استقرار أول Promise يصل إلى حالة نهائية، سواء نجاحاً أم فشلاً."
  },
  {
    "id": "js-13-027",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ماذا يعيد Promise.any؟",
    "options": [
      "أول استقرار مهما كان",
      "كل النجاحات",
      "أول تحقق، متجاهلاً الرفضات السابقة",
      "أول رفض"
    ],
    "answer": 2,
    "explanation": "any ينتظر أول نجاح، ولا يفشل إلا إذا رُفضت كل الوعود."
  },
  {
    "id": "js-13-028",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "إذا رُفضت كل الوعود في Promise.any، فبماذا يُرفض الناتج؟",
    "options": [
      "بأول خطأ فقط",
      "بآخر خطأ فقط",
      "بـ undefined",
      "بـ AggregateError يجمع الأسباب"
    ],
    "answer": 3,
    "explanation": "عند فشل الجميع يرفض any بـ AggregateError يحتوي مصفوفة errors."
  },
  {
    "id": "js-13-029",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "كيف يُعالج رفض Promise عند استخدام await؟",
    "options": [
      "بوضع await داخل try واستقبال الرفض في catch",
      "باستخدام finally فقط",
      "لا يمكن معالجته",
      "بإضافة then بعد await حتماً"
    ],
    "answer": 0,
    "explanation": "رفض Promise المنتظَر يظهر كاستثناء عند نقطة await، فيلتقطه catch المحيط."
  },
  {
    "id": "js-13-030",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "عمليتان مستقلتان تستغرق كل منهما نحو 100ms؛ ماذا يحدث عند await الأولى ثم await الثانية بالتتابع؟",
    "options": [
      "تعملان بالتوازي تلقائياً",
      "يبدأ الثاني بعد انتهاء الأول فيقترب المجموع من 200ms",
      "ينتهيان فوراً",
      "يُلغى الثاني"
    ],
    "answer": 1,
    "explanation": "await المتتابع يفرض التسلسل حتى لو كانت العمليتان مستقلتين."
  },
  {
    "id": "js-13-031",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ما الطريقة الصحيحة لبدء عمليتين مستقلتين معاً ثم انتظار نتيجتيهما؟",
    "options": [
      "await لكل واحدة قبل بدء الأخرى",
      "استخدام setTimeout فقط",
      "بدء العمليتين ثم await Promise.all عليهما",
      "استخدام forEach مع async"
    ],
    "answer": 2,
    "explanation": "بدء العمليتين أولاً ثم جمعهما بـ Promise.all يسمح بتقدمهما بالتوازي."
  },
  {
    "id": "js-13-032",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "إذا أعاد callback داخل then كائن Promise، فماذا يفعل Promise المشتق؟",
    "options": [
      "يتحقق بكائن Promise نفسه كقيمة",
      "يُرفض دائماً",
      "يتجاهله",
      "يتبنى حالته وقيمته عند استقراره"
    ],
    "answer": 3,
    "explanation": "إعادة Promise من then تجعل السلسلة تنتظره وتتبنى نتيجته، وهو flattening."
  },
  {
    "id": "js-13-033",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ما الفرق العملي بين إرجاع قيمة من then متسلسل وبين وضع then متداخل دون إرجاعه؟",
    "options": [
      "الإرجاع يجعل الخطوة التالية تنتظر القيمة أو Promise",
      "لا فرق إطلاقاً",
      "التداخل يلغي الأخطاء",
      "الإرجاع يحوّلها إلى macrotask"
    ],
    "answer": 0,
    "explanation": "دون return لا تنتظر السلسلة الخارجية العمل الداخلي ولا تلتقط أخطاءه بالضرورة."
  },
  {
    "id": "js-13-034",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "في سلسلة مرفوضة فيها then بلا معالج رفض ثم catch، ماذا يحدث؟",
    "options": [
      "يعمل then بقيمة undefined",
      "يتجاوز التنفيذ then ويصل الرفض إلى catch",
      "يتوقف عند then",
      "يتحول الرفض إلى تحقق"
    ],
    "answer": 1,
    "explanation": "الرفض ينتقل عبر حلقات then التي لا تعالج الرفض حتى يصل إلى catch."
  },
  {
    "id": "js-13-035",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ما ترتيب طباعة الحروف عند استدعاء async function فيها await؟",
    "code": "async function f(){ console.log('a'); await null; console.log('b'); } console.log('c'); f(); console.log('d');",
    "options": [
      "c, a, b, d",
      "c, d, a, b",
      "c, a, d, b",
      "a, c, d, b"
    ],
    "answer": 2,
    "explanation": "تعمل f متزامناً حتى أول await، ثم يُجدول استكمالها كـ microtask بعد d."
  },
  {
    "id": "js-13-036",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ما ترتيب تنفيذ queueMicrotask وthen إذا سُجّلا بهذا الترتيب في نفس المهمة؟",
    "options": [
      "then أولاً دائماً",
      "setTimeout بينهما",
      "عشوائي",
      "queueMicrotask أولاً ثم then بحسب ترتيب الإضافة إلى microtask queue"
    ],
    "answer": 3,
    "explanation": "كلاهما microtask، فيحترم التنفيذ ترتيب إضافتهما إلى القائمة."
  },
  {
    "id": "js-13-037",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "لماذا يعمل Promise.then قبل setTimeout(...,0) المسجل قبله؟",
    "options": [
      "لأن microtasks تُفرَّغ قبل macrotask التالية",
      "لأن setTimeout ملغي",
      "لأن Promise متزامن",
      "لأن المؤقت يحتاج ثانية كاملة"
    ],
    "answer": 0,
    "explanation": "بعد المهمة الحالية يفرّغ event loop كل microtasks قبل الانتقال إلى macrotask المؤقت."
  },
  {
    "id": "js-13-038",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ما ترتيب الطباعة بين استكمال await وcallback خاص بـ then؟",
    "code": "async function f(){ await null; console.log('a'); } f(); Promise.resolve().then(()=>console.log('b')); console.log('c');",
    "options": [
      "a, b, c",
      "c, a, b",
      "c, b, a",
      "b, c, a"
    ],
    "answer": 1,
    "explanation": "استكمال f سُجل كـ microtask قبل callback الخاص بـ then، وكلاهما بعد الكود المتزامن c."
  },
  {
    "id": "js-13-039",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "ماذا يحدث إذا استدعى executor الدالة resolve(1) ثم رمى خطأ؟",
    "options": [
      "يُرفض Promise بالخطأ",
      "يتحقق بـ undefined",
      "يبقى متحققاً بـ 1 ويُتجاهل الخطأ اللاحق",
      "يستقر مرتين"
    ],
    "answer": 2,
    "explanation": "Promise يستقر مرة واحدة فقط؛ بعد resolve لا يغيّر الرمي اللاحق حالته."
  },
  {
    "id": "js-13-040",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "medium",
    "question": "إذا مُرّر Promise إلى resolve داخل executor، فماذا يحدث؟",
    "options": [
      "يتحقق فوراً بكائن Promise",
      "يُرفض",
      "يُنسخ فوراً بقيمته الحالية",
      "يتبنى Promise الجديد حالة Promise الممرر وقيمته"
    ],
    "answer": 3,
    "explanation": "resolve مع Promise يجعل الجديد تابعاً لاستقرار الممرر، لا متحققاً بالكائن نفسه."
  },
  {
    "id": "js-13-041",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "ما ترتيب الطباعة الدقيق؟",
    "code": "console.log('1'); setTimeout(()=>console.log('2')); Promise.resolve().then(()=>{console.log('3'); queueMicrotask(()=>console.log('4'));}); queueMicrotask(()=>console.log('5')); console.log('6');",
    "options": [
      "1, 6, 3, 5, 4, 2",
      "1, 6, 5, 3, 4, 2",
      "1, 3, 5, 6, 4, 2",
      "1, 6, 3, 4, 5, 2"
    ],
    "answer": 0,
    "explanation": "بعد المتزامن: then يطبع 3 ويضيف 4 خلف 5 المسجل سابقاً، ثم يعمل المؤقت أخيراً."
  },
  {
    "id": "js-13-042",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "ما ترتيب الطباعة عند await لاستدعاء async function أخرى؟",
    "code": "async function a(){ console.log('a1'); await b(); console.log('a2'); } async function b(){ console.log('b1'); } console.log('s'); a(); console.log('e');",
    "options": [
      "s, a1, b1, a2, e",
      "s, a1, b1, e, a2",
      "s, e, a1, b1, a2",
      "a1, b1, s, e, a2"
    ],
    "answer": 1,
    "explanation": "b تعمل متزامناً عند استدعائها، لكن استكمال a بعد await يُجدول كـ microtask بعد e."
  },
  {
    "id": "js-13-043",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "ماذا يعيد await Promise.all([1, Promise.resolve(2), 3])؟",
    "options": [
      "خطأ لأن العناصر ليست كلها Promise",
      "[2] فقط",
      "[1, 2, 3]",
      "Promise داخل مصفوفة"
    ],
    "answer": 2,
    "explanation": "Promise.all يغلّف القيم العادية كوعود متحقق بها ويحفظ ترتيبها."
  },
  {
    "id": "js-13-044",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "في Promise.race بين Promise مرفوض أصلاً وPromise pending، ما النتيجة؟",
    "options": [
      "يبقى pending",
      "يتحقق بقيمة pending لاحقاً",
      "يتجاهل الرفض",
      "يُرفض بسبب Promise المستقر أولاً"
    ],
    "answer": 3,
    "explanation": "race يتبنى أول استقرار، والرفض الجاهز هو أول مستقر هنا."
  },
  {
    "id": "js-13-045",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "إذا رُفض أول Promise في Promise.any بسرعة ثم تحقق الثاني لاحقاً، فما النتيجة؟",
    "options": [
      "يتحقق بقيمة الثاني",
      "يُرفض فوراً بالأول",
      "يعيد مصفوفة الرفض والنجاح",
      "يبقى pending"
    ],
    "answer": 0,
    "explanation": "any يتجاهل الرفضات ما دام هناك احتمال نجاح لاحق، ويأخذ أول تحقق."
  },
  {
    "id": "js-13-046",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "إذا أعاد finally كائن Promise pending ثم تحقق لاحقاً، فماذا يحدث للناتج؟",
    "options": [
      "يستقر فوراً متجاهلاً Promise",
      "يتأخر استقرار الناتج حتى يستقر Promise finally ثم يحتفظ بالنتيجة الأصلية",
      "يتحقق بقيمة Promise finally",
      "يُرفض دائماً"
    ],
    "answer": 1,
    "explanation": "finally ينتظر Promise المعاد، لكن قيمة تحققه لا تستبدل القيمة الأصلية."
  },
  {
    "id": "js-13-047",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "إذا أعاد finally كائن Promise مرفوضاً بعد رفض أصلي، فبأي سبب يُرفض الناتج؟",
    "options": [
      "بالسبب الأصلي",
      "بـ undefined",
      "بسبب رفض Promise finally",
      "لا يُرفض"
    ],
    "answer": 2,
    "explanation": "رفض finally يستبدل الاستقرار الأصلي، سواء كان تحققاً أم رفضاً."
  },
  {
    "id": "js-13-048",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "ماذا يحدث إذا أعاد catch كائن Promise مرفوضاً؟",
    "options": [
      "يُعالج الرفض نهائياً",
      "يتحقق الناتج بقيمة Promise",
      "يُتجاهل",
      "يُرفض Promise التالي بسبب ذلك Promise"
    ],
    "answer": 3,
    "explanation": "إعادة Promise مرفوض من catch تنقل الرفض إلى الحلقة التالية في السلسلة."
  },
  {
    "id": "js-13-049",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "في p.then(onOk, onErr) إذا أعاد onErr قيمة عادية، فما حالة الناتج؟",
    "options": [
      "متحقق بتلك القيمة",
      "مرفوض بالسبب الأصلي",
      "pending",
      "متحقق بـ undefined حتماً"
    ],
    "answer": 0,
    "explanation": "معالج الرفض الذي يعيد قيمة يحوّل السلسلة إلى مسار التحقق، مثل catch تماماً."
  },
  {
    "id": "js-13-050",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "ماذا يطبع الكود عند استدعاء resolve مرتين داخل executor؟",
    "code": "new Promise(res=>{res(1); res(2);}).then(v=>console.log(v));",
    "options": [
      "2",
      "1",
      "1 ثم 2",
      "لا شيء"
    ],
    "answer": 1,
    "explanation": "أول resolve يستقر به Promise، والاستدعاءات اللاحقة تُتجاهل."
  },
  {
    "id": "js-13-051",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "ماذا يفعل Promise.resolve مع thenable له دالة then تستدعي resolve بقيمة؟",
    "options": [
      "يتحقق بكائن thenable نفسه",
      "يرفضه لأنه ليس Promise أصلياً",
      "يتبنى قيمته عبر استدعاء then الخاصة به",
      "ينتظر setTimeout"
    ],
    "answer": 2,
    "explanation": "Promise.resolve يفك thenable ويتبنى نتيجته بدل التحقق بالكائن نفسه."
  },
  {
    "id": "js-13-052",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "لجلب عناصر مستقلة بالتوازي مع انتظار الجميع، أي نمط صحيح؟",
    "options": [
      "for...of مع await لكل عنصر",
      "forEach مع async callback",
      "await داخل map دون Promise.all",
      "await Promise.all(items.map(fetchItem))"
    ],
    "answer": 3,
    "explanation": "map يبدأ كل العمليات ويعيد وعودها، وPromise.all ينتظرها جميعاً معاً."
  },
  {
    "id": "js-13-053",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "لماذا لا ينتظر الكود التالي اكتمال العمليات قبل طباعة done؟",
    "code": "items.forEach(async item => { await save(item); }); console.log('done');",
    "options": [
      "لأن forEach لا ينتظر Promise المعاد من async callback",
      "لأن await لا يعمل داخل forEach إطلاقاً",
      "لأن save متزامنة",
      "لأن console.log أسرع من microtask فقط"
    ],
    "answer": 0,
    "explanation": "forEach يتجاهل الوعود المعادة من callbacks، فلا توجد آلية انتظار جماعية."
  },
  {
    "id": "js-13-054",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "ما خطر دالة تعيد جدولة نفسها بلا نهاية عبر queueMicrotask؟",
    "options": [
      "تتحول إلى macrotask",
      "تستنزف microtask queue وتمنع المؤقتات والرسم من التقدم",
      "تُلغى تلقائياً",
      "تعمل مرة واحدة فقط"
    ],
    "answer": 1,
    "explanation": "microtasks تُفرَّغ بالكامل قبل المهام التالية، فإعادة الجدولة اللانهائية تحجب event loop."
  },
  {
    "id": "js-13-055",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "ما ترتيب الطباعة بين مؤقتين وPromise داخل المؤقت الأول؟",
    "code": "setTimeout(()=>{console.log('t1'); Promise.resolve().then(()=>console.log('p'));}); setTimeout(()=>console.log('t2'));",
    "options": [
      "t1, t2, p",
      "p, t1, t2",
      "t1, p, t2",
      "t2, t1, p"
    ],
    "answer": 2,
    "explanation": "بعد macrotask الأولى تُفرَّغ microtasks الناتجة عنها قبل macrotask الثانية."
  },
  {
    "id": "js-13-056",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "إذا استُدعي p.then مرتين على Promise نفسه، فكيف تتصرف السلسلتان؟",
    "options": [
      "الثانية تنتظر نتيجة الأولى",
      "تعمل الثانية فقط",
      "تتقاسمان Promise مشتقاً واحداً",
      "كل واحدة فرع مستقل يستقبل قيمة p نفسها"
    ],
    "answer": 3,
    "explanation": "التفرع من Promise واحد ينشئ سلسلتين مستقلتين، بخلاف التسلسل الخطي."
  },
  {
    "id": "js-13-057",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "إذا رمى فرع مشتق من p خطأ بينما نجح فرع آخر، فما أثر ذلك؟",
    "options": [
      "يُرفض الفرع الرامي فقط ولا يفسد الفرع الآخر ولا p",
      "يُرفض p نفسه",
      "يُرفض الفرعان",
      "يُلغى p"
    ],
    "answer": 0,
    "explanation": "لكل then مشتق حالته المستقلة؛ خطأ فرع لا يغيّر Promise الأصلي أو الفروع الأخرى."
  },
  {
    "id": "js-13-058",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "ماذا يطبع الكود الذي يجمع try وcatch وfinally مع await؟",
    "code": "async function f(){ try{ await Promise.reject('x'); }catch(e){ return 'caught'; } finally{ console.log('fin'); } } f().then(v=>console.log(v));",
    "options": [
      "caught ثم fin",
      "fin ثم caught",
      "x ثم fin",
      "fin فقط"
    ],
    "answer": 1,
    "explanation": "finally يعمل قبل اكتمال عودة الدالة، ثم يتحقق Promise الخارجي بقيمة caught."
  },
  {
    "id": "js-13-059",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "إذا كان p كائن Promise أصلياً، فماذا يعيد Promise.resolve(p)؟",
    "options": [
      "نسخة جديدة دائماً",
      "قيمة p مباشرة",
      "p نفسه",
      "Promise مرفوض"
    ],
    "answer": 2,
    "explanation": "Promise.resolve يعيد Promise الأصلي نفسه إذا مُرّر إليه مباشرة."
  },
  {
    "id": "js-13-060",
    "topic": "Promises, async/await and the event loop",
    "difficulty": "hard",
    "question": "ما النتيجة النهائية؟",
    "code": "Promise.reject('a').then(()=> 'b').finally(()=>{}).catch(e=> e + 'c').then(v=>console.log(v));",
    "options": [
      "b",
      "a",
      "undefined",
      "ac"
    ],
    "answer": 3,
    "explanation": "الرفض يتجاوز then، وfinally لا يغيّره، ثم catch يحوّل السبب a إلى القيمة ac."
  },
  {
    "id": "js-14-001",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "ماذا يعيد استدعاء fetch(url)؟",
    "options": [
      "Promise يتحقق بكائن Response",
      "كائن Response مباشرة",
      "نص JSON مباشرة",
      "callback"
    ],
    "answer": 0,
    "explanation": "fetch عملية غير متزامنة تعيد Promise يتحقق بـ Response عند وصول الرد."
  },
  {
    "id": "js-14-002",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "ما HTTP method الافتراضي في fetch إذا لم يُحدد؟",
    "options": [
      "POST",
      "GET",
      "PUT",
      "DELETE"
    ],
    "answer": 1,
    "explanation": "fetch يستخدم GET افتراضياً لطلب البيانات دون body."
  },
  {
    "id": "js-14-003",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "متى تكون response.ok مساوية true؟",
    "options": [
      "عند أي رد من الخادم",
      "عند status 404 فقط",
      "عندما يكون status بين 200 و299",
      "عند وجود body فقط"
    ],
    "answer": 2,
    "explanation": "ok اختصار للتحقق من أن status ضمن نطاق النجاح 200–299."
  },
  {
    "id": "js-14-004",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "ماذا تعيد response.json()؟",
    "options": [
      "كائناً مباشرة",
      "نصاً خاماً",
      "boolean",
      "Promise يتحقق بالبيانات بعد تحليل JSON"
    ],
    "answer": 3,
    "explanation": "قراءة body وتحليله غير متزامنة، لذلك تعيد json() كائن Promise."
  },
  {
    "id": "js-14-005",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "لقراءة body الرد كنص خام، أي دالة تُستخدم؟",
    "options": [
      "response.text()",
      "response.json()",
      "JSON.stringify()",
      "response.ok()"
    ],
    "answer": 0,
    "explanation": "text() تقرأ body كاملاً وتعيده كسلسلة نصية عبر Promise."
  },
  {
    "id": "js-14-006",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "ما وظيفة JSON.stringify(value)؟",
    "options": [
      "تحليل نص JSON إلى كائن",
      "تحويل قيمة JavaScript إلى نص JSON",
      "تشفير البيانات",
      "إرسال طلب HTTP"
    ],
    "answer": 1,
    "explanation": "stringify يحوّل الكائنات والمصفوفات والقيم إلى تمثيل JSON نصي."
  },
  {
    "id": "js-14-007",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "ما وظيفة JSON.parse(text)؟",
    "options": [
      "تحويل كائن إلى نص",
      "حذف خصائص الكائن",
      "تحليل نص JSON صالح إلى قيمة JavaScript",
      "التحقق من status"
    ],
    "answer": 2,
    "explanation": "parse هو عكس stringify: يحوّل نص JSON إلى كائن أو مصفوفة أو قيمة."
  },
  {
    "id": "js-14-008",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "ماذا يعني HTTP status 404؟",
    "options": [
      "نجاح الإنشاء",
      "خطأ داخلي في الخادم",
      "إعادة توجيه",
      "المورد المطلوب غير موجود"
    ],
    "answer": 3,
    "explanation": "404 Not Found يعني أن الخادم لم يجد المورد عند العنوان المطلوب."
  },
  {
    "id": "js-14-009",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "ماذا يشير HTTP status 500 عادة؟",
    "options": [
      "خطأ داخلي في الخادم",
      "طلب ناجح",
      "مورد غير موجود",
      "غير مصرّح"
    ],
    "answer": 0,
    "explanation": "500 Internal Server Error خطأ من جهة الخادم أثناء معالجة الطلب."
  },
  {
    "id": "js-14-010",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "أي method يُستخدم عادة لإنشاء مورد جديد بإرسال بيانات؟",
    "options": [
      "GET",
      "POST",
      "HEAD",
      "OPTIONS"
    ],
    "answer": 1,
    "explanation": "POST شائع لإنشاء موارد أو إرسال بيانات لمعالجتها على الخادم."
  },
  {
    "id": "js-14-011",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "ما قيمة Content-Type المناسبة عند إرسال JSON؟",
    "options": [
      "text/html",
      "multipart/form-data",
      "application/json",
      "image/png"
    ],
    "answer": 2,
    "explanation": "application/json يخبر الخادم أن body مكتوب بصيغة JSON."
  },
  {
    "id": "js-14-012",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "كيف تُحدد طريقة الطلب في fetch؟",
    "options": [
      "عبر response.method",
      "داخل URL فقط",
      "عبر JSON.parse",
      "بخيار method في كائن الإعدادات"
    ],
    "answer": 3,
    "explanation": "مثال: fetch(url, { method: 'POST' }) يحدد طريقة الطلب."
  },
  {
    "id": "js-14-013",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "عند إرسال كائن كـ JSON في body، ما الخطوة الصحيحة؟",
    "options": [
      "body: JSON.stringify(data) مع Content-Type مناسب",
      "body: data مباشرة دائماً",
      "وضع الكائن في headers",
      "استخدام JSON.parse(data)"
    ],
    "answer": 0,
    "explanation": "body يحتاج نصاً أو نوعاً مدعوماً، لذا يُحوَّل الكائن بـ stringify قبل الإرسال."
  },
  {
    "id": "js-14-014",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "متى يُرفض Promise الخاص بـ fetch عادة؟",
    "options": [
      "عند status 404",
      "عند فشل الشبكة أو منع الطلب أو إلغائه",
      "عند status 500",
      "عند أي status غير 200"
    ],
    "answer": 1,
    "explanation": "fetch يرفض عند أخطاء الشبكة والإلغاء، لا عند ردود HTTP ذات status خطأ."
  },
  {
    "id": "js-14-015",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "إذا رد الخادم بـ 404، فماذا يحدث لـ Promise الخاص بـ fetch؟",
    "options": [
      "يُرفض تلقائياً",
      "يُعاد الطلب تلقائياً",
      "يتحقق بـ Response ويجب فحص response.ok",
      "يتحول إلى null"
    ],
    "answer": 2,
    "explanation": "404 رد HTTP صالح من منظور fetch، لذا يلزم فحص ok أو status يدوياً."
  },
  {
    "id": "js-14-016",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "في URL مثل /search?q=js&page=2، ما الجزء بعد علامة الاستفهام؟",
    "options": [
      "fragment",
      "header",
      "path",
      "query string"
    ],
    "answer": 3,
    "explanation": "query string يحمل معاملات الطلب على شكل أزواج مفتاح وقيمة."
  },
  {
    "id": "js-14-017",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "ماذا يعني HTTP status 201؟",
    "options": [
      "تم إنشاء المورد بنجاح",
      "لا يوجد محتوى",
      "طلب غير صالح",
      "إعادة توجيه دائمة"
    ],
    "answer": 0,
    "explanation": "201 Created يُستخدم بعد إنشاء مورد جديد بنجاح، غالباً مع POST."
  },
  {
    "id": "js-14-018",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "ماذا يعني HTTP status 204؟",
    "options": [
      "غير مصرّح",
      "نجاح دون body في الرد",
      "المورد منقول",
      "خطأ في الصياغة"
    ],
    "answer": 1,
    "explanation": "204 No Content يعني نجاح الطلب دون محتوى يُعاد في body."
  },
  {
    "id": "js-14-019",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "أين يُرسل رمز الوصول عادة في طلبات API؟",
    "options": [
      "في query string دائماً",
      "في Content-Type",
      "في header باسم Authorization",
      "في اسم method"
    ],
    "answer": 2,
    "explanation": "Authorization header هو الموضع القياسي لبيانات الاعتماد مثل Bearer token."
  },
  {
    "id": "js-14-020",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "easy",
    "question": "لماذا يوجد await مرتين غالباً عند جلب JSON؟",
    "options": [
      "لأن fetch يعيد خطأين",
      "لتكرار الطلب",
      "لتحويل status إلى JSON",
      "لانتظار Response ثم انتظار قراءة body وتحليله"
    ],
    "answer": 3,
    "explanation": "await fetch ينتظر الرد، وawait response.json() ينتظر قراءة body وتحليله."
  },
  {
    "id": "js-14-021",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "ما النمط الصحيح لمعاملة HTTP error كاستثناء؟",
    "options": [
      "فحص if (!response.ok) ثم throw خطأ",
      "الاعتماد على catch وحده دون فحص",
      "فحص response.body فقط",
      "استخدام finally لرمي الخطأ دائماً"
    ],
    "answer": 0,
    "explanation": "بما أن fetch لا يرفض عند 404 أو 500، يجب فحص ok ورمي خطأ يدوياً عند الحاجة."
  },
  {
    "id": "js-14-022",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "كيف يُلغى طلب fetch جارٍ؟",
    "options": [
      "بحذف Response",
      "بإنشاء AbortController وتمرير signal ثم استدعاء abort()",
      "باستخدام JSON.stringify",
      "بتغيير method بعد الإرسال"
    ],
    "answer": 1,
    "explanation": "signal يربط الطلب بـ AbortController، واستدعاء abort يلغي الطلب ويرفض Promise."
  },
  {
    "id": "js-14-023",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "لماذا يُستخدم encodeURIComponent عند بناء query من إدخال مستخدم؟",
    "options": [
      "لتشفير البيانات سراً",
      "لتحويلها إلى JSON",
      "لترميز الرموز الخاصة حتى لا تكسر بنية URL",
      "لضغط الطلب"
    ],
    "answer": 2,
    "explanation": "رموز مثل & و= ومسافات يجب ترميزها حتى تُفسر كجزء من القيمة لا كفواصل."
  },
  {
    "id": "js-14-024",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "أي عبارة صحيحة عن أسماء HTTP headers؟",
    "options": [
      "حساسة لحالة الأحرف دائماً",
      "لا يمكن إرسال أكثر من header",
      "تُكتب داخل body فقط",
      "غير حساسة لحالة الأحرف"
    ],
    "answer": 3,
    "explanation": "Content-Type وcontent-type يشيران إلى header نفسه لأن الأسماء غير حساسة للحالة."
  },
  {
    "id": "js-14-025",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "لقراءة body الرد مرتين بصيغتين مختلفتين، ما الحل؟",
    "options": [
      "استدعاء response.clone() قبل استهلاك body",
      "استدعاء json() مرتين مباشرة",
      "إعادة fetch حتماً دون بديل",
      "قراءة status بدلاً من body"
    ],
    "answer": 0,
    "explanation": "body يُستهلك مرة واحدة، وclone قبل القراءة يمنح نسخة ثانية قابلة للقراءة."
  },
  {
    "id": "js-14-026",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "ماذا يحدث عند استدعاء response.text() بعد response.json() على الرد نفسه دون clone؟",
    "options": [
      "يعيد النص نفسه",
      "يُرفض لأن body استُهلك أصلاً",
      "يعيد كائناً فارغاً",
      "يعيد status"
    ],
    "answer": 1,
    "explanation": "تيار body يُقرأ مرة واحدة فقط، والمحاولة الثانية تفشل."
  },
  {
    "id": "js-14-027",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "ما CORS preflight request؟",
    "options": [
      "طلب GET لجلب البيانات",
      "فحص JSON محلي",
      "طلب OPTIONS يرسله المتصفح قبل طلب cross-origin غير بسيط للتحقق من السماح",
      "إعادة إرسال تلقائية بعد 500"
    ],
    "answer": 2,
    "explanation": "عند headers مخصصة أو methods معينة يتحقق المتصفح أولاً من سياسة CORS للخادم."
  },
  {
    "id": "js-14-028",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "ما أثر خيار credentials: 'include' في fetch؟",
    "options": [
      "يضيف كلمة المرور إلى URL",
      "يشفّر body",
      "يلغي CORS",
      "يرسل cookies وبيانات الاعتماد حتى لطلبات cross-origin"
    ],
    "answer": 3,
    "explanation": "include يطلب إرفاق cookies بالطلب، ويظل خاضعاً لسياسة CORS للخادم."
  },
  {
    "id": "js-14-029",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "ما الفرق الشائع بين PUT وPATCH؟",
    "options": [
      "PUT يستبدل المورد كاملاً وPATCH يعدّل جزءاً منه",
      "PATCH يحذف المورد",
      "PUT للقراءة فقط",
      "لا فرق دلالي بينهما"
    ],
    "answer": 0,
    "explanation": "PUT تحديث كامل عادة، بينما PATCH تحديث جزئي للحقول المرسلة."
  },
  {
    "id": "js-14-030",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "عند إرسال FormData عبر fetch، لماذا لا نضبط Content-Type يدوياً غالباً؟",
    "options": [
      "لأن FormData لا يحتاج body",
      "لأن المتصفح يضبط multipart مع boundary الصحيح تلقائياً",
      "لأن headers ممنوعة مع POST",
      "لأن الخادم يتجاهل النوع دائماً"
    ],
    "answer": 1,
    "explanation": "ضبط multipart/form-data يدوياً قد يفقد boundary اللازم لفصل الحقول."
  },
  {
    "id": "js-14-031",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "إذا كان body الرد نصاً غير صالح كـ JSON، فماذا تفعل response.json()؟",
    "options": [
      "تعيد null",
      "تعيد النص كما هو",
      "تُرفض بخطأ تحليل",
      "تعيد كائناً فارغاً"
    ],
    "answer": 2,
    "explanation": "فشل تحليل JSON يرفض Promise الخاص بـ json()، ويلزم catch أو try/catch."
  },
  {
    "id": "js-14-032",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "medium",
    "question": "ما سلوك fetch الافتراضي تجاه ردود redirect مثل 301؟",
    "options": [
      "يرفض Promise",
      "يعيد status 301 دون متابعة دائماً",
      "يحذف headers",
      "يتابع إعادة التوجيه تلقائياً حتى الرد النهائي"
    ],
    "answer": 3,
    "explanation": "وضع redirect الافتراضي هو follow، فيتابع المتصفح التوجيهات ضمن حدوده."
  },
  {
    "id": "js-14-033",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "hard",
    "question": "كيف تميّز إلغاء طلب fetch عن خطأ شبكة آخر في catch؟",
    "options": [
      "فحص error.name === 'AbortError'",
      "فحص response.ok",
      "مقارنة status بـ 404",
      "فحص نوع body"
    ],
    "answer": 0,
    "explanation": "الإلغاء عبر AbortController يرفض بخطأ اسمه AbortError عادة."
  },
  {
    "id": "js-14-034",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "hard",
    "question": "لفرض مهلة زمنية على fetch، أي تصميم سليم؟",
    "options": [
      "Promise.race وحده دون إلغاء الطلب الفعلي",
      "AbortController مع setTimeout لاستدعاء abort وتنظيف المؤقت بعد الانتهاء",
      "تكرار fetch كل ثانية",
      "انتظار response.json أولاً"
    ],
    "answer": 1,
    "explanation": "المهلة الفعالة تلغي الطلب نفسه عبر signal، وتنظيف المؤقت يمنع إلغاءً متأخراً بلا داعٍ."
  },
  {
    "id": "js-14-035",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "hard",
    "question": "لماذا قد يفشل await response.json() بعد رد 204 ناجح؟",
    "options": [
      "لأن 204 يعني خطأ خادم",
      "لأن fetch رفض",
      "لأن body فارغ ولا يحتوي JSON صالحاً",
      "لأن ok تكون false"
    ],
    "answer": 2,
    "explanation": "204 بلا محتوى، فيجب فحص status أو قراءة text قبل محاولة تحليل JSON."
  },
  {
    "id": "js-14-036",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "hard",
    "question": "لجلب عدة موارد مع عرض الناجح منها رغم فشل بعضها، أي أداة أنسب؟",
    "options": [
      "Promise.race",
      "Promise.any",
      "await متتابع دون catch",
      "Promise.allSettled ثم فحص حالة كل نتيجة"
    ],
    "answer": 3,
    "explanation": "allSettled لا يفشل كلياً بفشل عنصر، فيتيح معالجة النجاحات والفشل منفصلاً."
  },
  {
    "id": "js-14-037",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "hard",
    "question": "لماذا إعادة محاولة POST تلقائياً أخطر من إعادة GET؟",
    "options": [
      "لأن POST قد يكرر إنشاء مورد إذا وصل الطلب الأول فعلاً",
      "لأن POST لا يعمل مع fetch",
      "لأن GET يغيّر الخادم دائماً",
      "لأن POST بلا status"
    ],
    "answer": 0,
    "explanation": "GET آمن وقابل للتكرار دلالياً، بينما POST غير idempotent عادة وقد يكرر الأثر."
  },
  {
    "id": "js-14-038",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "hard",
    "question": "ماذا يتيح response.body.getReader()؟",
    "options": [
      "تعديل status",
      "قراءة body تدريجياً على شكل chunks أثناء وصوله",
      "إلغاء CORS",
      "تحويل JSON إلى كائن فوراً"
    ],
    "answer": 1,
    "explanation": "reader يقرأ التيار أجزاءً متتابعة، وهو مفيد للردود الكبيرة أو المتدفقة."
  },
  {
    "id": "js-14-039",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "hard",
    "question": "في التخزين المؤقت الشرطي، ماذا يعني رد 304؟",
    "options": [
      "المورد حُذف",
      "طلب غير مصرّح",
      "المورد لم يتغير ويمكن استخدام النسخة المخزنة",
      "خطأ تحليل JSON"
    ],
    "answer": 2,
    "explanation": "304 Not Modified يرد على طلب شرطي مثل If-None-Match مع ETag."
  },
  {
    "id": "js-14-040",
    "topic": "Fetch, JSON and HTTP basics",
    "difficulty": "hard",
    "question": "ما ميزة URL وsearchParams عند بناء رابط بمعاملات؟",
    "options": [
      "يلغيان الحاجة إلى الخادم",
      "يحوّلان الطلب إلى POST",
      "يخفيان المعاملات عن الشبكة",
      "يرمّزان القيم ويديران المعاملات بأمان بدل التجميع اليدوي للنص"
    ],
    "answer": 3,
    "explanation": "searchParams.set يرمّز القيم الخاصة ويمنع أخطاء فواصل query اليدوية."
  },
  {
    "id": "js-15-001",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ماذا يعيد document.querySelector('.item')؟",
    "options": [
      "أول عنصر مطابق أو null",
      "كل العناصر المطابقة",
      "مصفوفة دائماً",
      "نص العنصر"
    ],
    "answer": 0,
    "explanation": "querySelector يعيد أول عنصر يطابق selector أو null عند عدم وجوده."
  },
  {
    "id": "js-15-002",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ماذا يعيد document.querySelectorAll('.item')؟",
    "options": [
      "عنصراً واحداً",
      "NodeList بكل العناصر المطابقة",
      "HTMLCollection حية",
      "كائناً عادياً"
    ],
    "answer": 1,
    "explanation": "querySelectorAll يعيد NodeList ثابتة تحتوي كل العناصر المطابقة وقت الاستدعاء."
  },
  {
    "id": "js-15-003",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "أي دالة تجلب عنصراً بواسطة id مباشرة؟",
    "options": [
      "querySelectorAll",
      "getElementsByClassName",
      "getElementById",
      "createElement"
    ],
    "answer": 2,
    "explanation": "getElementById يبحث عن عنصر بمعرفه ويعيد العنصر أو null."
  },
  {
    "id": "js-15-004",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "لإدراج نص قادم من المستخدم بأمان دون تفسيره كـ HTML، ما الأفضل؟",
    "options": [
      "innerHTML",
      "outerHTML",
      "document.write",
      "textContent"
    ],
    "answer": 3,
    "explanation": "textContent يعامل القيمة كنص، فيمنع حقن وسوم أو سكربتات عبر innerHTML."
  },
  {
    "id": "js-15-005",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "كيف يُنشأ عنصر div جديد في الذاكرة؟",
    "options": [
      "document.createElement('div')",
      "document.newElement('div')",
      "element.create('div')",
      "new DOM('div')"
    ],
    "answer": 0,
    "explanation": "createElement ينشئ عنصراً غير مرتبط بالصفحة حتى يُضاف إلى DOM."
  },
  {
    "id": "js-15-006",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ماذا تفعل parent.append(child)؟",
    "options": [
      "تحذف child",
      "تضيف child في نهاية أبناء parent",
      "تنسخ parent",
      "تخفي child"
    ],
    "answer": 1,
    "explanation": "append يدرج العقدة أو النص في نهاية العنصر الأب."
  },
  {
    "id": "js-15-007",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "كيف يُزال عنصر من DOM؟",
    "options": [
      "element.hide()",
      "element.delete()",
      "element.remove()",
      "element.clear()"
    ],
    "answer": 2,
    "explanation": "remove() يفصل العنصر عن أبيه في شجرة DOM."
  },
  {
    "id": "js-15-008",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "كيف تُضاف class باسم active إلى عنصر؟",
    "options": [
      "element.class.add('active')",
      "element.addClass('active')",
      "element.style.class = 'active'",
      "element.classList.add('active')"
    ],
    "answer": 3,
    "explanation": "classList يوفر add وremove وtoggle وcontains لإدارة classes."
  },
  {
    "id": "js-15-009",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ماذا تفعل classList.toggle('open')؟",
    "options": [
      "تضيف class إن غابت وتزيلها إن وجدت",
      "تضيفها دائماً",
      "تزيل كل classes",
      "تغيّر id"
    ],
    "answer": 0,
    "explanation": "toggle يبدّل وجود class، وهو مناسب لحالات الفتح والإغلاق."
  },
  {
    "id": "js-15-010",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "كيف يُضبط لون نص عنصر مباشرة من JavaScript؟",
    "options": [
      "element.color = 'red'",
      "element.style.color = 'red'",
      "element.css.color = 'red'",
      "element.setStyle('color')"
    ],
    "answer": 1,
    "explanation": "style يمثل inline styles، وخصائص CSS المركبة تُكتب camelCase مثل backgroundColor."
  },
  {
    "id": "js-15-011",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "كيف تُضبط attribute مثل title على عنصر؟",
    "options": [
      "element.titleAttr('x')",
      "element.set('title','x')",
      "element.setAttribute('title','x')",
      "element.attribute.title = 'x'"
    ],
    "answer": 2,
    "explanation": "setAttribute يضبط قيمة attribute بالاسم والقيمة الممررين."
  },
  {
    "id": "js-15-012",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ماذا تعيد getAttribute عند غياب attribute؟",
    "options": [
      "سلسلة فارغة دائماً",
      "undefined",
      "false",
      "null"
    ],
    "answer": 3,
    "explanation": "getAttribute يعيد قيمة attribute كنص أو null إذا لم يوجد."
  },
  {
    "id": "js-15-013",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ما الطريقة القياسية للاستماع إلى click على زر؟",
    "options": [
      "button.addEventListener('click', handler)",
      "button.on('click', handler)",
      "button.listen('click')",
      "button.clickHandler = handler فقط"
    ],
    "answer": 0,
    "explanation": "addEventListener يسجل handler لحدث معين دون استبدال مستمعين آخرين."
  },
  {
    "id": "js-15-014",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "إلى ماذا يشير event.target؟",
    "options": [
      "العنصر الذي سُجل عليه المستمع دائماً",
      "العنصر الذي نشأ عنده الحدث فعلياً",
      "نافذة المتصفح",
      "العنصر الأب دائماً"
    ],
    "answer": 1,
    "explanation": "target هو أعمق عنصر وقع عليه الحدث، وقد يختلف عن currentTarget."
  },
  {
    "id": "js-15-015",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "لماذا يُستدعى event.preventDefault() في معالج submit؟",
    "options": [
      "لإيقاف bubbling",
      "لحذف النموذج",
      "لمنع الإرسال الافتراضي وإعادة تحميل الصفحة",
      "لتعطيل الزر"
    ],
    "answer": 2,
    "explanation": "preventDefault يمنع السلوك الافتراضي للمتصفح، مثل إرسال النموذج أو اتباع رابط."
  },
  {
    "id": "js-15-016",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "كيف تُقرأ قيمة حقل إدخال نصي؟",
    "options": [
      "input.text",
      "input.content",
      "input.getValue()",
      "input.value"
    ],
    "answer": 3,
    "explanation": "خاصية value تحمل القيمة الحالية لحقول الإدخال."
  },
  {
    "id": "js-15-017",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "كيف يُعطَّل زر برمجياً؟",
    "options": [
      "button.disabled = true",
      "button.disable()",
      "button.active = false",
      "button.style.disabled = true"
    ],
    "answer": 0,
    "explanation": "disabled خاصية منطقية تمنع التفاعل مع عناصر التحكم عند true."
  },
  {
    "id": "js-15-018",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ماذا تعيد element.parentElement؟",
    "options": [
      "أول ابن",
      "العنصر الأب أو null",
      "أقرب شقيق",
      "جذر المستند دائماً"
    ],
    "answer": 1,
    "explanation": "parentElement يعيد الأب إذا كان عنصراً، أو null عند عدم وجوده."
  },
  {
    "id": "js-15-019",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ماذا تحتوي element.children؟",
    "options": [
      "كل العقد النصية والعناصر",
      "خصائص CSS",
      "العناصر الأبناء فقط في HTMLCollection",
      "الأحفاد جميعاً"
    ],
    "answer": 2,
    "explanation": "children يقتصر على العناصر الأبناء المباشرين، بخلاف childNodes."
  },
  {
    "id": "js-15-020",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ما وظيفة element.closest('.card')؟",
    "options": [
      "جلب أول ابن مطابق",
      "جلب الشقيق التالي",
      "حذف أقرب عنصر",
      "الصعود من العنصر وأسلافه لإيجاد أول مطابق أو null"
    ],
    "answer": 3,
    "explanation": "closest يبدأ بالعنصر نفسه ثم يصعد في الأسلاف بحثاً عن selector."
  },
  {
    "id": "js-15-021",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ماذا تعيد element.matches('.active')؟",
    "options": [
      "true إذا طابق العنصر selector",
      "أول عنصر مطابق",
      "عدد المطابقات",
      "قائمة classes"
    ],
    "answer": 0,
    "explanation": "matches يختبر العنصر نفسه ضد selector ويعيد قيمة منطقية."
  },
  {
    "id": "js-15-022",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "كيف تُقرأ قيمة data-id=\"7\" من عنصر؟",
    "options": [
      "element.data.id",
      "element.dataset.id",
      "element.attribute.id",
      "element.id.data"
    ],
    "answer": 1,
    "explanation": "dataset يعرّض خصائص data-*، فتصبح data-id هي dataset.id كنص."
  },
  {
    "id": "js-15-023",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ماذا يحدث عند تعيين element.innerHTML = '<b>Hi</b>'؟",
    "options": [
      "يظهر النص حرفياً",
      "يُحذف العنصر",
      "يُحلَّل النص كـ HTML ويُنشأ عنصر b",
      "يتحول إلى attribute"
    ],
    "answer": 2,
    "explanation": "innerHTML يحلّل السلسلة كوسوم HTML، لذلك يجب الحذر مع إدخال المستخدم."
  },
  {
    "id": "js-15-024",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "إلى ماذا يشير document.body؟",
    "options": [
      "عنصر head",
      "كل نص الصفحة",
      "نافذة المتصفح",
      "عنصر body في المستند"
    ],
    "answer": 3,
    "explanation": "document.body اختصار للوصول إلى عنصر body الحالي."
  },
  {
    "id": "js-15-025",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ماذا تحتوي event.type داخل معالج حدث؟",
    "options": [
      "اسم الحدث مثل click",
      "نوع العنصر",
      "قيمة الإدخال",
      "اسم class"
    ],
    "answer": 0,
    "explanation": "type يحدد نوع الحدث الذي وقع، مثل click أو keydown."
  },
  {
    "id": "js-15-026",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "في حدث keydown، أي خاصية تعطي المفتاح المضغوط؟",
    "options": [
      "event.value",
      "event.key",
      "event.target.key دائماً",
      "event.codeName"
    ],
    "answer": 1,
    "explanation": "event.key يعطي قيمة المفتاح، مثل Enter أو حرفاً مطبوعاً."
  },
  {
    "id": "js-15-027",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ما الفرق بين حدثي input وchange على حقل نصي؟",
    "options": [
      "input عند فقدان التركيز فقط",
      "change عند كل حرف",
      "input عند كل تعديل للقيمة وchange عند تأكيد التغيير غالباً بفقدان التركيز",
      "لا فرق بينهما"
    ],
    "answer": 2,
    "explanation": "input فوري مع كل تغيير، بينما change ينتظر التزام القيمة عادة عند مغادرة الحقل."
  },
  {
    "id": "js-15-028",
    "topic": "DOM and events",
    "difficulty": "easy",
    "question": "ماذا تفعل input.focus()؟",
    "options": [
      "تحذف قيمة الحقل",
      "ترسل النموذج",
      "تعطّل الحقل",
      "تنقل تركيز لوحة المفاتيح إلى الحقل"
    ],
    "answer": 3,
    "explanation": "focus() يجعل العنصر هو العنصر المركّز عليه لاستقبال إدخال لوحة المفاتيح."
  },
  {
    "id": "js-15-029",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "عند النقر على زر داخل div، وبوجود مستمعي click على كليهما، ما ترتيب bubbling الافتراضي؟",
    "options": [
      "الزر ثم div",
      "div ثم الزر",
      "الزر فقط",
      "div فقط"
    ],
    "answer": 0,
    "explanation": "في مرحلة bubbling يصعد الحدث من الهدف إلى الأسلاف بالترتيب."
  },
  {
    "id": "js-15-030",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "ما مرحلة capturing في انتشار الحدث؟",
    "options": [
      "صعود الحدث من الهدف إلى الجذر",
      "نزول الحدث من الجذر نحو الهدف قبل مرحلة الهدف",
      "تنفيذ السلوك الافتراضي",
      "حذف المستمعين"
    ],
    "answer": 1,
    "explanation": "capturing يمر من الأسلاف الأعلى إلى الهدف، ثم تأتي مرحلة الهدف ثم bubbling."
  },
  {
    "id": "js-15-031",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "ماذا تفعل event.stopPropagation()؟",
    "options": [
      "تمنع السلوك الافتراضي",
      "تحذف العنصر",
      "تمنع انتقال الحدث إلى مستمعي عناصر أخرى في مسار الانتشار",
      "توقف كل JavaScript"
    ],
    "answer": 2,
    "explanation": "stopPropagation يوقف صعود أو نزول الحدث، لكنه لا يمنع السلوك الافتراضي."
  },
  {
    "id": "js-15-032",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "ما الفرق بين stopPropagation وstopImmediatePropagation؟",
    "options": [
      "لا فرق",
      "الأولى تمنع الافتراضي",
      "الثانية تحذف العنصر",
      "الثانية تمنع أيضاً بقية مستمعي العنصر نفسه للحدث نفسه"
    ],
    "answer": 3,
    "explanation": "stopImmediatePropagation يوقف الانتشار ويمنع المستمعين اللاحقين على العقدة نفسها."
  },
  {
    "id": "js-15-033",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "ما فكرة event delegation؟",
    "options": [
      "وضع مستمع على أب مشترك والاعتماد على bubbling لمعالجة أبناء كثيرين",
      "نسخ المستمع لكل ابن",
      "إلغاء bubbling",
      "استخدام inline handlers"
    ],
    "answer": 0,
    "explanation": "التفويض يقلل المستمعين ويعمل مع العناصر المضافة لاحقاً داخل الأب."
  },
  {
    "id": "js-15-034",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "في مستمع مسجل على ul ونقر على li بداخلها، ما قيمتا target وcurrentTarget؟",
    "options": [
      "كلاهما ul",
      "target هو li وcurrentTarget هو ul",
      "target هو ul وcurrentTarget هو li",
      "كلاهما li"
    ],
    "answer": 1,
    "explanation": "target منشأ الحدث، وcurrentTarget العنصر الذي يعمل مستمعه حالياً."
  },
  {
    "id": "js-15-035",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "ماذا يفعل خيار { once: true } في addEventListener؟",
    "options": [
      "يمنع bubbling",
      "يجعل الحدث متزامناً",
      "يزيل المستمع تلقائياً بعد أول استدعاء",
      "يكرر المستمع مرة كل ثانية"
    ],
    "answer": 2,
    "explanation": "once مناسب لمعالج يجب أن يعمل مرة واحدة فقط."
  },
  {
    "id": "js-15-036",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "لماذا يُستخدم { passive: true } مع مستمعي touchstart أو wheel؟",
    "options": [
      "لمنع الحدث",
      "لزيادة bubbling",
      "لحذف المستمع بعد مرة",
      "لإخبار المتصفح أن المستمع لن يستدعي preventDefault فيحسّن التمرير"
    ],
    "answer": 3,
    "explanation": "passive يسمح للمتصفح ببدء التمرير دون انتظار المستمع."
  },
  {
    "id": "js-15-037",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "لإزالة مستمع بـ removeEventListener بنجاح، ما المطلوب؟",
    "options": [
      "تمرير مرجع الدالة نفسه ونفس خيار capture المستخدم عند التسجيل",
      "تمرير دالة مجهولة جديدة مطابقة نصياً",
      "حذف العنصر",
      "استدعاء stopPropagation"
    ],
    "answer": 0,
    "explanation": "الإزالة تطابق نوع الحدث ومرجع callback وcapture، لا نص الدالة."
  },
  {
    "id": "js-15-038",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "ما الفرق بين NodeList من querySelectorAll وHTMLCollection من getElementsByClassName؟",
    "options": [
      "كلاهما حي دائماً",
      "الأولى ثابتة والثانية حية تتحدث مع تغير DOM",
      "الأولى حية والثانية ثابتة",
      "لا فرق"
    ],
    "answer": 1,
    "explanation": "HTMLCollection الحية تعكس تغييرات DOM، بينما نتيجة querySelectorAll لقطة ثابتة."
  },
  {
    "id": "js-15-039",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "كيف يُدرج عنصر جديد مباشرة قبل عنصر موجود؟",
    "options": [
      "existing.append(newEl)",
      "existing.remove(newEl)",
      "existing.before(newEl)",
      "existing.after(newEl)"
    ],
    "answer": 2,
    "explanation": "before يدرج العقدة كشقيق سابق مباشرة، وafter كشقيق لاحق."
  },
  {
    "id": "js-15-040",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "ماذا تفعل oldEl.replaceWith(newEl)؟",
    "options": [
      "تنسخ oldEl داخل newEl",
      "تضيف newEl ابناً لـ oldEl",
      "تخفي oldEl فقط",
      "تستبدل oldEl بـ newEl في موضعه"
    ],
    "answer": 3,
    "explanation": "replaceWith يزيل العنصر الأصلي من الشجرة ويضع البديل مكانه."
  },
  {
    "id": "js-15-041",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "ما أثر cloneNode(true) مقارنة بـ cloneNode(false)؟",
    "options": [
      "true ينسخ العنصر وأبناءه بعمق، وfalse ينسخ العنصر وحده",
      "true يحذف الأبناء",
      "false ينسخ الأحداث",
      "لا فرق"
    ],
    "answer": 0,
    "explanation": "المعامل deep عند true يشمل كل الأحفاد في النسخة."
  },
  {
    "id": "js-15-042",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "لماذا قد يرسل زر داخل form النموذج عند النقر دون قصد؟",
    "options": [
      "لأن كل زر disabled افتراضياً",
      "لأن type الافتراضي للزر داخل form هو submit",
      "لأن click يتحول إلى change",
      "لأن form بلا action دائماً"
    ],
    "answer": 1,
    "explanation": "يجب ضبط type=\"button\" للأزرار التي لا تهدف إلى إرسال النموذج."
  },
  {
    "id": "js-15-043",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "لماذا يعمل event delegation مع عناصر تُضاف لاحقاً بينما المستمعات المباشرة لا تعمل عليها؟",
    "options": [
      "لأن العناصر الجديدة بلا أحداث",
      "لأن bubbling ملغي للجديد",
      "لأن المستمع على الأب موجود أصلاً ويستقبل أحداث الأبناء الصاعدة",
      "لأن DOM يعيد تسجيل المستمعات"
    ],
    "answer": 2,
    "explanation": "الحدث يصعد من العنصر الجديد إلى الأب الذي يحمل المستمع."
  },
  {
    "id": "js-15-044",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "أي ممارسة تفتح باب XSS عند عرض تعليق مستخدم؟",
    "options": [
      "textContent = comment",
      "createTextNode(comment)",
      "dataset.comment = comment",
      "innerHTML = comment دون تعقيم"
    ],
    "answer": 3,
    "explanation": "innerHTML يفسر وسوماً وسمات خطرة في إدخال المستخدم، بينما النص الآمن لا يفسرها."
  },
  {
    "id": "js-15-045",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "لماذا يُفضَّل تجميع إضافات DOM كثيرة قبل إدراجها مرة واحدة؟",
    "options": [
      "لتقليل عمليات reflow وإعادة الرسم المتكررة",
      "لمنع الأحداث",
      "لتحويل العناصر إلى نص",
      "لإلغاء CSS"
    ],
    "answer": 0,
    "explanation": "الإدراج الجماعي يقلل عمل التخطيط والرسم مقارنة بإضافات متفرقة متتابعة."
  },
  {
    "id": "js-15-046",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "ما فائدة DocumentFragment عند بناء قائمة كبيرة؟",
    "options": [
      "تخزين دائم في المتصفح",
      "تجميع العقد خارج الشجرة ثم إدراجها دفعة واحدة دون عقدة وسيطة في الناتج",
      "تشفير العناصر",
      "منع bubbling"
    ],
    "answer": 1,
    "explanation": "عند إدراج fragment تنتقل أبناؤه إلى DOM ولا يظهر هو نفسه كعنصر."
  },
  {
    "id": "js-15-047",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "ماذا يعني classList.toggle('active', isActive)؟",
    "options": [
      "تبديل عشوائي",
      "حذف class دائماً",
      "إضافة class إذا كان isActive صحيحاً وإزالتها إذا كان خطأ",
      "إضافة class مرتين"
    ],
    "answer": 2,
    "explanation": "المعامل الثاني force يجعل toggle يعكس حالة منطقية محددة."
  },
  {
    "id": "js-15-048",
    "topic": "DOM and events",
    "difficulty": "medium",
    "question": "في معالج مفوَّض، لماذا نفحص نتيجة closest قبل استخدامها؟",
    "options": [
      "لأنها تعيد مصفوفة",
      "لأنها تحذف العنصر",
      "لأنها تعيد event",
      "لأنها قد تعيد null إذا لم يوجد سلف مطابق"
    ],
    "answer": 3,
    "explanation": "النقر قد يقع خارج العنصر المستهدف، فيجب التعامل مع null بأمان."
  },
  {
    "id": "js-15-049",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "أب وابن لكل منهما مستمعا click أحدهما capture والآخر bubble، والنقر على الابن. ما الترتيب؟",
    "options": [
      "capture الأب، ثم مستمعا الابن بترتيب تسجيلهما، ثم bubble الأب",
      "bubble الأب، ثم الابن، ثم capture الأب",
      "الابن ثم capture الأب ثم bubble الأب",
      "capture الأب ثم bubble الأب ثم الابن"
    ],
    "answer": 0,
    "explanation": "يمر الحدث نزولاً capture، وعند الهدف تعمل المستمعات بترتيب التسجيل، ثم يصعد bubble."
  },
  {
    "id": "js-15-050",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "إذا استدعى مستمع capture على أب دالة stopPropagation، فهل يصل الحدث إلى الهدف؟",
    "options": [
      "نعم دائماً",
      "لا، يتوقف الانتشار قبل بلوغ الهدف",
      "يصل إلى الهدف دون bubbling فقط",
      "يتحول إلى حدث آخر"
    ],
    "answer": 1,
    "explanation": "إيقاف الانتشار في مرحلة النزول يمنع وصول الحدث إلى العناصر الأعمق."
  },
  {
    "id": "js-15-051",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "زر يحتوي span، والمستمع المفوَّض على الحاوية. ما الطريقة السليمة لمعرفة الزر المنقور؟",
    "options": [
      "افتراض أن target هو الزر دائماً",
      "فحص currentTarget فقط",
      "استخدام event.target.closest('button')",
      "قراءة أول ابن للحاوية"
    ],
    "answer": 2,
    "explanation": "target قد يكون span الداخلي، وclosest يصعد إلى الزر المقصود."
  },
  {
    "id": "js-15-052",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "لماذا قد يتخطى التكرار على HTMLCollection حية عناصر عند حذفها أثناء الحلقة؟",
    "options": [
      "لأن الحذف يوقف JavaScript",
      "لأن HTMLCollection ثابتة",
      "لأن الفهارس تبدأ من 1",
      "لأن القائمة تتقلص وتنزاح العناصر بينما يتقدم المؤشر"
    ],
    "answer": 3,
    "explanation": "الحذف أثناء التكرار الأمامي على قائمة حية يزيح العنصر التالي إلى موضع تم تجاوزه."
  },
  {
    "id": "js-15-053",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "ما أثر إعادة تعيين innerHTML لحاوية تحتوي عناصر بمستمعات وحالة إدخال؟",
    "options": [
      "تُستبدل العقد فتضيع المستمعات والحالة المرتبطة بالعقد القديمة",
      "تبقى المستمعات والحالة كما هي",
      "تُنقل المستمعات تلقائياً",
      "يُحفظ تركيز الإدخال دائماً"
    ],
    "answer": 0,
    "explanation": "innerHTML يبني عقداً جديدة، فلا تنتقل مستمعات أو حالة العقد المستبدلة."
  },
  {
    "id": "js-15-054",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "داخل مستمع عادي function (غير سهمي) مسجل بـ addEventListener، إلى ماذا يشير this؟",
    "options": [
      "إلى window دائماً",
      "إلى currentTarget الذي يعمل مستمعه",
      "إلى target دائماً حتى مع التفويض",
      "إلى undefined"
    ],
    "answer": 1,
    "explanation": "المتصفح يستدعي المستمع العادي بـ this مساوياً للعنصر الحالي، بينما السهمي يرث this المحيط."
  },
  {
    "id": "js-15-055",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "لإطلاق حدث مخصص يصعد إلى الأسلاف ويحمل بيانات، ما الصياغة الصحيحة؟",
    "options": [
      "new Event('save') دون خيارات",
      "element.click('save')",
      "element.dispatchEvent(new CustomEvent('save', { bubbles: true, detail: data }))",
      "document.trigger('save')"
    ],
    "answer": 2,
    "explanation": "CustomEvent يحمل detail، وخيار bubbles يسمح بالصعود لالتقاطه بالتفويض."
  },
  {
    "id": "js-15-056",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "متى تُسلَّم إشعارات MutationObserver عادة؟",
    "options": [
      "متزامناً مع كل تغيير",
      "بعد ثانية ثابتة",
      "عند إغلاق الصفحة",
      "كـ microtask بعد انتهاء المهمة الحالية وتجميع التغييرات"
    ],
    "answer": 3,
    "explanation": "MutationObserver يجمع سجلات التغيير ويسلمها دفعة واحدة في microtask."
  },
  {
    "id": "js-15-057",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "لماذا يُفضَّل requestAnimationFrame لتحريك عناصر بصرياً على setTimeout؟",
    "options": [
      "لأنه يزامن callback مع إطار الرسم التالي للمتصفح",
      "لأنه يعمل متزامناً",
      "لأنه يلغي الحاجة إلى CSS",
      "لأنه macrotask أسرع دائماً"
    ],
    "answer": 0,
    "explanation": "requestAnimationFrame يعمل قبل الرسم التالي، فيمنح حركة أنعم ومتزامنة مع الشاشة."
  },
  {
    "id": "js-15-058",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "ماذا يحدث عند استدعاء preventDefault داخل مستمع passive؟",
    "options": [
      "يمنع التمرير بفعالية",
      "يُتجاهل أثره وقد يحذر المتصفح في وحدة التحكم",
      "يحذف المستمع",
      "يوقف bubbling"
    ],
    "answer": 1,
    "explanation": "passive وعد بعدم منع السلوك الافتراضي، لذا لا يعمل preventDefault داخله."
  },
  {
    "id": "js-15-059",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "أي حدث تركيز يصعد bubbling ويمكن تفويضه على حاوية؟",
    "options": [
      "focus",
      "blur",
      "focusin",
      "mouseenter"
    ],
    "answer": 2,
    "explanation": "focusin يصعد من العنصر المركّز، بينما focus نفسه لا يصعد."
  },
  {
    "id": "js-15-060",
    "topic": "DOM and events",
    "difficulty": "hard",
    "question": "ما الفرق بين mouseenter وmouseover؟",
    "options": [
      "كلاهما يصعد دائماً",
      "mouseover لا يصعد",
      "mouseenter يعمل عند كل ابن",
      "mouseenter لا يصعد ولا يتكرر عند الانتقال بين أبناء العنصر، بينما mouseover يصعد"
    ],
    "answer": 3,
    "explanation": "mouseover يتفاعل مع الانتقالات بين الأبناء ويصعد، وmouseenter يخص حدود العنصر ككل."
  },
  {
    "id": "js-16-001",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "ما خاصية localStorage الأساسية؟",
    "options": [
      "يحفظ بيانات نصية تبقى بعد إغلاق المتصفح حتى تُحذف",
      "يُمسح عند كل إعادة تحميل",
      "يُرسل تلقائياً مع كل طلب",
      "يحفظ كائنات حية بمراجعها"
    ],
    "answer": 0,
    "explanation": "localStorage تخزين دائم نسبياً ضمن origin نفسه ولا تنتهي بإغلاق التبويب."
  },
  {
    "id": "js-16-002",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "متى تنتهي بيانات sessionStorage عادة؟",
    "options": [
      "بعد سنة",
      "عند إغلاق جلسة التبويب",
      "عند إعادة تحميل الصفحة",
      "عند تغيير class"
    ],
    "answer": 1,
    "explanation": "sessionStorage مرتبط بجلسة التبويب، ويبقى عبر إعادة التحميل داخل الجلسة نفسها."
  },
  {
    "id": "js-16-003",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "كيف تُحفظ قيمة وتُقرأ في localStorage؟",
    "options": [
      "localStorage.save وlocalStorage.load",
      "localStorage.put وlocalStorage.fetch",
      "localStorage.setItem(key, value) وlocalStorage.getItem(key)",
      "localStorage.write وlocalStorage.read"
    ],
    "answer": 2,
    "explanation": "setItem للحفظ وgetItem للقراءة، والقيم والمفاتيح نصوص."
  },
  {
    "id": "js-16-004",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "كيف يُحذف مفتاح واحد من localStorage؟",
    "options": [
      "localStorage.delete(key)",
      "localStorage.clear(key)",
      "delete localStorage.key حتماً",
      "localStorage.removeItem(key)"
    ],
    "answer": 3,
    "explanation": "removeItem يحذف المفتاح المحدد دون مسح بقية البيانات."
  },
  {
    "id": "js-16-005",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "ماذا تفعل localStorage.clear()؟",
    "options": [
      "تمسح كل مفاتيح localStorage الخاصة بـ origin الحالي",
      "تحذف مفتاحاً واحداً",
      "تمسح cookies فقط",
      "تعيد تحميل الصفحة"
    ],
    "answer": 0,
    "explanation": "clear يزيل جميع العناصر المخزنة لهذا origin، فيجب الحذر عند استخدامه."
  },
  {
    "id": "js-16-006",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "كيف يُحفظ كائن في localStorage؟",
    "options": [
      "setItem(key, object) ويبقى كائناً",
      "setItem(key, JSON.stringify(object))",
      "setItem(key, object.toString()) دائماً",
      "لا يمكن حفظ أي بيانات مركبة"
    ],
    "answer": 1,
    "explanation": "التخزين نصي، لذا يُحوَّل الكائن إلى JSON قبل الحفظ."
  },
  {
    "id": "js-16-007",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "كيف يُسترجع كائن حُفظ بصيغة JSON في localStorage؟",
    "options": [
      "JSON.stringify(getItem(key))",
      "getItem(key).object",
      "JSON.parse(getItem(key))",
      "parseInt(getItem(key))"
    ],
    "answer": 2,
    "explanation": "JSON.parse يعيد بناء الكائن من النص المخزن."
  },
  {
    "id": "js-16-008",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "ماذا تعيد localStorage.getItem لمفتاح غير موجود؟",
    "options": [
      "undefined",
      "سلسلة فارغة",
      "false",
      "null"
    ],
    "answer": 3,
    "explanation": "غياب المفتاح يعيد null، وهو ما يجب فحصه قبل JSON.parse أو الاستخدام."
  },
  {
    "id": "js-16-009",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "ما فرق cookies عن localStorage في الإرسال إلى الخادم؟",
    "options": [
      "cookies تُرسل مع الطلبات المطابقة، وlocalStorage لا يُرسل تلقائياً",
      "localStorage يُرسل دائماً وcookies لا تُرسل",
      "كلاهما يُرسل في body",
      "لا فرق"
    ],
    "answer": 0,
    "explanation": "cookies جزء من HTTP وتُرفق بالطلبات، بينما بيانات Web Storage تبقى في المتصفح."
  },
  {
    "id": "js-16-010",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "ماذا تحتوي window.location.href؟",
    "options": [
      "عنوان IP للخادم",
      "URL الحالي الكامل للصفحة",
      "اسم المتصفح",
      "مسار الملف المحلي"
    ],
    "answer": 1,
    "explanation": "location.href هو عنوان الصفحة الحالي، وتعيينه ينتقل إلى عنوان جديد."
  },
  {
    "id": "js-16-011",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "ماذا تفعل history.back()؟",
    "options": [
      "تحذف سجل التصفح",
      "تعيد تحميل الصفحة",
      "تنتقل إلى الصفحة السابقة في سجل الجلسة",
      "تغلق التبويب"
    ],
    "answer": 2,
    "explanation": "history.back يعادل زر الرجوع في المتصفح ضمن سجل الجلسة."
  },
  {
    "id": "js-16-012",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "ماذا تشير navigator.onLine؟",
    "options": [
      "سرعة الاتصال الدقيقة",
      "عدد التبويبات",
      "حالة تسجيل الدخول",
      "اعتقاد المتصفح أنه متصل بالشبكة أو غير متصل"
    ],
    "answer": 3,
    "explanation": "onLine مؤشر عام لحالة الاتصال، ولا يضمن نجاح طلب إلى خادم معين."
  },
  {
    "id": "js-16-013",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "كيف يُلغى مؤقت setTimeout قبل تنفيذه؟",
    "options": [
      "حفظ المعرف المعاد وتمريره إلى clearTimeout",
      "استدعاء stopTimeout",
      "تعيين المؤقت إلى null فقط",
      "إعادة تحميل الصفحة"
    ],
    "answer": 0,
    "explanation": "setTimeout يعيد معرفاً، وclearTimeout بذلك المعرف يلغي التنفيذ المنتظر."
  },
  {
    "id": "js-16-014",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "ما الفرق بين setTimeout وsetInterval؟",
    "options": [
      "كلاهما يعمل مرة واحدة",
      "الأول مرة بعد مهلة، والثاني يتكرر كل فترة حتى يُلغى",
      "الثاني يعمل متزامناً",
      "الأول لا يمكن إلغاؤه"
    ],
    "answer": 1,
    "explanation": "setInterval يكرر callback دورياً ويُلغى بـ clearInterval."
  },
  {
    "id": "js-16-015",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "ماذا تعني window.innerWidth؟",
    "options": [
      "عرض الشاشة الفيزيائي الكلي",
      "عرض عنصر body فقط",
      "عرض منطقة العرض viewport الداخلية بالبكسل",
      "عرض شريط التمرير"
    ],
    "answer": 2,
    "explanation": "innerWidth يقيس عرض viewport المتاح للصفحة."
  },
  {
    "id": "js-16-016",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "كيف تُقرأ قيمة معامل q من query string الحالي؟",
    "options": [
      "location.q",
      "document.query.q",
      "window.params.q",
      "new URLSearchParams(location.search).get('q')"
    ],
    "answer": 3,
    "explanation": "URLSearchParams يحلّل query string ويعيد قيمة المعامل أو null."
  },
  {
    "id": "js-16-017",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "ماذا تعيد Date.now()؟",
    "options": [
      "عدد الميلي ثانية منذ Unix epoch",
      "التاريخ كنص محلي",
      "وقت تحميل الصفحة",
      "رقم اليوم في الشهر"
    ],
    "answer": 0,
    "explanation": "Date.now يعطي timestamp رقمياً مناسباً لقياس الفروق الزمنية."
  },
  {
    "id": "js-16-018",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "على أي نطاق تُشارك بيانات localStorage؟",
    "options": [
      "كل المواقع",
      "نفس origin: البروتوكول والمضيف والمنفذ",
      "نفس اسم النطاق مهما اختلف البروتوكول والمنفذ",
      "التبويب الحالي فقط"
    ],
    "answer": 1,
    "explanation": "Web Storage معزول بحسب origin، فاختلاف المنفذ أو البروتوكول يعني تخزيناً منفصلاً."
  },
  {
    "id": "js-16-019",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "ماذا تعيد navigator.clipboard.writeText(text)؟",
    "options": [
      "boolean مباشرة",
      "نصاً منسوخاً",
      "Promise يتحقق عند نجاح النسخ",
      "undefined دائماً"
    ],
    "answer": 2,
    "explanation": "الوصول إلى الحافظة غير متزامن وقد يتطلب سياقاً آمناً وإذناً أو تفاعل مستخدم."
  },
  {
    "id": "js-16-020",
    "topic": "Browser APIs and storage",
    "difficulty": "easy",
    "question": "لماذا قد يفشل navigator.geolocation.getCurrentPosition؟",
    "options": [
      "لأنه يعمل على الخادم فقط",
      "لأنه يحتاج CSS",
      "لأنه يحذف الموقع",
      "لأن المستخدم رفض الإذن أو تعذر تحديد الموقع"
    ],
    "answer": 3,
    "explanation": "الموقع الجغرافي بيانات حساسة تتطلب إذن المستخدم، ويجب معالجة callback الخطأ."
  },
  {
    "id": "js-16-021",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "متى يعمل حدث storage على window؟",
    "options": [
      "عند تغيير localStorage من تبويب أو نافذة أخرى لنفس origin",
      "عند كل قراءة getItem",
      "في التبويب نفسه الذي غيّر القيمة",
      "عند إغلاق المتصفح فقط"
    ],
    "answer": 0,
    "explanation": "حدث storage يُعلم المستندات الأخرى بالتغيير، ولا يعمل في المستند الذي أجراه."
  },
  {
    "id": "js-16-022",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "لماذا يجب تغليف localStorage.setItem بمعالجة خطأ في تطبيق حقيقي؟",
    "options": [
      "لأنها تعيد Promise",
      "لأن تجاوز الحصة أو منع التخزين قد يرمي استثناء",
      "لأنها تحذف cookies",
      "لأنها تعمل كـ macrotask"
    ],
    "answer": 1,
    "explanation": "امتلاء quota أو إعدادات الخصوصية قد يجعل الكتابة ترمي خطأ يجب التعامل معه."
  },
  {
    "id": "js-16-023",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "لحفظ تفضيل مظهر يبقى بعد إغلاق المتصفح، أي خيار أنسب؟",
    "options": [
      "sessionStorage",
      "متغير عام فقط",
      "localStorage",
      "cookie جلسة دون تاريخ انتهاء"
    ],
    "answer": 2,
    "explanation": "localStorage يبقى عبر الجلسات، وهو مناسب لتفضيلات غير حساسة."
  },
  {
    "id": "js-16-024",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "ماذا يعني cookie بسمات HttpOnly؟",
    "options": [
      "يُرسل عبر HTTP فقط دون HTTPS",
      "لا ينتهي أبداً",
      "يُحفظ في localStorage",
      "لا تستطيع JavaScript قراءته، ما يقلل سرقته عبر XSS"
    ],
    "answer": 3,
    "explanation": "HttpOnly يمنع الوصول من document.cookie، ويُضبط عادة من الخادم."
  },
  {
    "id": "js-16-025",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "متى يُفضَّل IndexedDB على localStorage؟",
    "options": [
      "عند حفظ بيانات كبيرة أو منظمة كثيرة مع عمليات غير متزامنة وفهارس",
      "عند حفظ قيمة نصية صغيرة واحدة",
      "عند إرسال بيانات مع كل طلب",
      "عند تجنب JavaScript"
    ],
    "answer": 0,
    "explanation": "IndexedDB قاعدة بيانات جانب عميل غير متزامنة مناسبة للبيانات الكبيرة والمنظمة."
  },
  {
    "id": "js-16-026",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "ما وظيفة IntersectionObserver؟",
    "options": [
      "مراقبة تغيير حجم العنصر",
      "إعلامك عندما يدخل عنصر منطقة العرض أو يخرج منها",
      "مراقبة الشبكة",
      "حفظ البيانات"
    ],
    "answer": 1,
    "explanation": "يُستخدم للتحميل الكسول وتفعيل الحركات عند ظهور العناصر دون حسابات تمرير يدوية."
  },
  {
    "id": "js-16-027",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "ما وظيفة ResizeObserver؟",
    "options": [
      "تغيير حجم النافذة برمجياً",
      "ضغط الصور",
      "مراقبة تغيرات أبعاد عنصر محدد",
      "مراقبة localStorage"
    ],
    "answer": 2,
    "explanation": "ResizeObserver يعلم عند تغير حجم العنصر المراقب، بخلاف حدث resize الخاص بالنافذة."
  },
  {
    "id": "js-16-028",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "ماذا يتيح window.matchMedia('(max-width: 600px)')؟",
    "options": [
      "تغيير CSS تلقائياً",
      "قراءة عرض الشاشة الفيزيائي",
      "حذف media queries",
      "اختبار مطابقة media query والاستماع إلى تغيرها من JavaScript"
    ],
    "answer": 3,
    "explanation": "matchMedia يعيد MediaQueryList فيه matches وحدث change عند تبدل الحالة."
  },
  {
    "id": "js-16-029",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "ماذا تفعل history.pushState؟",
    "options": [
      "تضيف إدخالاً إلى سجل الجلسة وتغيّر URL دون إعادة تحميل الصفحة",
      "ترسل طلباً إلى الخادم",
      "تحذف السجل",
      "تعيد تحميل الصفحة"
    ],
    "answer": 0,
    "explanation": "pushState أساس تنقل تطبيقات الصفحة الواحدة مع تحديث URL والسجل."
  },
  {
    "id": "js-16-030",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "في new URL('https://example.com/a/b?x=1')، ما قيمة pathname؟",
    "options": [
      "?x=1",
      "/a/b",
      "example.com",
      "https:"
    ],
    "answer": 1,
    "explanation": "pathname هو جزء المسار من URL دون query أو fragment."
  },
  {
    "id": "js-16-031",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "لماذا يُستمع إلى visibilitychange في مشغل وسائط أو لعبة؟",
    "options": [
      "لمنع إغلاق التبويب",
      "لحفظ cookies",
      "لإيقاف العمل أو تقليله عندما تصبح الصفحة مخفية",
      "لزيادة دقة المؤقتات"
    ],
    "answer": 2,
    "explanation": "document.hidden يخبر بإخفاء الصفحة، فيمكن إيقاف الرسوم أو الصوت مؤقتاً."
  },
  {
    "id": "js-16-032",
    "topic": "Browser APIs and storage",
    "difficulty": "medium",
    "question": "ما حدثا window المرتبطان بتغير الاتصال؟",
    "options": [
      "load وunload",
      "focus وblur",
      "resize وscroll",
      "online وoffline"
    ],
    "answer": 3,
    "explanation": "online وoffline يعلمان بتغير حالة اتصال المتصفح العامة."
  },
  {
    "id": "js-16-033",
    "topic": "Browser APIs and storage",
    "difficulty": "hard",
    "question": "لماذا يُعد حفظ access token حساس في localStorage مخاطرة؟",
    "options": [
      "لأن أي XSS ناجح يستطيع قراءته وإرساله للمهاجم",
      "لأنه يُرسل مع كل طلب تلقائياً",
      "لأنه ينتهي عند إعادة التحميل",
      "لأنه مشفر افتراضياً"
    ],
    "answer": 0,
    "explanation": "بيانات localStorage متاحة لأي سكربت يعمل في origin، بخلاف cookie بسمة HttpOnly."
  },
  {
    "id": "js-16-034",
    "topic": "Browser APIs and storage",
    "difficulty": "hard",
    "question": "ما المعلومات التي يحملها حدث storage عند تغيير مفتاح؟",
    "options": [
      "قيمة المفتاح فقط",
      "key وoldValue وnewValue وstorageArea",
      "كلمة مرور المستخدم",
      "كل cookies"
    ],
    "answer": 1,
    "explanation": "الحدث يصف المفتاح المتغير وقيمتيه القديمة والجديدة ومنطقة التخزين."
  },
  {
    "id": "js-16-035",
    "topic": "Browser APIs and storage",
    "difficulty": "hard",
    "question": "لماذا لا يناسب cookie لحفظ بيانات كبيرة خاصة بالواجهة؟",
    "options": [
      "لأنه لا يُحفظ أبداً",
      "لأنه يعمل في تبويب واحد فقط",
      "لأن حجمه محدود ويُرسل مع الطلبات المطابقة فيزيد حجمها",
      "لأنه لا يقبل نصوصاً"
    ],
    "answer": 2,
    "explanation": "cookies صغيرة وتُرفق بالطلبات، بينما Web Storage أكبر ولا يُرسل تلقائياً."
  },
  {
    "id": "js-16-036",
    "topic": "Browser APIs and storage",
    "difficulty": "hard",
    "question": "في IndexedDB، أين تُنشأ object stores والفهارس عادة؟",
    "options": [
      "في كل عملية قراءة",
      "داخل fetch",
      "في localStorage",
      "أثناء حدث upgradeneeded عند رفع إصدار قاعدة البيانات"
    ],
    "answer": 3,
    "explanation": "تغييرات بنية IndexedDB تتم في معاملة ترقية الإصدار عبر upgradeneeded."
  },
  {
    "id": "js-16-037",
    "topic": "Browser APIs and storage",
    "difficulty": "hard",
    "question": "ما شرط سياق تشغيل Service Worker عادة؟",
    "options": [
      "سياق آمن HTTPS أو localhost",
      "فتح الصفحة من ملف محلي فقط",
      "تعطيل JavaScript",
      "وجود cookie"
    ],
    "answer": 0,
    "explanation": "Service Workers تتطلب secure context لحماية اعتراض الطلبات والتخزين المؤقت."
  },
  {
    "id": "js-16-038",
    "topic": "Browser APIs and storage",
    "difficulty": "hard",
    "question": "ما استخدام BroadcastChannel؟",
    "options": [
      "بث فيديو مباشر",
      "إرسال رسائل بين تبويبات أو نوافذ من نفس origin",
      "حفظ بيانات دائمة",
      "تغيير URL"
    ],
    "answer": 1,
    "explanation": "BroadcastChannel يتيح تواصلاً بسيطاً بين سياقات التصفح لنفس origin عبر اسم قناة."
  },
  {
    "id": "js-16-039",
    "topic": "Browser APIs and storage",
    "difficulty": "hard",
    "question": "لماذا قد تتوقف callbacks الخاصة بـ requestAnimationFrame عند إخفاء التبويب؟",
    "options": [
      "لأنها تتحول إلى microtasks",
      "لأن المتصفح يحذف الصفحة",
      "لأن لا رسم يحدث لصفحة مخفية فيؤجل المتصفح الإطارات",
      "لأن المؤقتات تُلغى نهائياً"
    ],
    "answer": 2,
    "explanation": "rAF مرتبط بالرسم، والتبويب المخفي لا يُرسم فتتوقف إطاراته حتى يعود ظاهراً."
  },
  {
    "id": "js-16-040",
    "topic": "Browser APIs and storage",
    "difficulty": "hard",
    "question": "عند رفض إذن إشعارات أو موقع، ما التصرف السليم في الواجهة؟",
    "options": [
      "تكرار طلب الإذن بلا نهاية",
      "افتراض منح الإذن",
      "حذف بيانات المستخدم",
      "احترام الرفض وتقديم بديل أو شرح دون إلحاح"
    ],
    "answer": 3,
    "explanation": "الأذونات بيد المستخدم، والتطبيق الجيد يعمل ببديل متدهور بأدب عند الرفض."
  },
  {
    "id": "js-17-001",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ما الصيغة الصحيحة لتصدير دالة باسمها في ESM؟",
    "code": "export function add(a,b){ return a+b; }",
    "options": [
      "تصدير Named Export باسم add",
      "تصدير Default Export فقط",
      "استيراد add من وحدة أخرى",
      "تصدير CommonJS"
    ],
    "answer": 0,
    "explanation": "كلمة export قبل التصريح تجعل add متاحة للاستيراد بالاسم نفسه."
  },
  {
    "id": "js-17-002",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "كم Default Export يمكن أن تحتويه وحدة ESM واحدة؟",
    "options": [
      "اثنان",
      "أي عدد",
      "واحد على الأكثر",
      "صفر دائماً"
    ],
    "answer": 2,
    "explanation": "لكل وحدة قيمة افتراضية واحدة كحد أقصى، بخلاف Named Exports."
  },
  {
    "id": "js-17-003",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ما صيغة استيراد Default Export باسم محلي user؟",
    "code": "import user from './user.js';",
    "options": [
      "استيراد Named Export اسمه user حتماً",
      "نسخ ملف user.js داخل الملف",
      "استيراد CommonJS",
      "استيراد القيمة الافتراضية وتسميتها user"
    ],
    "answer": 3,
    "explanation": "الاسم بعد import يختاره المستورِد عند استيراد القيمة الافتراضية."
  },
  {
    "id": "js-17-004",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ماذا يفعل `import { total as sum } from './calc.js'`؟",
    "options": [
      "يغيّر اسم total داخل calc.js",
      "يستورد total ويستخدمه محلياً باسم sum",
      "يستورد كل exports باسم sum",
      "ينشئ نسخة من total"
    ],
    "answer": 1,
    "explanation": "as تعيد تسمية الربط محلياً فقط دون تعديل الوحدة المصدر."
  },
  {
    "id": "js-17-005",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ما الدالة الأساسية لاستيراد وحدة في CommonJS؟",
    "options": [
      "require()",
      "import() فقط",
      "fetch()",
      "loadModule()"
    ],
    "answer": 0,
    "explanation": "في CommonJS يُستخدم require لتحميل الوحدة والحصول على exports."
  },
  {
    "id": "js-17-006",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "كيف تُصدَّر قيمة واحدة من وحدة CommonJS؟",
    "options": [
      "export default value",
      "exports.default فقط دائماً",
      "module.exports = value",
      "return value خارج دالة"
    ],
    "answer": 2,
    "explanation": "تعيين module.exports يحدد ما يعيده require."
  },
  {
    "id": "js-17-007",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ماذا يعني `\"type\": \"module\"` في package.json؟",
    "options": [
      "تُفسَّر كـ CommonJS",
      "يُلغى استخدام npm",
      "تُحوَّل تلقائياً إلى TypeScript",
      "تُفسَّر ملفات .js في الحزمة كـ ESM"
    ],
    "answer": 3,
    "explanation": "هذا الإعداد يحدد نظام الوحدات الافتراضي لملفات .js."
  },
  {
    "id": "js-17-008",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ما دلالة امتداد .mjs في Node.js؟",
    "options": [
      "الملف CommonJS",
      "الملف وحدة ESM",
      "الملف JSON",
      "الملف ملف اختبار"
    ],
    "answer": 1,
    "explanation": "امتداد .mjs يفرض تفسير الملف كـ ECMAScript Module."
  },
  {
    "id": "js-17-009",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ما دلالة امتداد .cjs في Node.js؟",
    "options": [
      "الملف وحدة CommonJS",
      "الملف ESM",
      "الملف CSS Module",
      "الملف ملف إعدادات فقط"
    ],
    "answer": 0,
    "explanation": "امتداد .cjs يفرض CommonJS حتى داخل حزمة type module."
  },
  {
    "id": "js-17-010",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "لماذا تساعد صيغة import الثابتة أدوات البناء؟",
    "options": [
      "لأنها تنفذ أثناء كتابة الكود",
      "لأنها تمنع الأخطاء كلها",
      "لأن الاعتماديات معروفة قبل التنفيذ",
      "لأنها تلغي الحاجة إلى bundler دائماً"
    ],
    "answer": 2,
    "explanation": "التحليل الثابت يمكّن bundler من معرفة graph الاعتماديات وبناء الحزم."
  },
  {
    "id": "js-17-011",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ماذا يعيد dynamic import()؟",
    "options": [
      "القيمة الافتراضية مباشرة",
      "undefined دائماً",
      "نص كود الوحدة",
      "Promise تُحل إلى Module Namespace Object"
    ],
    "answer": 3,
    "explanation": "import() عملية غير متزامنة تعيد Promise بكائن الوحدة."
  },
  {
    "id": "js-17-012",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ما المقصود بـ Tree Shaking؟",
    "options": [
      "ضغط الصور",
      "حذف الكود غير المستخدم من الحزمة النهائية",
      "إعادة تسمية المتغيرات فقط",
      "تشغيل الاختبارات"
    ],
    "answer": 1,
    "explanation": "يحذف bundler exports غير المستخدمة عندما يثبت أمان حذفها."
  },
  {
    "id": "js-17-013",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ما الدور الأساسي لـ Bundler مثل Vite أو webpack؟",
    "options": [
      "جمع الوحدات والأصول في ملفات قابلة للنشر",
      "تنفيذ قاعدة البيانات",
      "استضافة الخادم",
      "كتابة الاختبارات"
    ],
    "answer": 0,
    "explanation": "يبني bundler graph الاعتماديات وينتج bundles محسّنة."
  },
  {
    "id": "js-17-014",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ماذا يفعل Transpiler مثل Babel أساساً؟",
    "options": [
      "يضيف كل APIs الجديدة تلقائياً",
      "يستبدل المتصفح",
      "يحوّل صيغة JavaScript الحديثة إلى صيغة متوافقة",
      "يحوّل JavaScript إلى SQL"
    ],
    "answer": 2,
    "explanation": "يعالج syntax؛ أما APIs الجديدة فتحتاج غالباً polyfills منفصلة."
  },
  {
    "id": "js-17-015",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "أين توضع أداة بناء لا تحتاجها بيئة الإنتاج؟",
    "options": [
      "dependencies",
      "peerDependencies دائماً",
      "scripts",
      "devDependencies"
    ],
    "answer": 3,
    "explanation": "devDependencies مخصصة لأدوات التطوير والبناء والاختبار."
  },
  {
    "id": "js-17-016",
    "topic": "Modules and tooling concepts",
    "difficulty": "easy",
    "question": "ما فائدة Source Map؟",
    "options": [
      "تشفير الكود",
      "ربط الكود المحوّل أو المصغّر بالكود الأصلي عند التصحيح",
      "تسريع الشبكة مباشرة",
      "حذف التعليقات"
    ],
    "answer": 1,
    "explanation": "تسمح أدوات المطور بعرض مواضع الكود الأصلي رغم التحويل."
  },
  {
    "id": "js-17-017",
    "topic": "Modules and tooling concepts",
    "difficulty": "medium",
    "question": "إذا غيّرت وحدة ESM قيمة let مُصدَّرة، ماذا يرى المستورِد؟",
    "code": "// counter.js\nexport let count=0;\nexport function inc(){count++;}",
    "options": [
      "يرى القيمة المحدثة لأن الاستيراد Live Binding",
      "يبقى دائماً عند 0",
      "يحصل على نسخة عند كل قراءة من القرص",
      "يحدث خطأ"
    ],
    "answer": 0,
    "explanation": "روابط ESM حية وتعكس تحديثات الوحدة المصدر."
  },
  {
    "id": "js-17-018",
    "topic": "Modules and tooling concepts",
    "difficulty": "medium",
    "question": "في Circular Dependency، لماذا قد يظهر ReferenceError عند قراءة let مستورد أثناء التهيئة؟",
    "options": [
      "لأن ESM يمنع الدوال",
      "لأن require حذف القيمة",
      "لأنه ما زال في Temporal Dead Zone",
      "لأن JSON غير صالح"
    ],
    "answer": 2,
    "explanation": "قد تُنفَّذ وحدة قبل تهيئة let في الوحدة الأخرى فتكون القراءة مبكرة."
  },
  {
    "id": "js-17-019",
    "topic": "Modules and tooling concepts",
    "difficulty": "medium",
    "question": "ماذا يخبر `\"sideEffects\": false` أداة البناء؟",
    "options": [
      "لا توجد أخطاء في الحزمة",
      "كل الدوال نقية حتماً",
      "يجب تنفيذ كل الوحدات",
      "يمكن حذف الوحدات غير المستخدمة دون آثار جانبية متوقعة"
    ],
    "answer": 3,
    "explanation": "يساعد الإعداد على Tree Shaking، ويكون خطراً إن وُجدت آثار جانبية فعلية."
  },
  {
    "id": "js-17-020",
    "topic": "Modules and tooling concepts",
    "difficulty": "medium",
    "question": "كيف يساعد dynamic import() في Code Splitting؟",
    "options": [
      "يدمج كل شيء في ملف واحد",
      "يؤجل تحميل جزء حتى الحاجة إليه",
      "يلغي الشبكة",
      "يحوّل الكود إلى CSS"
    ],
    "answer": 1,
    "explanation": "يمكن للـ bundler إنشاء chunk منفصل يُحمَّل عند الاستدعاء."
  },
  {
    "id": "js-17-021",
    "topic": "Modules and tooling concepts",
    "difficulty": "medium",
    "question": "ماذا تحتوي import.meta.url؟",
    "options": [
      "URL الخاص بالوحدة الحالية",
      "عنوان API دائماً",
      "اسم المستخدم",
      "مسار node_modules فقط"
    ],
    "answer": 0,
    "explanation": "توفر import.meta بيانات عن الوحدة، ومنها url."
  },
  {
    "id": "js-17-022",
    "topic": "Modules and tooling concepts",
    "difficulty": "medium",
    "question": "كيف نحصل على مجلد الملف الحالي في ESM داخل Node.js؟",
    "options": [
      "باستخدام __dirname مباشرة دائماً",
      "باستخدام require.dirname",
      "باستخدام fileURLToPath(import.meta.url) ثم path.dirname",
      "باستخدام process.title"
    ],
    "answer": 2,
    "explanation": "__dirname غير معرف افتراضياً في ESM، لذا يُشتق من import.meta.url."
  },
  {
    "id": "js-17-023",
    "topic": "Modules and tooling concepts",
    "difficulty": "medium",
    "question": "ما أثر حقل exports في package.json؟",
    "options": [
      "يصدّر كل الملفات تلقائياً",
      "يلغي main دائماً",
      "ينشر الحزمة",
      "يحدد نقاط الدخول العامة ويقيّد subpath imports"
    ],
    "answer": 3,
    "explanation": "يعرّف exports الواجهة العامة المسموحة للحزمة."
  },
  {
    "id": "js-17-024",
    "topic": "Modules and tooling concepts",
    "difficulty": "medium",
    "question": "ماذا يسمح نطاق الإصدار ^1.2.3 في npm؟",
    "options": [
      "1.2.3 فقط",
      "إصدارات >=1.2.3 وأقل من 2.0.0",
      "أي إصدار رئيسي",
      "أقل من 1.2.3"
    ],
    "answer": 1,
    "explanation": "Caret يسمح بتغييرات متوافقة دون كسر major في 1.x."
  },
  {
    "id": "js-17-025",
    "topic": "Modules and tooling concepts",
    "difficulty": "hard",
    "question": "ما الطريقة القياسية الموثوقة لاستيراد ESM من CommonJS عند الحاجة؟",
    "options": [
      "استخدام dynamic import() والتعامل مع Promise",
      "استخدام require دائماً في كل الإصدارات",
      "نسخ export إلى global",
      "استخدام JSON.parse"
    ],
    "answer": 0,
    "explanation": "import() يعمل من CommonJS ويعيد Promise بكائن الوحدة."
  },
  {
    "id": "js-17-026",
    "topic": "Modules and tooling concepts",
    "difficulty": "hard",
    "question": "ما مشكلة Dual Package Hazard؟",
    "options": [
      "ازدواج أسماء الملفات فقط",
      "بطء npm",
      "تحميل نسختين ESM وCJS من الحزمة نفسها بحالتين منفصلتين",
      "تعارض CSS"
    ],
    "answer": 2,
    "explanation": "قد تنشأ حالتان مستقلتان فينكسر instanceof أو Singleton."
  },
  {
    "id": "js-17-027",
    "topic": "Modules and tooling concepts",
    "difficulty": "hard",
    "question": "ما أثر Top-Level await في وحدة ESM؟",
    "options": [
      "ينفذ بعد إغلاق الصفحة",
      "يلغي Promise",
      "يعمل في CommonJS أيضاً",
      "يؤخر إكمال تهيئة الوحدات المعتمدة عليها حتى ينتهي"
    ],
    "answer": 3,
    "explanation": "تصبح تهيئة الوحدة غير متزامنة وينتظرها المستورِدون."
  },
  {
    "id": "js-17-028",
    "topic": "Modules and tooling concepts",
    "difficulty": "hard",
    "question": "ماذا يعيد تصدير `export * from './a.js'`؟",
    "options": [
      "كل شيء بما فيه Default",
      "Named Exports دون Default Export",
      "Default فقط",
      "لا شيء"
    ],
    "answer": 1,
    "explanation": "التصدير النجمي لا يعيد تصدير القيمة الافتراضية."
  },
  {
    "id": "js-17-029",
    "topic": "Modules and tooling concepts",
    "difficulty": "hard",
    "question": "لماذا يفشل تعيين خاصية على Module Namespace Object؟",
    "code": "import * as ns from './a.js';\nns.x = 1;",
    "options": [
      "خصائص namespace غير قابلة للكتابة",
      "لأن x غير موجود حتماً",
      "لأن import يعيد string",
      "لأن الوحدات تُنسخ"
    ],
    "answer": 0,
    "explanation": "كائن namespace للقراءة وروابطه تتحكم بها الوحدة المصدر."
  },
  {
    "id": "js-17-030",
    "topic": "Modules and tooling concepts",
    "difficulty": "hard",
    "question": "ما ترتيب تقييم وحدات ESM بلا دورات؟",
    "options": [
      "تُقيَّم الوحدة الرئيسية أولاً دائماً",
      "ترتيب عشوائي",
      "تُقيَّم الاعتماديات قبل الوحدة المعتمدة عليها بترتيب depth-first",
      "حسب حجم الملف"
    ],
    "answer": 2,
    "explanation": "يُبنى graph ثم تُنفَّذ الوحدات بعد اعتمادياتها."
  },
  {
    "id": "js-18-001",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يعيد RegExp.prototype.test()؟",
    "options": [
      "مصفوفة المطابقات",
      "موضع المطابقة فقط",
      "النص المعدّل",
      "boolean يدل على وجود مطابقة"
    ],
    "answer": 3,
    "explanation": "test يتحقق من وجود مطابقة ويعيد true أو false."
  },
  {
    "id": "js-18-002",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يعيد exec() عند عدم وجود مطابقة؟",
    "options": [
      "مصفوفة فارغة",
      "null",
      "false",
      "undefined دائماً"
    ],
    "answer": 1,
    "explanation": "يعيد exec مصفوفة تفصيلية عند النجاح وnull عند الفشل."
  },
  {
    "id": "js-18-003",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يفعل flag i؟",
    "options": [
      "مطابقة غير حساسة لحالة الأحرف",
      "مطابقة عالمية",
      "مطابقة متعددة الأسطر",
      "تجاهل المسافات"
    ],
    "answer": 0,
    "explanation": "i يجعل المطابقة case-insensitive."
  },
  {
    "id": "js-18-004",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يفعل flag g؟",
    "options": [
      "تجاهل حالة الأحرف",
      "مطابقة بداية السطر",
      "البحث عن كل المطابقات لا الأولى فقط",
      "تفعيل Unicode"
    ],
    "answer": 2,
    "explanation": "g يفعّل البحث العالمي ويؤثر في lastIndex مع بعض الطرق."
  },
  {
    "id": "js-18-005",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "كيف يؤثر flag m في ^ و$؟",
    "options": [
      "يجعلهما حرفيين",
      "يلغي المطابقة",
      "يجعل النقطة تطابق newline",
      "يجعلهما يطابقان بداية ونهاية كل سطر"
    ],
    "answer": 3,
    "explanation": "بدون m يطابقان بداية ونهاية النص كله غالباً."
  },
  {
    "id": "js-18-006",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا تطابق النقطة . افتراضياً؟",
    "options": [
      "أي حرف بلا استثناء",
      "أي حرف عدا line terminators",
      "الأرقام فقط",
      "المسافات فقط"
    ],
    "answer": 1,
    "explanation": "تحتاج flag s لتشمل النقطة فواصل الأسطر."
  },
  {
    "id": "js-18-007",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "أي نمط يطابق رقماً عشرياً واحداً؟",
    "options": [
      "\\d",
      "\\w",
      "\\s",
      "."
    ],
    "answer": 0,
    "explanation": "\\d يكافئ [0-9]."
  },
  {
    "id": "js-18-008",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يعني quantifier ‏+ بعد عنصر؟",
    "options": [
      "صفر أو أكثر",
      "صفر أو مرة",
      "مرة واحدة أو أكثر",
      "مرتين بالضبط"
    ],
    "answer": 2,
    "explanation": "بينما * تعني صفراً أو أكثر و? تعني صفراً أو مرة."
  },
  {
    "id": "js-18-009",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يعني {2,4} بعد عنصر؟",
    "options": [
      "تكرار 2 ثم 4 منفصلين",
      "أي عدد عدا 3",
      "مطابقة الرقمين حرفياً",
      "تكرار من مرتين إلى أربع مرات"
    ],
    "answer": 3,
    "explanation": "يحدد quantifier الحدين الأدنى والأعلى للتكرار."
  },
  {
    "id": "js-18-010",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يطابق [^abc]؟",
    "options": [
      "بداية النص ثم abc",
      "حرفاً واحداً ليس a أو b أو c",
      "abc معاً",
      "لا شيء"
    ],
    "answer": 1,
    "explanation": "^ داخل character class في البداية ينفي المجموعة."
  },
  {
    "id": "js-18-011",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ما فائدة capturing group في /(\\d+)-(\\d+)/؟",
    "options": [
      "استخراج كل جزء رقمي منفصلاً",
      "تسريع النمط دائماً",
      "منع المطابقة",
      "جعله case-insensitive"
    ],
    "answer": 0,
    "explanation": "الأقواس تلتقط أجزاء المطابقة في عناصر المصفوفة."
  },
  {
    "id": "js-18-012",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "متى نستخدم (?:...) بدل (...)؟",
    "options": [
      "عند نفي المجموعة",
      "عند جعلها اختيارية فقط",
      "عند تجميع النمط دون التقاط مجموعة",
      "عند تفعيل global"
    ],
    "answer": 2,
    "explanation": "non-capturing group ينظم النمط دون إنشاء capture."
  },
  {
    "id": "js-18-013",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "كيف نصل إلى named group في نتيجة match؟",
    "code": "const m='2026-12'.match(/(?<year>\\d+)-(?<month>\\d+)/);",
    "options": [
      "m.year مباشرة دائماً",
      "m[year]",
      "m.named.year",
      "m.groups.year"
    ],
    "answer": 3,
    "explanation": "تُجمع المجموعات المسماة في خاصية groups."
  },
  {
    "id": "js-18-014",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ما الفرق بين .* و.*?؟",
    "options": [
      "الثاني يطابق أكثر",
      "الثاني lazy ويطابق أقل قدر ممكن",
      "الأول لا يطابق شيئاً",
      "لا فرق"
    ],
    "answer": 1,
    "explanation": "greedy يوسع قدر الإمكان وlazy يتوقف عند أول نجاح."
  },
  {
    "id": "js-18-015",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "أي نمط يطابق cat أو dog كنص كامل فقط؟",
    "options": [
      "/^(?:cat|dog)$/",
      "/^cat|dog$/",
      "/cat|dog/ بلا anchors",
      "/^[cat|dog]$/"
    ],
    "answer": 0,
    "explanation": "التجميع يجعل anchors تنطبق على البديلين معاً."
  },
  {
    "id": "js-18-016",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ماذا يفعل positive lookahead ‏(?=px)؟",
    "options": [
      "يستهلك px ويضمها للمطابقة",
      "ينفي px",
      "يشترط px بعد الموضع دون استهلاكها",
      "يطابق بداية السطر"
    ],
    "answer": 2,
    "explanation": "lookahead assertion يتحقق مما يلي دون تقدم في النص."
  },
  {
    "id": "js-18-017",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ماذا يفعل negative lookbehind ‏(?<!\\$)؟",
    "options": [
      "يشترط وجود $ قبل الموضع",
      "يحذف $ من النص",
      "يطابق نهاية النص",
      "يشترط ألا يسبق الموضع علامة $"
    ],
    "answer": 3,
    "explanation": "lookbehind يفحص ما قبل الموضع دون استهلاكه."
  },
  {
    "id": "js-18-018",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "لماذا قد نمرر دالة إلى replace بدل نص الاستبدال؟",
    "options": [
      "لجعل regex أسرع دائماً",
      "لحساب الاستبدال وتجنب تفسير أنماط $ الخاصة",
      "لمنع global",
      "لتحويل النص إلى رقم"
    ],
    "answer": 1,
    "explanation": "الدالة تستقبل المطابقة والمجموعات وتعيد النص المطلوب."
  },
  {
    "id": "js-18-019",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ما شرط استخدام String.prototype.matchAll()؟",
    "options": [
      "أن يحمل regex flag g",
      "أن يحمل flag i",
      "أن يكون النص قصيراً",
      "أن يستخدم named groups"
    ],
    "answer": 0,
    "explanation": "بدون g يرمي matchAll خطأ لأنه مخصص لكل المطابقات."
  },
  {
    "id": "js-18-020",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "لماذا قد يعطي test() نتائج متناوبة مع regex يحمل g؟",
    "code": "const r=/a/g;\nr.test('a'); r.test('a');",
    "options": [
      "لأن النص يتغير",
      "لأن test عشوائي",
      "لأن lastIndex يتقدم بعد المطابقة",
      "لأن flag g يلغي المطابقة"
    ],
    "answer": 2,
    "explanation": "regex العالمي stateful عبر lastIndex."
  },
  {
    "id": "js-18-021",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ماذا يمثل \\b؟",
    "options": [
      "مسافة حرفية",
      "بداية النص فقط",
      "حرف backspace في regex",
      "حداً بين حرف كلمة وحرف غير كلمة أو طرف النص"
    ],
    "answer": 3,
    "explanation": "word boundary موضع وليس حرفاً مستهلكاً."
  },
  {
    "id": "js-18-022",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "ما سبب catastrophic backtracking في /(a+)+$/ على نص قريب من المطابقة؟",
    "options": [
      "وجود flag g",
      "طرق كثيرة لتقسيم التكرارات المتداخلة عند الفشل",
      "طول اسم المتغير",
      "استخدام anchors"
    ],
    "answer": 1,
    "explanation": "nested quantifiers تخلق انفجاراً في محاولات التراجع."
  },
  {
    "id": "js-18-023",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "ماذا يميز flag y ‏(sticky)؟",
    "options": [
      "يجب أن تبدأ المطابقة عند lastIndex تماماً",
      "يبحث في أي موضع لاحق",
      "يجعل النقطة تشمل newline",
      "يلغي lastIndex"
    ],
    "answer": 0,
    "explanation": "sticky يثبت محاولة المطابقة عند الموضع الحالي."
  },
  {
    "id": "js-18-024",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "ما فائدة flag u مع \\p{L}؟",
    "options": [
      "مطابقة ASCII فقط",
      "تجاهل حالة الأحرف",
      "مطابقة حرف Unicode وفق خاصية Letter",
      "مطابقة الأسطر"
    ],
    "answer": 2,
    "explanation": "Unicode property escapes تحتاج flag u أو v."
  },
  {
    "id": "js-18-025",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "ماذا يفعل flag s ‏(dotAll)؟",
    "options": [
      "يجعل ^ تطابق كل سطر",
      "يفعّل sticky",
      "يجعل المطابقة عالمية",
      "يجعل . تطابق line terminators أيضاً"
    ],
    "answer": 3,
    "explanation": "s يوسع النقطة لتشمل فواصل الأسطر."
  },
  {
    "id": "js-18-026",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "أي عبارة صحيحة عن \\w حتى مع flag u؟",
    "options": [
      "يشمل كل حروف اللغات",
      "يبقى مكافئاً لـ [A-Za-z0-9_] أساساً",
      "يشمل المسافات",
      "يطابق الأرقام فقط"
    ],
    "answer": 1,
    "explanation": "لا يتحول \\w إلى فئة Unicode عامة؛ استخدم \\p{...} عند الحاجة."
  },
  {
    "id": "js-18-027",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "كيف نقلل خطر ReDoS من نمط يعالج مدخلات غير موثوقة؟",
    "options": [
      "تجنب nested quantifiers الغامضة وحدّ طول المدخل واختبر الحالات الفاشلة",
      "إضافة flag g فقط",
      "استخدام eval",
      "زيادة طول النمط"
    ],
    "answer": 0,
    "explanation": "تصميم نمط غير غامض وحدود للمدخل يقللان زمن التراجع."
  },
  {
    "id": "js-18-028",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "عند بناء RegExp من نص مستخدم يراد مطابقة حرفية، ما الخطوة الأساسية؟",
    "options": [
      "وضعه بين قوسين فقط",
      "تحويله إلى lowercase",
      "Escape لرموز regex الخاصة في النص",
      "إضافة .* حوله دائماً"
    ],
    "answer": 2,
    "explanation": "الهروب يمنع تفسير رموز مثل . و* كتعليمات نمط."
  },
  {
    "id": "js-18-029",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "ما البديل الصحيح في JavaScript لمعنى \\A في لغات أخرى؟",
    "options": [
      "\\A نفسها مدعومة كبداية نص",
      "\\b دائماً",
      "$",
      "^ دون flag m لبداية النص"
    ],
    "answer": 3,
    "explanation": "JavaScript لا يدعم \\A كـ anchor؛ ^ تؤدي الدور دون m."
  },
  {
    "id": "js-18-030",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "كم مطابقة يعيد 'aaa'.match(/aa/g)؟",
    "options": [
      "مطابقتان متداخلتان",
      "مطابقة واحدة",
      "ثلاث",
      "صفر"
    ],
    "answer": 1,
    "explanation": "بعد مطابقة أول حرفين يتقدم البحث ولا يجد تداخلاً."
  },
  {
    "id": "js-19-001",
    "topic": "Memory and performance",
    "difficulty": "easy",
    "question": "متى يصبح الكائن مؤهلاً لـ Garbage Collection؟",
    "options": [
      "عندما لا يعود قابلاً للوصول من جذور التنفيذ",
      "عند إنشاء كائن آخر",
      "بعد ثانية واحدة",
      "عند حذف خاصية واحدة"
    ],
    "answer": 0,
    "explanation": "يعتمد GC على reachability لا على عدّ المراجع وحده."
  },
  {
    "id": "js-19-002",
    "topic": "Memory and performance",
    "difficulty": "easy",
    "question": "أي مثال قد يسبب memory leak في صفحة طويلة العمر؟",
    "options": [
      "متغير محلي ينتهي نطاقه",
      "كائن بلا مراجع",
      "setInterval يستمر ويحتفظ ببيانات كبيرة دون إيقاف",
      "دالة نقية قصيرة"
    ],
    "answer": 2,
    "explanation": "المؤقّت النشط يبقي callback وما يغلق عليه قابلاً للوصول."
  },
  {
    "id": "js-19-003",
    "topic": "Memory and performance",
    "difficulty": "easy",
    "question": "لماذا نزيل event listener عند إزالة مكوّن؟",
    "options": [
      "لأن المتصفح يمنع أكثر من listener",
      "لزيادة حجم DOM",
      "لإيقاف GC",
      "لمنع بقاء callback وبياناته واستدعائه بعد الحاجة"
    ],
    "answer": 3,
    "explanation": "التنظيف يمنع التسرب والعمل غير الضروري."
  },
  {
    "id": "js-19-004",
    "topic": "Memory and performance",
    "difficulty": "easy",
    "question": "ما ميزة WeakMap؟",
    "options": [
      "يحتفظ بالمفاتيح للأبد",
      "مفاتيحه كائنات لا تمنع جمعها عند غياب مراجع أخرى",
      "يقبل أي مفتاح بدائي",
      "يمكن تعداد كل عناصره"
    ],
    "answer": 1,
    "explanation": "المرجع الضعيف لا يبقي مفتاح الكائن حياً وحده."
  },
  {
    "id": "js-19-005",
    "topic": "Memory and performance",
    "difficulty": "easy",
    "question": "متى يناسب debounce؟",
    "options": [
      "تنفيذ البحث بعد توقف المستخدم عن الكتابة قليلاً",
      "تنفيذ كل ضغطة فوراً",
      "رسم كل إطار",
      "حفظ كل حدث"
    ],
    "answer": 0,
    "explanation": "يؤجل debounce التنفيذ حتى تهدأ الأحداث المتتابعة."
  },
  {
    "id": "js-19-006",
    "topic": "Memory and performance",
    "difficulty": "easy",
    "question": "متى يناسب throttle؟",
    "options": [
      "انتظار توقف scroll نهائياً فقط",
      "إلغاء الحدث",
      "تنفيذ معالج scroll بحد أقصى مرة كل فترة",
      "تشغيله بلا حد"
    ],
    "answer": 2,
    "explanation": "يحد throttle معدل التنفيذ أثناء استمرار الأحداث."
  },
  {
    "id": "js-19-007",
    "topic": "Memory and performance",
    "difficulty": "easy",
    "question": "لماذا نستخدم requestAnimationFrame للحركة؟",
    "options": [
      "لتشغيل كود الخادم",
      "لمنع layout دائماً",
      "لاستبدال CSS",
      "لمزامنة الرسم مع إطار العرض وتقليل عمل غير مرئي"
    ],
    "answer": 3,
    "explanation": "يجدول المتصفح callback قبل إعادة الرسم المناسبة."
  },
  {
    "id": "js-19-008",
    "topic": "Memory and performance",
    "difficulty": "easy",
    "question": "ما layout thrashing؟",
    "options": [
      "تحميل صور كثيرة",
      "التناوب المتكرر بين قراءة layout وكتابته بما يفرض حسابات متزامنة",
      "استخدام Flexbox",
      "كثرة التعليقات"
    ],
    "answer": 1,
    "explanation": "تجميع القراءات ثم الكتابات يقلل forced synchronous layout."
  },
  {
    "id": "js-19-009",
    "topic": "Memory and performance",
    "difficulty": "easy",
    "question": "ما تحسين البحث المتكرر داخل مصفوفة كبيرة أثناء حلقة؟",
    "options": [
      "بناء Set للبحث بمتوسط O(1)",
      "استخدام includes داخل الحلقة دائماً",
      "فرز المصفوفة كل مرة",
      "تحويلها إلى string"
    ],
    "answer": 0,
    "explanation": "Set يجنب مسحاً خطياً متكرراً قد يصبح O(n²)."
  },
  {
    "id": "js-19-010",
    "topic": "Memory and performance",
    "difficulty": "easy",
    "question": "ما فائدة lazy loading لجزء غير مرئي من التطبيق؟",
    "options": [
      "زيادة حجم bundle",
      "منع التخزين المؤقت",
      "تقليل التحميل والتنفيذ الأولي حتى الحاجة",
      "إلغاء الحاجة للشبكة"
    ],
    "answer": 2,
    "explanation": "تأجيل الموارد غير الحرجة يحسن بدء التشغيل."
  },
  {
    "id": "js-19-011",
    "topic": "Memory and performance",
    "difficulty": "medium",
    "question": "كيف يسبب closure تسرباً؟",
    "options": [
      "كل closure يتسرب حتماً",
      "عند استخدام const",
      "عند إعادة قيمة بدائية",
      "إذا احتفظت دالة طويلة العمر بمرجع لبيانات كبيرة لم تعد لازمة"
    ],
    "answer": 3,
    "explanation": "يبقي closure البيئة التي يلتقطها قابلة للوصول."
  },
  {
    "id": "js-19-012",
    "topic": "Memory and performance",
    "difficulty": "medium",
    "question": "ما detached DOM node؟",
    "options": [
      "عقدة بلا class",
      "عقدة أزيلت من الشجرة لكن JavaScript ما زال يحتفظ بمرجع لها",
      "عقدة مخفية بـ CSS",
      "عقدة داخل iframe"
    ],
    "answer": 1,
    "explanation": "المرجع الباقي يمنع تحرير العقدة وأبنائها."
  },
  {
    "id": "js-19-013",
    "topic": "Memory and performance",
    "difficulty": "medium",
    "question": "لماذا لا نعتمد على FinalizationRegistry لتنظيف مورد حاسم؟",
    "options": [
      "لأن توقيت callback غير مضمون وقد لا يحدث قبل انتهاء البرنامج",
      "لأنه ينفذ فوراً دائماً",
      "لأنه يمنع GC",
      "لأنه خاص بـ DOM"
    ],
    "answer": 0,
    "explanation": "هو أداة إشعار تقريبية لا آلية إدارة موارد حتمية."
  },
  {
    "id": "js-19-014",
    "topic": "Memory and performance",
    "difficulty": "medium",
    "question": "ما مقايضة memoization؟",
    "options": [
      "سرعة بلا ذاكرة",
      "ذاكرة أقل دائماً",
      "سرعة مقابل ذاكرة إضافية وربما نتائج قديمة إن تغيرت المدخلات",
      "إلغاء الحاجة للاختبار"
    ],
    "answer": 2,
    "explanation": "تخزين النتائج يستهلك ذاكرة ويحتاج سياسة إخلاء عند النمو."
  },
  {
    "id": "js-19-015",
    "topic": "Memory and performance",
    "difficulty": "medium",
    "question": "كيف تساعد list virtualization في قائمة ضخمة؟",
    "options": [
      "تحمل كل الصفوف في DOM",
      "تلغي scroll",
      "تضغط البيانات",
      "ترسم العناصر المرئية فقط بدل كل الصفوف"
    ],
    "answer": 3,
    "explanation": "تقليل عقد DOM يخفف الذاكرة والرسم والتخطيط."
  },
  {
    "id": "js-19-016",
    "topic": "Memory and performance",
    "difficulty": "medium",
    "question": "متى يفيد Web Worker؟",
    "options": [
      "الوصول المباشر إلى DOM",
      "حساب CPU ثقيل دون حجب main thread",
      "تسريع كل عملية صغيرة",
      "استبدال الشبكة"
    ],
    "answer": 1,
    "explanation": "يعمل worker في خيط منفصل ولا يصل إلى DOM مباشرة."
  },
  {
    "id": "js-19-017",
    "topic": "Memory and performance",
    "difficulty": "medium",
    "question": "لماذا تضر long task تتجاوز نحو 50ms بتجربة التفاعل؟",
    "options": [
      "تحجب main thread فتؤخر معالجة الإدخال والرسم",
      "تستهلك القرص فقط",
      "تمنع تحميل CSS",
      "تغير HTML"
    ],
    "answer": 0,
    "explanation": "الخيط الرئيسي مشغول فلا يستجيب بسرعة للمستخدم."
  },
  {
    "id": "js-19-018",
    "topic": "Memory and performance",
    "difficulty": "medium",
    "question": "ما خطر object pooling غير المدروس؟",
    "options": [
      "يمنع إعادة الاستخدام",
      "يلغي GC نهائياً",
      "تعقيد واحتفاظ بكائنات وبيانات قديمة رغم عدم الحاجة",
      "يجعل الكائنات ثابتة"
    ],
    "answer": 2,
    "explanation": "لا يفيد إلا في مسارات تخصيص ساخنة مثبتة بالقياس."
  },
  {
    "id": "js-19-019",
    "topic": "Memory and performance",
    "difficulty": "medium",
    "question": "لماذا قد يفضل Map على object عادي لقاموس ديناميكي؟",
    "options": [
      "لأنه أسرع دائماً في كل حالة",
      "لأنه يُسلسل إلى JSON تلقائياً",
      "لأنه لا يستهلك ذاكرة",
      "مفاتيح متنوعة وsize وترتيب إدخال دون prototype keys"
    ],
    "answer": 3,
    "explanation": "Map مصمم للقواميس الديناميكية وله واجهة واضحة."
  },
  {
    "id": "js-19-020",
    "topic": "Memory and performance",
    "difficulty": "medium",
    "question": "ما أول خطوة صحيحة قبل تحسين أداء مشتبه به؟",
    "options": [
      "إعادة كتابة كل شيء",
      "القياس بـ profiler وتحديد عنق الزجاجة الفعلي",
      "إضافة cache عشوائي",
      "حذف الاختبارات"
    ],
    "answer": 1,
    "explanation": "القياس يمنع تحسينات غير مؤثرة أو ضارة."
  },
  {
    "id": "js-19-021",
    "topic": "Memory and performance",
    "difficulty": "medium",
    "question": "كيف نقلل عمل main thread عند معالجة آلاف العناصر للعرض؟",
    "options": [
      "تقسيم العمل إلى دفعات مجدولة أو نقله إلى worker عند ملاءمته",
      "حلقة واحدة أطول",
      "استخدام alert بين الدفعات",
      "إخفاء الصفحة"
    ],
    "answer": 0,
    "explanation": "التقسيم يسمح للمتصفح بمعالجة الإدخال والرسم بين الدفعات."
  },
  {
    "id": "js-19-022",
    "topic": "Memory and performance",
    "difficulty": "hard",
    "question": "ما فرضية generational GC؟",
    "options": [
      "كل الكائنات تعيش طويلاً",
      "لا توجد جذور",
      "معظم الكائنات تموت صغيرة العمر فيُركز الجمع على young generation",
      "الذاكرة لا تنفد"
    ],
    "answer": 2,
    "explanation": "تستغل محركات كثيرة قصر عمر معظم التخصيصات."
  },
  {
    "id": "js-19-023",
    "topic": "Memory and performance",
    "difficulty": "hard",
    "question": "لماذا يساعد ثبات شكل الكائن وترتيب خصائصه في V8؟",
    "options": [
      "يغير معنى الكائن",
      "يمنع إضافة خصائص قانونياً",
      "يلغي GC",
      "يتيح hidden class مستقرة وinline cache فعالة"
    ],
    "answer": 3,
    "explanation": "الأشكال المتسقة تسهل على المحرك تحسين الوصول للخصائص."
  },
  {
    "id": "js-19-024",
    "topic": "Memory and performance",
    "difficulty": "hard",
    "question": "ما megamorphic call site؟",
    "options": [
      "دالة تستدعي نفسها",
      "موضع يستقبل أشكال كائنات كثيرة فيضعف inline caching",
      "كائن بلا خصائص",
      "مصفوفة فارغة"
    ],
    "answer": 1,
    "explanation": "تنوع الأشكال يجعل البحث عن الخاصية أعم وأبطأ نسبياً."
  },
  {
    "id": "js-19-025",
    "topic": "Memory and performance",
    "difficulty": "hard",
    "question": "لماذا قد تكون holey array أبطأ من packed array؟",
    "options": [
      "لأن المحرك يتعامل مع فجوات وفحوص إضافية عند الوصول",
      "لأنها أكبر دائماً على القرص",
      "لأنها لا تقبل أرقاماً",
      "لأن length يختفي"
    ],
    "answer": 0,
    "explanation": "المصفوفات المعبأة بلا ثقوب أسهل تحسيناً عادة."
  },
  {
    "id": "js-19-026",
    "topic": "Memory and performance",
    "difficulty": "hard",
    "question": "متى تناسب TypedArray مثل Float64Array؟",
    "options": [
      "نصوص عربية",
      "كائنات متداخلة",
      "بيانات رقمية كثيفة بتمثيل ثابت الحجم",
      "دوال callback"
    ],
    "answer": 2,
    "explanation": "توفر تخزيناً رقمياً مدمجاً مناسباً للحساب والرسوميات."
  },
  {
    "id": "js-19-027",
    "topic": "Memory and performance",
    "difficulty": "hard",
    "question": "ما شرط استخدام SharedArrayBuffer في المتصفحات الحديثة عادة؟",
    "options": [
      "تفعيل cookies",
      "استخدام HTTPS فقط دون ترويسات",
      "وجود Service Worker دائماً",
      "Cross-origin isolation عبر COOP وCOEP"
    ],
    "answer": 3,
    "explanation": "العزل يقلل مخاطر هجمات القنوات الجانبية."
  },
  {
    "id": "js-19-028",
    "topic": "Memory and performance",
    "difficulty": "hard",
    "question": "ماذا يحدث عند نقل ArrayBuffer إلى Worker عبر transfer list؟",
    "options": [
      "تُنسخ البيانات مرتين",
      "تنتقل الملكية ويصبح الأصل detached في المرسل",
      "يبقى الأصل صالحاً دائماً",
      "يتحول إلى string"
    ],
    "answer": 1,
    "explanation": "النقل يتجنب النسخ لكنه يفقد المرسل الوصول للأصل."
  },
  {
    "id": "js-19-029",
    "topic": "Memory and performance",
    "difficulty": "hard",
    "question": "ما الفرق بين shallow size وretained size في heap snapshot؟",
    "options": [
      "الأول حجم الكائن نفسه والثاني ما سيتحرر إن أزيل وحده",
      "الأول للقرص والثاني للشبكة",
      "لا فرق",
      "الثاني عدد الخصائص"
    ],
    "answer": 0,
    "explanation": "retained size يكشف أثر الاحتفاظ بسلسلة كائنات."
  },
  {
    "id": "js-19-030",
    "topic": "Memory and performance",
    "difficulty": "hard",
    "question": "لماذا لا توفر WeakMap خاصية size أو iteration؟",
    "options": [
      "لأنها فارغة دائماً",
      "لأن مفاتيحها نصوص",
      "لأن وجود العناصر يعتمد على GC غير الحتمي",
      "لأنها لا تقبل كائنات"
    ],
    "answer": 2,
    "explanation": "كشف القائمة سيجعل سلوك البرنامج معتمداً على توقيت الجمع."
  },
  {
    "id": "js-20-001",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما هجوم XSS؟",
    "options": [
      "سرقة كلمة مرور الخادم مباشرة",
      "إغراق الشبكة بالطلبات",
      "تشفير قاعدة البيانات",
      "حقن script أو markup ضار يُنفذ في سياق صفحة موثوقة"
    ],
    "answer": 3,
    "explanation": "يستغل XSS عرض بيانات غير موثوقة دون معالجة مناسبة للسياق."
  },
  {
    "id": "js-20-002",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "أي طريقة أأمن لعرض نص مستخدم داخل عنصر؟",
    "code": "el.textContent = userInput;",
    "options": [
      "innerHTML",
      "textContent لأنه يعامل القيمة كنص",
      "document.write",
      "eval"
    ],
    "answer": 1,
    "explanation": "textContent لا يفسر القيمة كـ HTML."
  },
  {
    "id": "js-20-003",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "لماذا لا يكفي escape واحد لكل سياقات الإخراج؟",
    "options": [
      "لأن HTML وattribute وURL وJavaScript لها قواعد مختلفة",
      "لأن escape يبطئ الصفحة",
      "لأن المتصفحات لا تدعمه",
      "لأن النص العربي مستثنى"
    ],
    "answer": 0,
    "explanation": "الترميز الصحيح يعتمد على سياق الإدراج."
  },
  {
    "id": "js-20-004",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما دور Content Security Policy؟",
    "options": [
      "استبدال إصلاح XSS بالكامل",
      "تشفير قاعدة البيانات",
      "تقييد مصادر script وغيرها كطبقة دفاع إضافية",
      "منع كل الطلبات"
    ],
    "answer": 2,
    "explanation": "CSP يقلل أثر الحقن لكنه لا يغني عن الترميز والتنقية."
  },
  {
    "id": "js-20-005",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ماذا يحمي HTTPS أساساً؟",
    "options": [
      "أخطاء منطق التطبيق",
      "كلمات مرور ضعيفة",
      "XSS داخل الصفحة",
      "سرية وسلامة البيانات أثناء النقل"
    ],
    "answer": 3,
    "explanation": "TLS يحمي القناة ولا يصلح ثغرات التطبيق."
  },
  {
    "id": "js-20-006",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ماذا يفعل HttpOnly على cookie؟",
    "options": [
      "يمنع إرسالها للخادم",
      "يمنع JavaScript من قراءتها عبر document.cookie",
      "يشفر قيمتها تلقائياً",
      "يجعلها دائمة"
    ],
    "answer": 1,
    "explanation": "يقلل HttpOnly سرقة cookie عبر XSS دون منع XSS نفسه."
  },
  {
    "id": "js-20-007",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ماذا يفعل Secure على cookie؟",
    "options": [
      "يقصر إرسالها على اتصالات HTTPS",
      "يمنع JavaScript من قراءتها",
      "يوقع قيمتها",
      "يحدد انتهاءها"
    ],
    "answer": 0,
    "explanation": "Secure يحمي cookie من الإرسال عبر HTTP العادي."
  },
  {
    "id": "js-20-008",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما هجوم CSRF؟",
    "options": [
      "حقن script في الصفحة",
      "تخمين كلمة المرور",
      "إجبار متصفح مستخدم مسجل على إرسال طلب غير مقصود لموقع موثوق",
      "قراءة ذاكرة الخادم"
    ],
    "answer": 2,
    "explanation": "يستغل CSRF إرسال المتصفح لبيانات الاعتماد تلقائياً."
  },
  {
    "id": "js-20-009",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما فائدة CSRF token؟",
    "options": [
      "تشفير كلمة المرور",
      "تسريع النموذج",
      "إخفاء HTML",
      "إثبات أن الطلب صادر من نموذج التطبيق المقصود"
    ],
    "answer": 3,
    "explanation": "token غير متوقع لا يستطيع موقع مهاجم معرفته عادة."
  },
  {
    "id": "js-20-010",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "كيف نمنع SQL Injection عند إدخال قيمة مستخدم في استعلام؟",
    "options": [
      "دمج النص مع علامات اقتباس",
      "Parameterized queries أو prepared statements",
      "إخفاء رسالة الخطأ فقط",
      "استخدام GET بدل POST"
    ],
    "answer": 1,
    "explanation": "يفصل الربط بين بنية الاستعلام والبيانات."
  },
  {
    "id": "js-20-011",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "لماذا نتجنب eval مع بيانات غير موثوقة؟",
    "options": [
      "لأنه ينفذ النص ككود بصلاحيات الصفحة",
      "لأنه بطيء فقط",
      "لأنه لا يدعم الأرقام",
      "لأنه يغير CSS"
    ],
    "answer": 0,
    "explanation": "تنفيذ مدخل مهاجم يؤدي إلى اختراق سياق التطبيق."
  },
  {
    "id": "js-20-012",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "لماذا لا تكفي validation في المتصفح؟",
    "options": [
      "لأن JavaScript لا يعمل دائماً",
      "لأن الخادم لا يستقبل JSON",
      "يمكن للمهاجم تجاوز الواجهة وإرسال طلب مباشر للخادم",
      "لأن validation ممنوعة"
    ],
    "answer": 2,
    "explanation": "يجب التحقق والتصريح على الخادم دائماً."
  },
  {
    "id": "js-20-013",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما مبدأ Least Privilege؟",
    "options": [
      "منح المدير كل شيء",
      "إخفاء الأزرار فقط",
      "استخدام كلمة مرور طويلة",
      "منح كل مستخدم أو عملية أقل صلاحيات لازمة فقط"
    ],
    "answer": 3,
    "explanation": "تقليل الصلاحيات يحد من أثر الاختراق أو الخطأ."
  },
  {
    "id": "js-20-014",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "أين لا يجب وضع API secret؟",
    "options": [
      "في متغير بيئة على الخادم",
      "في JavaScript المرسل إلى المتصفح",
      "في secret manager",
      "في إعداد خادم غير منشور"
    ],
    "answer": 1,
    "explanation": "كل ما يصل للمتصفح يمكن للمستخدم فحصه واستخراجه."
  },
  {
    "id": "js-20-015",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "لماذا نحدّث dependencies ونراجع تنبيهاتها؟",
    "options": [
      "لإصلاح ثغرات معروفة في مكتبات مستخدمة",
      "لزيادة حجم المشروع",
      "لإلغاء الاختبارات",
      "لمنع npm من العمل"
    ],
    "answer": 0,
    "explanation": "سلسلة التوريد جزء من سطح الهجوم."
  },
  {
    "id": "js-20-016",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما CORS في جوهره؟",
    "options": [
      "آلية authentication",
      "جدار ناري للخادم",
      "سياسة متصفح تنظم قراءة ردود cross-origin وفق ترويسات الخادم",
      "تشفير للطلبات"
    ],
    "answer": 2,
    "explanation": "CORS لا يمنع إرسال كل الطلبات ولا يثبت هوية المستخدم."
  },
  {
    "id": "js-20-017",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما الفرق بين Authentication وAuthorization؟",
    "options": [
      "الأول صلاحيات والثاني هوية",
      "لا فرق",
      "الأول للشبكة فقط",
      "الأول إثبات الهوية والثاني تحديد الصلاحيات"
    ],
    "answer": 3,
    "explanation": "قد يكون المستخدم موثّقاً لكنه غير مخوّل لعملية معينة."
  },
  {
    "id": "js-20-018",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "كيف تُخزن كلمات المرور على الخادم؟",
    "options": [
      "نصاً صريحاً",
      "بـ hash بطيء مملّح مثل Argon2id أو bcrypt",
      "بـ MD5 سريع",
      "بترميز Base64"
    ],
    "answer": 1,
    "explanation": "خوارزميات كلمات المرور مصممة لإبطاء التخمين دون اتصال."
  },
  {
    "id": "js-20-019",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "متى نستخدم encodeURIComponent؟",
    "options": [
      "لترميز قيمة داخل مكوّن URL مثل query parameter",
      "لتنقية HTML",
      "لتشفير كلمة مرور",
      "لمنع CSRF"
    ],
    "answer": 0,
    "explanation": "يرمز الأحرف الخاصة في مكوّن URL لا في الصفحة كلها."
  },
  {
    "id": "js-20-020",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "كيف نمنع Open Redirect؟",
    "options": [
      "قبول أي URL من query",
      "استخدام HTTPS فقط",
      "السماح بوجهات داخلية أو allowlist موثوقة فقط",
      "إخفاء الرابط"
    ],
    "answer": 2,
    "explanation": "التحقق من الوجهة يمنع استغلال ثقة النطاق للتصيد."
  },
  {
    "id": "js-20-021",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما clickjacking؟",
    "options": [
      "سرقة cookie بالشبكة",
      "حقن SQL",
      "إغراق الخادم",
      "تضمين صفحة داخل إطار خادع لدفع المستخدم للنقر دون قصد"
    ],
    "answer": 3,
    "explanation": "تقييد framing يمنع إخفاء واجهة الموقع داخل صفحة مهاجم."
  },
  {
    "id": "js-20-022",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "لماذا لا نعرض stack trace للمستخدم في الإنتاج؟",
    "options": [
      "لأنه يبطئ المتصفح دائماً",
      "قد يكشف تفاصيل داخلية تساعد المهاجم",
      "لأنه يمنع تسجيل الخطأ",
      "لأنه يغير البيانات"
    ],
    "answer": 1,
    "explanation": "نعرض رسالة عامة ونسجل التفاصيل بأمان على الخادم."
  },
  {
    "id": "js-20-023",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "أي مسار يمثل DOM XSS؟",
    "code": "el.innerHTML = location.hash;",
    "options": [
      "مصدر غير موثوق يصل إلى sink يفسر HTML",
      "استخدام textContent",
      "قراءة hash دون عرضه",
      "تعيين class ثابت"
    ],
    "answer": 0,
    "explanation": "الخطر في تدفق البيانات من source إلى sink خطير."
  },
  {
    "id": "js-20-024",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "متى نحتاج sanitizer مثل DOMPurify؟",
    "options": [
      "عند عرض نص عادي بـ textContent",
      "لتشفير كلمة المرور",
      "عند عرض HTML غني من مصدر غير موثوق بعد تنقيته وفق سياسة",
      "لمنع SQL Injection"
    ],
    "answer": 2,
    "explanation": "التنقية تزيل عناصر وخصائص خطيرة مع إبقاء markup مسموح."
  },
  {
    "id": "js-20-025",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما Prototype Pollution؟",
    "options": [
      "تغيير لون prototype",
      "إضافة method مقصودة في الكود",
      "حذف كائن",
      "تلويث Object.prototype عبر دمج مفاتيح مثل __proto__"
    ],
    "answer": 3,
    "explanation": "التلويث يؤثر في كائنات كثيرة ترث من prototype."
  },
  {
    "id": "js-20-026",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "أي دفاع يقلل Prototype Pollution عند دمج JSON؟",
    "options": [
      "دمج كل المفاتيح بلا فحص",
      "التحقق بمخطط ورفض مفاتيح خطيرة أو استخدام Map/Object.create(null) بحسب التصميم",
      "استخدام eval",
      "إخفاء JSON"
    ],
    "answer": 1,
    "explanation": "تقييد البنية والمفاتيح يمنع الوصول إلى prototype."
  },
  {
    "id": "js-20-027",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "لماذا تضعف 'unsafe-inline' في script-src حماية CSP؟",
    "options": [
      "تسمح بتنفيذ scripts مضمنة قد يحقنها المهاجم",
      "تمنع كل الصور",
      "تلغي HTTPS",
      "تجعل cookie مكشوفة"
    ],
    "answer": 0,
    "explanation": "الأفضل nonce أو hash لما يلزم من scripts مضمنة موثوقة."
  },
  {
    "id": "js-20-028",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما فكرة Trusted Types؟",
    "options": [
      "الوثوق بكل HTML",
      "تشفير DOM",
      "إلزام sinks الخطيرة بقيم من سياسات تنقية معتمدة",
      "منع event handlers كلها"
    ],
    "answer": 2,
    "explanation": "تقلل Trusted Types وصول strings غير موثوقة إلى DOM sinks."
  },
  {
    "id": "js-20-029",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما قيد SameSite=Lax في منع CSRF؟",
    "options": [
      "لا تُرسل أبداً",
      "تعمل فقط في Firefox",
      "تلغي الحاجة إلى HTTPS",
      "قد تُرسل cookie مع تنقلات top-level GET cross-site"
    ],
    "answer": 3,
    "explanation": "لذلك يجب ألا تغيّر طلبات GET حالة الخادم."
  },
  {
    "id": "js-20-030",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "لماذا لا يصح Access-Control-Allow-Origin: * مع credentials؟",
    "options": [
      "لأنه يسرع الطلب",
      "المتصفح يرفض قراءة رد credentialed مع wildcard",
      "لأنه يشفر الرد",
      "لأنه يمنع preflight دائماً"
    ],
    "answer": 1,
    "explanation": "يجب عكس origin موثوق محدد مع Allow-Credentials."
  },
  {
    "id": "js-20-031",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما المقايضة بين JWT في localStorage وcookie HttpOnly؟",
    "options": [
      "الأول أكثر تعرضاً لسرقة XSS والثاني يحتاج حماية CSRF",
      "localStorage آمن تماماً",
      "cookie تمنع XSS",
      "لا فرق أمنياً"
    ],
    "answer": 0,
    "explanation": "الاختيار يعتمد على التهديدات وضوابط الجلسة المصاحبة."
  },
  {
    "id": "js-20-032",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "لماذا نستخدم مقارنة constant-time للتحقق من secret token على الخادم؟",
    "options": [
      "لتسريع كل الطلبات",
      "لمنع XSS",
      "لتقليل تسرب معلومات عبر زمن المقارنة",
      "لتشفير token"
    ],
    "answer": 2,
    "explanation": "المقارنة العادية قد تتوقف عند أول اختلاف فتكشف توقيتاً."
  },
  {
    "id": "js-20-033",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "أي مجموعة تقلل هجمات تخمين تسجيل الدخول؟",
    "options": [
      "رسالة خطأ مفصلة عن وجود الحساب",
      "كلمة مرور قصيرة",
      "إلغاء HTTPS",
      "Rate limiting وتأخير تدريجي وMFA وتنبيهات"
    ],
    "answer": 3,
    "explanation": "الدفاعات المتطبقة ترفع كلفة التخمين وتحد أثره."
  },
  {
    "id": "js-20-034",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما معالجة آمنة لرفع ملف؟",
    "options": [
      "الثقة بامتداد الملف فقط",
      "فحص الحجم والنوع فعلياً واسم عشوائي وتخزين خارج web root",
      "تنفيذ الملف للتحقق",
      "حفظه باسمه الأصلي في مجلد عام"
    ],
    "answer": 1,
    "explanation": "لا يكفي MIME أو الامتداد المرسل من العميل."
  },
  {
    "id": "js-20-035",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما SSRF وكيف نقلله؟",
    "options": [
      "جعل الخادم يطلب URL يتحكم به المهاجم؛ نستخدم allowlist ونمنع وجهات داخلية",
      "حقن HTML؛ نستخدم textContent",
      "سرقة cookie؛ نستخدم Secure",
      "تخمين كلمة مرور؛ نستخدم MFA"
    ],
    "answer": 0,
    "explanation": "يجب تقييد الوجهات والبروتوكولات وإعادة التوجيه."
  },
  {
    "id": "js-20-036",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "كيف نمنع Path Traversal عند قراءة ملف باسم من المستخدم؟",
    "options": [
      "إضافة ../ عند الحاجة",
      "الثقة باسم الملف",
      "تطبيع المسار والتحقق أنه داخل المجلد الأساسي المسموح",
      "استخدام GET"
    ],
    "answer": 2,
    "explanation": "التحقق بعد resolve يمنع الخروج من المجلد المقصود."
  },
  {
    "id": "js-20-037",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما Mass Assignment؟",
    "options": [
      "إرسال رسائل كثيرة",
      "تعيين متغيرات كثيرة",
      "ضغط البيانات",
      "ربط حقول طلب كثيرة مباشرة بنموذج فيغير المستخدم حقولاً محظورة مثل role"
    ],
    "answer": 3,
    "explanation": "allowlist للحقول القابلة للتحديث يمنع تجاوز الصلاحيات."
  },
  {
    "id": "js-20-038",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "لماذا JSON.parse أأمن من eval لتحويل JSON؟",
    "options": [
      "ينفذ الدوال داخل JSON",
      "يحلل البيانات دون تنفيذها ككود",
      "يشفر البيانات",
      "يتحقق من الصلاحيات"
    ],
    "answer": 1,
    "explanation": "ما زال يلزم التحقق من بنية البيانات بعد التحليل."
  },
  {
    "id": "js-20-039",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "أي ترويسة CSP تتحكم في تضمين الصفحة داخل إطارات؟",
    "options": [
      "frame-ancestors",
      "script-src",
      "img-src",
      "connect-src"
    ],
    "answer": 0,
    "explanation": "frame-ancestors تحدد من يستطيع تضمين الصفحة."
  },
  {
    "id": "js-20-040",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما فائدة Subresource Integrity لملف CDN؟",
    "options": [
      "يسرع CDN دائماً",
      "يشفر الملف",
      "يتحقق المتصفح من hash الملف ويرفضه إن تغير",
      "يمنع كل XSS"
    ],
    "answer": 2,
    "explanation": "SRI يحمي من استبدال مورد خارجي متوقع المحتوى."
  },
  {
    "id": "js-20-041",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "ما Mutation XSS؟",
    "options": [
      "تغيير كلمة المرور",
      "تبديل عنوان IP",
      "حذف cookie",
      "تحول markup بعد التنقية عند إعادة تحليله في سياق مختلف إلى محتوى خطير"
    ],
    "answer": 3,
    "explanation": "اختلاف parsing بين sanitizer والمتصفح قد يعيد إحياء payload."
  },
  {
    "id": "js-20-042",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "ما شرط CSP nonce الفعال؟",
    "options": [
      "قيمة ثابتة في كل الصفحات",
      "قيمة عشوائية غير متوقعة لكل response وترتبط بالـ scripts المسموحة",
      "اسم النطاق",
      "رقم إصدار التطبيق"
    ],
    "answer": 1,
    "explanation": "إعادة استخدام nonce تسمح للمهاجم بنسخه إن عرفه."
  },
  {
    "id": "js-20-043",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "لماذا لا يكفي حظر __proto__ فقط ضد Prototype Pollution؟",
    "options": [
      "قد يصل المهاجم عبر مسار constructor.prototype",
      "لأن JSON لا يحتوي مفاتيح",
      "لأن prototype غير موجود",
      "لأن الدمج آمن دائماً"
    ],
    "answer": 0,
    "explanation": "يجب حظر أو تقييد مسارات خطيرة متعددة والتحقق من البنية."
  },
  {
    "id": "js-20-044",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "لماذا يستخدم OAuth للعميل العام PKCE؟",
    "options": [
      "لتشفير كلمة مرور المستخدم",
      "لإلغاء redirect URI",
      "لربط authorization code بمن بدأ الطلب وتقليل اعتراض الكود",
      "لمنع CORS"
    ],
    "answer": 2,
    "explanation": "code verifier وchallenge يثبتان حيازة العميل للسر المؤقت."
  },
  {
    "id": "js-20-045",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "ما Session Fixation وكيف نمنعه؟",
    "options": [
      "سرقة الشاشة؛ نغير CSS",
      "تثبيت IP؛ نستخدم VPN",
      "حفظ كلمة المرور؛ نستخدم Base64",
      "فرض معرف جلسة قبل الدخول ثم استخدامه بعده؛ نجدّد المعرف بعد authentication"
    ],
    "answer": 3,
    "explanation": "تدوير session ID بعد تغير مستوى الثقة يبطل المعرف القديم."
  },
  {
    "id": "js-20-046",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "كيف نتعامل مع cache لرد يحتوي بيانات حساسة خاصة بمستخدم؟",
    "options": [
      "public مع max-age طويل",
      "Cache-Control: no-store أو سياسة خاصة مدروسة تمنع التخزين المشترك",
      "حفظه في localStorage",
      "إزالة HTTPS"
    ],
    "answer": 1,
    "explanation": "منع التخزين يقلل تسرب البيانات لمستخدم أو جهاز لاحق."
  },
  {
    "id": "js-20-047",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "ما DNS Rebinding في سياق SSRF؟",
    "options": [
      "تغير نتيجة DNS بين التحقق والطلب إلى عنوان داخلي",
      "تغيير اسم النطاق في المتصفح",
      "حذف سجل DNS",
      "استخدام IPv6 فقط"
    ],
    "answer": 0,
    "explanation": "التحقق المنفصل عن الاتصال يخلق فجوة زمنية يستغلها المهاجم."
  },
  {
    "id": "js-20-048",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "أي ممارسة تقوي أمان supply chain في npm؟",
    "options": [
      "تثبيت أحدث إصدار دائماً بلا مراجعة",
      "حذف lockfile",
      "lockfile ومراجعة التحديثات وتقييد install scripts والتحقق من مصدر الحزم",
      "منح كل الحزم صلاحيات كاملة"
    ],
    "answer": 2,
    "explanation": "تقليل الثقة العمياء يحد من حزمة مخترقة أو خبيثة."
  },
  {
    "id": "js-20-049",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "ما TOCTOU في فحص صلاحية ملف ثم فتحه لاحقاً؟",
    "options": [
      "خطأ في ترميز النص",
      "ازدواج طلب HTTP",
      "بطء قاعدة البيانات",
      "تغير الحالة بين الفحص والاستخدام فيُستغل الفارق الزمني"
    ],
    "answer": 3,
    "explanation": "العمليات الذرية أو الفتح ثم الفحص على handle تقلل الفجوة."
  },
  {
    "id": "js-20-050",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "لماذا لا يمكن ربط اسم جدول SQL كـ parameter عادة؟",
    "options": [
      "لأن SQL لا يدعم الجداول",
      "المعاملات للقيم لا لمعرفات البنية؛ يلزم allowlist للجدول أو العمود",
      "لأن parameter يشفر الاسم",
      "لأن الاستعلام يصبح GET"
    ],
    "answer": 1,
    "explanation": "اختيار المعرفات من قائمة ثابتة يمنع حقن البنية."
  }
];
