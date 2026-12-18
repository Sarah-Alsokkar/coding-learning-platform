// بنك أسئلة Python — بيانات فقط، منفصلة عن واجهة الاختبار.
// كل سؤال بهدف تعليمي فريد، والإجابة الصحيحة فهرسها في answer قبل أي خلط في الواجهة.

export type PythonDifficulty = "easy" | "medium" | "hard";

export type PythonQuestion = {
  id: string;
  topic: string;
  difficulty: PythonDifficulty;
  question: string;
  code?: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
};

export const pythonQuestions: PythonQuestion[] = [
  {
    "id": "py-01-001",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما الامتداد القياسي لملفات كود Python؟",
    "options": [
      ".py",
      ".python",
      ".pyc فقط للملفات المصدرية",
      ".pyw فقط دائماً"
    ],
    "answer": 0,
    "explanation": "الامتداد القياسي لملفات المصدر هو .py، بينما .pyc لملفات bytecode المترجمة."
  },
  {
    "id": "py-01-002",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "كيف تبدأ التعليقات في Python؟",
    "options": [
      "بالرمز // حتى نهاية السطر",
      "بالرمز # حتى نهاية السطر",
      "بالرمز /* وينتهي بـ */",
      "بالرمز -- حتى نهاية السطر"
    ],
    "answer": 1,
    "explanation": "يبدأ التعليق في Python بالرمز # ويمتد حتى نهاية السطر."
  },
  {
    "id": "py-01-003",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print('Madar')",
    "options": [
      "'Madar' مع علامتي الاقتباس",
      "print Madar",
      "Madar",
      "SyntaxError"
    ],
    "answer": 2,
    "explanation": "الدالة print تعرض محتوى السلسلة النصية دون علامتي الاقتباس."
  },
  {
    "id": "py-01-004",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ماذا تحدد المسافة البادئة (indentation) في Python؟",
    "options": [
      "نهاية كل تعليق",
      "نوع المتغير",
      "ترتيب تنفيذ الأسطر عشوائياً",
      "الكتل البرمجية التابعة لبنية مثل if أو def"
    ],
    "answer": 3,
    "explanation": "في Python تحل المسافة البادئة محل الأقواس المعقوفة لتحديد الكتل البرمجية."
  },
  {
    "id": "py-01-005",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما الرمز الذي يجب أن ينتهي به سطر if قبل الكتلة التابعة؟",
    "code": "if x > 0 ___",
    "options": [
      "النقطتان الرأسيتان :",
      "الفاصلة المنقوطة ;",
      "القوس }",
      "النقطة ."
    ],
    "answer": 0,
    "explanation": "تنتهي ترويسة البنى المركبة مثل if وfor وdef بالنقطتين الرأسيتين."
  },
  {
    "id": "py-01-006",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "هل Python حساسة لحالة الأحرف في أسماء الدوال؟",
    "code": "Print('hi')",
    "options": [
      "لا، Print وprint متكافئتان",
      "نعم، وسيحدث NameError لأن Print غير معرفة",
      "نعم، لكنها تطبع hi ثم تحذر",
      "لا، إلا داخل السلاسل النصية"
    ],
    "answer": 1,
    "explanation": "Python حساسة لحالة الأحرف، والدالة المدمجة اسمها print بأحرف صغيرة."
  },
  {
    "id": "py-01-007",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "أي خيار يعرّف سلسلة نصية صحيحة؟",
    "options": [
      "name = Sara",
      "name = 'Sara\"",
      "name = 'Sara'",
      "name = (Sara)"
    ],
    "answer": 2,
    "explanation": "يجب إحاطة النص بعلامتي اقتباس متطابقتين، مفردتين أو مزدوجتين."
  },
  {
    "id": "py-01-008",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "كيف تُفصل العبارات (statements) عادة في Python؟",
    "options": [
      "بفاصلة منقوطة إلزامية",
      "بقوس معقوف",
      "بمسافة واحدة",
      "بسطر جديد لكل عبارة"
    ],
    "answer": 3,
    "explanation": "الفاصل الطبيعي بين العبارات هو السطر الجديد، والفاصلة المنقوطة اختيارية."
  },
  {
    "id": "py-01-009",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = 1; y = 2; print(x + y)",
    "options": [
      "3",
      "12",
      "SyntaxError بسبب الفاصلة المنقوطة",
      "1;2"
    ],
    "answer": 0,
    "explanation": "تسمح الفاصلة المنقوطة بوضع أكثر من عبارة بسيطة في سطر واحد، ومجموع 1 و2 هو 3."
  },
  {
    "id": "py-01-010",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما وظيفة الأقواس في استدعاء الدالة print('hi')؟",
    "options": [
      "تعريف كتلة برمجية",
      "تمرير الوسائط إلى الدالة",
      "إنشاء قائمة",
      "تحويل النص إلى عدد"
    ],
    "answer": 1,
    "explanation": "أقواس الاستدعاء تحتوي الوسائط الممررة إلى الدالة."
  },
  {
    "id": "py-01-011",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "أي كلمة مفتاحية تُستخدم لتعريف دالة؟",
    "options": [
      "function",
      "func",
      "def",
      "define"
    ],
    "answer": 2,
    "explanation": "تُعرَّف الدوال في Python بالكلمة المفتاحية def."
  },
  {
    "id": "py-01-012",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما الصيغة الصحيحة لقيمة الصواب المنطقية؟",
    "options": [
      "true",
      "TRUE",
      "yes",
      "True"
    ],
    "answer": 3,
    "explanation": "القيمة المنطقية تُكتب True بحرف أول كبير، وكذلك False وNone."
  },
  {
    "id": "py-01-013",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما الصيغة الصحيحة لقيمة العدم؟",
    "options": [
      "None",
      "null",
      "nil",
      "void"
    ],
    "answer": 0,
    "explanation": "قيمة غياب القيمة في Python هي None."
  },
  {
    "id": "py-01-014",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "كيف تُكتب سلسلة نصية متعددة الأسطر حرفياً؟",
    "options": [
      "بعلامة اقتباس مفردة واحدة فقط",
      "بثلاث علامات اقتباس ''' أو \"\"\"",
      "بالرمز /* */",
      "بأقواس مربعة"
    ],
    "answer": 1,
    "explanation": "السلاسل ثلاثية الاقتباس يمكن أن تمتد عبر عدة أسطر."
  },
  {
    "id": "py-01-015",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما دور البادئة f قبل السلسلة النصية؟",
    "code": "name = 'Sara'\nprint(f'Hi {name}')",
    "options": [
      "جعل النص ملفاً",
      "تحويل النص إلى float",
      "تفعيل f-string لدمج قيم التعبيرات داخل النص",
      "جعل النص تعليقاً"
    ],
    "answer": 2,
    "explanation": "في f-string تُقيَّم التعبيرات داخل الأقواس المعقوفة وتُدمج في النص."
  },
  {
    "id": "py-01-016",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(1_000 + 500)",
    "options": [
      "1_000500",
      "SyntaxError",
      "1000500",
      "1500"
    ],
    "answer": 3,
    "explanation": "الشرطة السفلية فاصل بصري داخل الأعداد ولا تغير القيمة، فالناتج 1500."
  },
  {
    "id": "py-01-017",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "أي صيغة تمثل عدداً بالنظام الست عشري؟",
    "options": [
      "0xFF",
      "xFF",
      "#FF",
      "0hFF"
    ],
    "answer": 0,
    "explanation": "تبدأ الأعداد الست عشرية بالبادئة 0x."
  },
  {
    "id": "py-01-018",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "أي صيغة تمثل عدداً بالنظام الثنائي؟",
    "options": [
      "b1010",
      "0b1010",
      "0t1010",
      "1010b"
    ],
    "answer": 1,
    "explanation": "تبدأ الأعداد الثنائية بالبادئة 0b."
  },
  {
    "id": "py-01-019",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما وظيفة النقطة في text.upper()؟",
    "options": [
      "إنهاء العبارة",
      "فصل الوسائط",
      "الوصول إلى سمة أو دالة تابعة للكائن",
      "بدء تعليق"
    ],
    "answer": 2,
    "explanation": "النقطة هي عامل الوصول إلى السمات والدوال التابعة للكائن."
  },
  {
    "id": "py-01-020",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما وظيفة الأقواس المربعة في items[0]؟",
    "options": [
      "استدعاء دالة",
      "تعريف كتلة",
      "إنشاء مجموعة set",
      "الوصول إلى عنصر بفهرسه"
    ],
    "answer": 3,
    "explanation": "تُستخدم الأقواس المربعة للفهرسة والوصول إلى العناصر."
  },
  {
    "id": "py-01-021",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "أي عبارة تستورد وحدة math؟",
    "options": [
      "import math",
      "include math",
      "using math",
      "require math"
    ],
    "answer": 0,
    "explanation": "تُستورد الوحدات بعبارة import."
  },
  {
    "id": "py-01-022",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "كيف نستورد الدالة sqrt فقط من وحدة math؟",
    "options": [
      "import sqrt from math",
      "from math import sqrt",
      "from sqrt import math",
      "include math.sqrt"
    ],
    "answer": 1,
    "explanation": "صيغة from module import name تستورد اسماً محدداً من الوحدة."
  },
  {
    "id": "py-01-023",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما دور الكلمة as في عبارة الاستيراد؟",
    "code": "import math as m",
    "options": [
      "حذف الوحدة بعد الاستيراد",
      "تحويل الوحدة إلى سلسلة",
      "إعطاء اسم مستعار للوحدة",
      "تشغيل الوحدة كبرنامج"
    ],
    "answer": 2,
    "explanation": "تُستخدم as لإنشاء اسم مستعار أقصر أو أوضح للوحدة المستوردة."
  },
  {
    "id": "py-01-024",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "ما وظيفة العبارة pass؟",
    "options": [
      "إنهاء البرنامج فوراً",
      "تخطي الدالة التالية",
      "طباعة سطر فارغ",
      "عنصر نائب لا يفعل شيئاً حيث تُطلب عبارة نحوياً"
    ],
    "answer": 3,
    "explanation": "pass عبارة فارغة تُستخدم مؤقتاً مكان كتلة لم تُكتب بعد."
  },
  {
    "id": "py-01-025",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "أين توضع docstring الخاصة بدالة؟",
    "options": [
      "كأول عبارة داخل جسم الدالة",
      "قبل كلمة def",
      "بعد آخر سطر في الملف حتماً",
      "داخل تعليق #"
    ],
    "answer": 0,
    "explanation": "docstring هي أول عبارة في جسم الدالة أو الوحدة أو الصنف."
  },
  {
    "id": "py-01-026",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "هل يجب أن تكون المسافة البادئة أربع مسافات حتماً؟",
    "options": [
      "نعم، وإلا حدث SyntaxError دائماً",
      "لا، المهم الاتساق داخل الكتلة، وأربع مسافات هي الاصطلاح الشائع",
      "نعم، لكن في الدوال فقط",
      "لا، يمكن تجاهلها تماماً"
    ],
    "answer": 1,
    "explanation": "Python لا تفرض أربع مسافات، لكنها تفرض اتساق مستوى الإزاحة داخل الكتلة."
  },
  {
    "id": "py-01-027",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "أي اسم متغير صالح نحوياً؟",
    "options": [
      "2count",
      "count-2",
      "_count2",
      "class"
    ],
    "answer": 2,
    "explanation": "يبدأ الاسم بحرف أو شرطة سفلية، ويمكن أن يحتوي أرقاماً بعد ذلك، ولا يكون كلمة مفتاحية."
  },
  {
    "id": "py-01-028",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "easy",
    "question": "أي اسم غير صالح لأنه كلمة مفتاحية محجوزة؟",
    "options": [
      "total",
      "for_loop",
      "value1",
      "for"
    ],
    "answer": 3,
    "explanation": "الكلمات المفتاحية مثل for لا يمكن استخدامها أسماء للمتغيرات."
  },
  {
    "id": "py-01-029",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "total = (10 +\n         20)\nprint(total)",
    "options": [
      "30",
      "SyntaxError لأن السطر انكسر",
      "10",
      "1020"
    ],
    "answer": 0,
    "explanation": "داخل الأقواس يستمر التعبير ضمنياً عبر الأسطر دون حاجة إلى شرطة مائلة."
  },
  {
    "id": "py-01-030",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ماذا يحدث عند خلط tabs وspaces في إزاحة الكتلة نفسها بشكل غير متسق؟",
    "options": [
      "يُتجاهل الفرق دائماً",
      "قد يحدث TabError",
      "تتحول المسافات إلى تعليقات",
      "يُعاد ترتيب الأسطر"
    ],
    "answer": 1,
    "explanation": "خلط tabs وspaces بصورة غامضة يرفع TabError، لذا يُفضَّل استخدام المسافات فقط."
  },
  {
    "id": "py-01-031",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ما نوع الخطأ في الكود التالي؟",
    "code": "if x > 0\n    print(x)",
    "options": [
      "NameError فقط",
      "TypeError",
      "SyntaxError لغياب النقطتين الرأسيتين",
      "لا يوجد خطأ"
    ],
    "answer": 2,
    "explanation": "غياب النقطتين بعد شرط if خطأ نحوي يُكتشف قبل التنفيذ."
  },
  {
    "id": "py-01-032",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ما الفرق بين SyntaxError وNameError؟",
    "options": [
      "كلاهما يحدث قبل التنفيذ دائماً",
      "الأول يحدث في الطباعة فقط",
      "لا فرق بينهما",
      "الأول خطأ في بنية الكود، والثاني استخدام اسم غير معرف وقت التنفيذ"
    ],
    "answer": 3,
    "explanation": "SyntaxError يتعلق بقواعد اللغة، بينما NameError يحدث عند تقييم اسم غير موجود."
  },
  {
    "id": "py-01-033",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ماذا تفعل البادئة r في r'C:\\new'؟",
    "options": [
      "تجعل الشرطة المائلة حرفاً عادياً فلا تُفسَّر \\n سطراً جديداً",
      "تجعل النص قابلاً للقراءة فقط",
      "تحول النص إلى bytes",
      "تعكس ترتيب الحروف"
    ],
    "answer": 0,
    "explanation": "في raw string تُعامل الشرطات المائلة حرفياً، وهو مفيد في مسارات الملفات والتعبيرات النمطية."
  },
  {
    "id": "py-01-034",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "data = b'abc'\nprint(type(data).__name__)",
    "options": [
      "str",
      "bytes",
      "bytearray",
      "list"
    ],
    "answer": 1,
    "explanation": "البادئة b تنشئ كائن bytes لا سلسلة str."
  },
  {
    "id": "py-01-035",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ما قيمة العدد 1e3؟",
    "options": [
      "1000 من نوع int",
      "13",
      "1000.0 من نوع float",
      "SyntaxError"
    ],
    "answer": 2,
    "explanation": "الصيغة الأسية 1e3 تعني 1×10³ وتنتج float قيمته 1000.0."
  },
  {
    "id": "py-01-036",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = ...\nprint(x is Ellipsis)",
    "options": [
      "False",
      "SyntaxError",
      "None",
      "True"
    ],
    "answer": 3,
    "explanation": "النقاط الثلاث ... هي القيمة Ellipsis نفسها."
  },
  {
    "id": "py-01-037",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ما أثر كتابة فاصلة أخيرة زائدة في قائمة متعددة الأسطر؟",
    "code": "items = [\n    1,\n    2,\n]",
    "options": [
      "مسموحة وتسهل إضافة عناصر لاحقاً",
      "تسبب SyntaxError",
      "تضيف عنصر None",
      "تحول القائمة إلى tuple"
    ],
    "answer": 0,
    "explanation": "الفاصلة الأخيرة trailing comma مسموحة في القوائم والقواميس واستدعاءات الدوال."
  },
  {
    "id": "py-01-038",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "pair = 1, 2\nprint(type(pair).__name__)",
    "options": [
      "list",
      "tuple",
      "set",
      "int"
    ],
    "answer": 1,
    "explanation": "الفاصلة هي ما ينشئ tuple، والأقواس اختيارية في كثير من المواضع."
  },
  {
    "id": "py-01-039",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ما وظيفة الرمز @ فوق تعريف دالة؟",
    "options": [
      "بدء تعليق",
      "ضرب المصفوفات دائماً",
      "تطبيق decorator على الدالة",
      "تعريف متغير عام"
    ],
    "answer": 2,
    "explanation": "السطر الذي يبدأ بـ @ يطبق decorator يغلف الدالة أو الصنف."
  },
  {
    "id": "py-01-040",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "أي صيغة تعرّف دالة مجهولة صغيرة؟",
    "options": [
      "def lambda x: x * 2",
      "fn x => x * 2",
      "lambda(x) { return x * 2 }",
      "lambda x: x * 2"
    ],
    "answer": 3,
    "explanation": "تُعرَّف الدوال المجهولة بـ lambda متبوعة بالوسائط ثم نقطتين ثم تعبير واحد."
  },
  {
    "id": "py-01-041",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ماذا تعني كتابة x: int في تعريف دالة؟",
    "code": "def f(x: int):\n    return x",
    "options": [
      "type hint يوثق النوع المتوقع دون فرضه وقت التشغيل",
      "تحويل إجباري إلى int",
      "إعلان متغير عام",
      "قيمة افتراضية"
    ],
    "answer": 0,
    "explanation": "التلميحات النوعية annotations توثيقية ولا تفرض النوع أثناء التشغيل افتراضياً."
  },
  {
    "id": "py-01-042",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "value = 'yes' if 3 > 2 else 'no'\nprint(value)",
    "options": [
      "no",
      "yes",
      "True",
      "SyntaxError"
    ],
    "answer": 1,
    "explanation": "التعبير الشرطي يختار القيمة الأولى عند تحقق الشرط."
  },
  {
    "id": "py-01-043",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "hard",
    "question": "في تعريف def f(a, /, b, *, c): ما معنى الرمز /؟",
    "options": [
      "قسمة a على b",
      "نهاية التعريف",
      "الوسائط قبله positional-only لا تُمرر بالاسم",
      "الوسائط قبله اختيارية"
    ],
    "answer": 2,
    "explanation": "الرمز / يحدد أن ما قبله وسائط موضعية فقط positional-only."
  },
  {
    "id": "py-01-044",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "hard",
    "question": "في تعريف def f(a, *, b): ما معنى النجمة المنفردة؟",
    "options": [
      "b قائمة من الوسائط",
      "a اختياري",
      "الدالة مولّد generator",
      "ما بعدها keyword-only يجب تمريره بالاسم"
    ],
    "answer": 3,
    "explanation": "النجمة المنفردة تجعل الوسائط التالية keyword-only."
  },
  {
    "id": "py-01-045",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "hard",
    "question": "هل يمكن استخدام match اسماً لمتغير في Python الحديثة؟",
    "code": "match = 5\nprint(match)",
    "options": [
      "نعم، لأنها soft keyword تعمل ككلمة مفتاحية في سياقها فقط",
      "لا، SyntaxError دائماً",
      "نعم، لكن دون طباعته",
      "لا، إلا داخل دالة"
    ],
    "answer": 0,
    "explanation": "match وcase وtype كلمات مفتاحية ناعمة soft keywords لا تُحجز خارج سياقها."
  },
  {
    "id": "py-01-046",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print('a' 'b')",
    "options": [
      "a b",
      "ab",
      "SyntaxError",
      "('a', 'b')"
    ],
    "answer": 1,
    "explanation": "السلاسل الحرفية المتجاورة تُدمج تلقائياً وقت الترجمة فيما يعرف بـ implicit concatenation."
  },
  {
    "id": "py-01-047",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = 5\\\n    + 3\nprint(x)",
    "options": [
      "SyntaxError",
      "53",
      "8",
      "5"
    ],
    "answer": 2,
    "explanation": "الشرطة المائلة في نهاية السطر تصل السطر التالي صراحة explicit line joining."
  },
  {
    "id": "py-01-048",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "hard",
    "question": "أي عبارة صحيحة عن الترميز الافتراضي لملفات Python 3؟",
    "options": [
      "ASCII فقط ولا يقبل العربية",
      "يجب كتابة coding في كل ملف",
      "الترميز يتحدد من امتداد الملف",
      "UTF-8 افتراضياً دون حاجة لإعلان ترميز"
    ],
    "answer": 3,
    "explanation": "ملفات Python 3 تُقرأ بترميز UTF-8 افتراضياً."
  },
  {
    "id": "py-01-049",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "def f():\n    'توثيق'\n    return 1\nprint(f.__doc__)",
    "options": [
      "توثيق",
      "None",
      "1",
      "SyntaxError"
    ],
    "answer": 0,
    "explanation": "أول سلسلة حرفية في جسم الدالة تصبح docstring وتُحفظ في __doc__."
  },
  {
    "id": "py-01-050",
    "topic": "Fundamentals, syntax and indentation",
    "difficulty": "hard",
    "question": "ماذا يحدث عند إزاحة سطر غير متوقعة في المستوى الأعلى؟",
    "code": "x = 1\n    y = 2",
    "options": [
      "يُتجاهل السطر الثاني",
      "IndentationError",
      "يُنفذ طبيعياً",
      "NameError"
    ],
    "answer": 1,
    "explanation": "الإزاحة غير المتوقعة دون بنية تفتح كتلة ترفع IndentationError."
  },
  {
    "id": "py-02-001",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = 10\nx = 20\nprint(x)",
    "options": [
      "10",
      "30",
      "20",
      "SyntaxError"
    ],
    "answer": 2,
    "explanation": "إعادة الإسناد تجعل الاسم x يشير إلى القيمة الجديدة 20."
  },
  {
    "id": "py-02-002",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ماذا يعني أن Python ذات dynamic typing؟",
    "options": [
      "لا توجد أنواع في Python",
      "يجب إعلان نوع كل متغير قبل استخدامه",
      "النوع ثابت بعد أول إسناد",
      "نوع المتغير يتحدد من القيمة المسندة ويمكن أن يتغير"
    ],
    "answer": 3,
    "explanation": "الاسم لا يحمل نوعاً ثابتاً؛ النوع صفة للقيمة التي يشير إليها حالياً."
  },
  {
    "id": "py-02-003",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(type(3.5).__name__)",
    "options": [
      "float",
      "int",
      "decimal",
      "number"
    ],
    "answer": 0,
    "explanation": "العدد ذو الفاصلة العشرية نوعه float."
  },
  {
    "id": "py-02-004",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(type('3').__name__)",
    "options": [
      "int",
      "str",
      "char",
      "text"
    ],
    "answer": 1,
    "explanation": "وجود علامتي الاقتباس يجعل القيمة سلسلة نصية str ولو بدت رقمية."
  },
  {
    "id": "py-02-005",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "أي قيمة نوعها list؟",
    "options": [
      "(1, 2, 3)",
      "{1, 2, 3}",
      "[1, 2, 3]",
      "{'a': 1}"
    ],
    "answer": 2,
    "explanation": "الأقواس المربعة تنشئ قائمة list."
  },
  {
    "id": "py-02-006",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "أي قيمة نوعها tuple؟",
    "options": [
      "[1, 2, 3]",
      "{1, 2, 3}",
      "'123'",
      "(1, 2, 3)"
    ],
    "answer": 3,
    "explanation": "الأقواس العادية مع فواصل تنشئ tuple."
  },
  {
    "id": "py-02-007",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "أي قيمة نوعها dict؟",
    "options": [
      "{'name': 'Sara'}",
      "{'name', 'Sara'}",
      "['name', 'Sara']",
      "('name', 'Sara')"
    ],
    "answer": 0,
    "explanation": "أزواج المفتاح والقيمة داخل أقواس معقوفة تنشئ dict."
  },
  {
    "id": "py-02-008",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "أي قيمة نوعها set؟",
    "options": [
      "{1: 2, 3: 4}",
      "{1, 2, 3}",
      "[1, 2, 3]",
      "(1, 2, 3)"
    ],
    "answer": 1,
    "explanation": "عناصر مفردة داخل أقواس معقوفة دون قيم مقابلة تنشئ set."
  },
  {
    "id": "py-02-009",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "a, b = 1, 2\nprint(a, b)",
    "options": [
      "(1, 2) (1, 2)",
      "SyntaxError",
      "1 2",
      "2 1"
    ],
    "answer": 2,
    "explanation": "الإسناد المتعدد unpacking يوزع القيم على الأسماء بالترتيب."
  },
  {
    "id": "py-02-010",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "a, b = 1, 2\na, b = b, a\nprint(a, b)",
    "options": [
      "1 2",
      "2 2",
      "SyntaxError",
      "2 1"
    ],
    "answer": 3,
    "explanation": "تبديل القيم يتم بإسناد tuple دون متغير وسيط."
  },
  {
    "id": "py-02-011",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = y = 5\nprint(x + y)",
    "options": [
      "10",
      "5",
      "25",
      "SyntaxError"
    ],
    "answer": 0,
    "explanation": "الإسناد المتسلسل يجعل الاسمين يشيران إلى القيمة نفسها 5."
  },
  {
    "id": "py-02-012",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما اصطلاح تسمية المتغيرات الشائع وفق PEP 8؟",
    "options": [
      "camelCase دائماً",
      "snake_case مثل total_price",
      "PascalCase للمتغيرات",
      "أحرف كبيرة لكل متغير"
    ],
    "answer": 1,
    "explanation": "اصطلاح PEP 8 للمتغيرات والدوال هو snake_case."
  },
  {
    "id": "py-02-013",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "كيف تُكتب الثوابت اصطلاحاً في Python؟",
    "options": [
      "بكلمة const قبل الاسم",
      "بشرطة سفلية في النهاية حتماً",
      "بأحرف كبيرة مثل MAX_SIZE دون منع فعلي من التغيير",
      "لا يمكن تسميتها"
    ],
    "answer": 2,
    "explanation": "لا توجد ثوابت حقيقية في Python؛ الأحرف الكبيرة اصطلاح يشير إلى عدم التغيير."
  },
  {
    "id": "py-02-014",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "items = [1, 2]\nitems.append(3)\nprint(items)",
    "options": [
      "[1, 2]",
      "3",
      "[3, 1, 2]",
      "[1, 2, 3]"
    ],
    "answer": 3,
    "explanation": "القوائم قابلة للتعديل mutable، ودالة append تضيف عنصراً في النهاية."
  },
  {
    "id": "py-02-015",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "text = 'cat'\ntext.replace('c', 'b')\nprint(text)",
    "options": [
      "cat",
      "bat",
      "None",
      "SyntaxError"
    ],
    "answer": 0,
    "explanation": "السلاسل النصية غير قابلة للتعديل immutable؛ replace تعيد سلسلة جديدة ولا تغير الأصل."
  },
  {
    "id": "py-02-016",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ماذا يحدث عند محاولة تعديل عنصر في tuple؟",
    "code": "pair = (1, 2)\npair[0] = 9",
    "options": [
      "يصبح pair يساوي (9, 2)",
      "TypeError لأن tuple غير قابل للتعديل",
      "يتحول إلى list",
      "يُتجاهل الإسناد"
    ],
    "answer": 1,
    "explanation": "tuple نوع immutable فلا يقبل إسناداً لعناصره."
  },
  {
    "id": "py-02-017",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(len('Madar'))",
    "options": [
      "4",
      "6",
      "5",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "الدالة len تعيد عدد عناصر السلسلة، وهو خمسة أحرف."
  },
  {
    "id": "py-02-018",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(int('42') + 8)",
    "options": [
      "'42' + 8 يسبب خطأ",
      "428",
      "SyntaxError",
      "50"
    ],
    "answer": 3,
    "explanation": "الدالة int تحول السلسلة الرقمية إلى عدد صحيح قبل الجمع."
  },
  {
    "id": "py-02-019",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما نوع القيمة التي تعيدها input() دائماً؟",
    "options": [
      "str",
      "int إذا كتب المستخدم رقماً",
      "float",
      "bytes"
    ],
    "answer": 0,
    "explanation": "input تعيد دائماً سلسلة نصية، والتحويل الرقمي مسؤولية المبرمج."
  },
  {
    "id": "py-02-020",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(isinstance(5, int))",
    "options": [
      "False",
      "True",
      "5",
      "TypeError"
    ],
    "answer": 1,
    "explanation": "الدالة isinstance تتحقق من انتماء القيمة إلى النوع المعطى."
  },
  {
    "id": "py-02-021",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "user = {'name': 'Sara', 'age': 20}\nprint(user['name'])",
    "options": [
      "name",
      "{'name': 'Sara'}",
      "Sara",
      "KeyError"
    ],
    "answer": 2,
    "explanation": "يُصل إلى قيمة dict بواسطة مفتاحها بين قوسين مربعين."
  },
  {
    "id": "py-02-022",
    "topic": "Variables, types and mutability",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(len({1, 2, 2, 3}))",
    "options": [
      "4",
      "2",
      "TypeError",
      "3"
    ],
    "answer": 3,
    "explanation": "المجموعة set تحذف التكرارات، فتبقى ثلاثة عناصر فريدة."
  },
  {
    "id": "py-02-023",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "a = [1, 2]\nb = a\nb.append(3)\nprint(a)",
    "options": [
      "[1, 2, 3]",
      "[1, 2]",
      "3",
      "TypeError"
    ],
    "answer": 0,
    "explanation": "الإسناد b = a يجعل الاسمين يشيران إلى القائمة نفسها، فالتعديل يظهر عبر كليهما."
  },
  {
    "id": "py-02-024",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "a = [1, 2]\nb = a.copy()\nb.append(3)\nprint(a)",
    "options": [
      "[1, 2, 3]",
      "[1, 2]",
      "3",
      "TypeError"
    ],
    "answer": 1,
    "explanation": "copy تنشئ قائمة جديدة مستقلة في مستواها الأعلى عن الأصل."
  },
  {
    "id": "py-02-025",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "a = [[1], [2]]\nb = a.copy()\nb[0].append(9)\nprint(a)",
    "options": [
      "[[1], [2]]",
      "[[9], [2]]",
      "[[1, 9], [2]]",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "النسخ سطحي shallow copy: القوائم الداخلية مشتركة بين النسختين."
  },
  {
    "id": "py-02-026",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "pair = ([1, 2], 3)\npair[0].append(9)\nprint(pair)",
    "options": [
      "TypeError لأن tuple ثابت تماماً",
      "([1, 2], 3)",
      "(9, 3)",
      "([1, 2, 9], 3)"
    ],
    "answer": 3,
    "explanation": "ثبات tuple يعني عدم تغيير مراجعه، لكن الكائن القابل للتعديل داخله يمكن تعديله."
  },
  {
    "id": "py-02-027",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "لماذا لا تصلح list مفتاحاً في dict؟",
    "options": [
      "لأنها غير قابلة للـhash بسبب قابليتها للتعديل",
      "لأن مفاتيح dict يجب أن تكون أعداداً",
      "لأن list لا تحتوي عناصر",
      "لأن dict لا يقبل مفاتيح أصلاً"
    ],
    "answer": 0,
    "explanation": "مفاتيح dict يجب أن تكون hashable، والقوائم ليست كذلك لقابليتها للتعديل."
  },
  {
    "id": "py-02-028",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(0.1 + 0.2 == 0.3)",
    "options": [
      "True",
      "False",
      "0.3",
      "TypeError"
    ],
    "answer": 1,
    "explanation": "أعداد float ثنائية تقريبية، فمجموع 0.1 و0.2 لا يساوي 0.3 تماماً."
  },
  {
    "id": "py-02-029",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(True + True)",
    "options": [
      "TrueTrue",
      "True",
      "2",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "النوع bool فرع من int، وقيمة True العددية 1."
  },
  {
    "id": "py-02-030",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "لماذا يُفضَّل استخدام is مع None بدلاً من ==؟",
    "options": [
      "لأن == لا تعمل مع None",
      "لأن is تقارن النصوص",
      "لأن None قائمة",
      "لأن None قيمة وحيدة singleton والمقارنة بالهوية أدق وأسرع"
    ],
    "answer": 3,
    "explanation": "None كائن وحيد في البرنامج، ففحص الهوية is None هو الاصطلاح الصحيح."
  },
  {
    "id": "py-02-031",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "first, *rest = [1, 2, 3, 4]\nprint(rest)",
    "options": [
      "[2, 3, 4]",
      "(2, 3, 4)",
      "4",
      "SyntaxError"
    ],
    "answer": 0,
    "explanation": "النجمة في unpacking تجمع العناصر المتبقية في قائمة."
  },
  {
    "id": "py-02-032",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = 10\ndef f():\n    x = 5\n    return x\nprint(f(), x)",
    "options": [
      "10 10",
      "5 10",
      "5 5",
      "NameError"
    ],
    "answer": 1,
    "explanation": "الإسناد داخل الدالة ينشئ متغيراً محلياً لا يغير المتغير العام."
  },
  {
    "id": "py-02-033",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = 10\ndef f():\n    global x\n    x = 5\nf()\nprint(x)",
    "options": [
      "10",
      "None",
      "5",
      "SyntaxError"
    ],
    "answer": 2,
    "explanation": "إعلان global يجعل الإسناد داخل الدالة يعدّل المتغير العام."
  },
  {
    "id": "py-02-034",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ماذا يحدث عند حذف اسم بـ del ثم استخدامه؟",
    "code": "x = 1\ndel x\nprint(x)",
    "options": [
      "يطبع None",
      "يطبع 1",
      "يطبع 0",
      "NameError"
    ],
    "answer": 3,
    "explanation": "del يزيل الارتباط بين الاسم والقيمة، فاستخدامه بعدها يرفع NameError."
  },
  {
    "id": "py-02-035",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(int(3.9))",
    "options": [
      "3",
      "4",
      "3.9",
      "ValueError"
    ],
    "answer": 0,
    "explanation": "التحويل int من float يقتطع الجزء العشري دون تقريب."
  },
  {
    "id": "py-02-036",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ماذا يحدث عند تنفيذ int('3.5')؟",
    "options": [
      "يعيد 3",
      "ValueError لأن السلسلة ليست عدداً صحيحاً صالحاً",
      "يعيد 3.5",
      "يعيد None"
    ],
    "answer": 1,
    "explanation": "int لا يقبل سلسلة فيها فاصلة عشرية؛ يجب المرور بـ float أولاً."
  },
  {
    "id": "py-02-037",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "أي نوع قابل للتعديل من التالي؟",
    "options": [
      "bytes",
      "str",
      "bytearray",
      "tuple"
    ],
    "answer": 2,
    "explanation": "bytearray قابل للتعديل، بينما bytes وسلاسل وtuple ثابتة."
  },
  {
    "id": "py-02-038",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "data = {'b': 1, 'a': 2}\nprint(list(data))",
    "options": [
      "['a', 'b']",
      "ترتيب عشوائي",
      "TypeError",
      "['b', 'a']"
    ],
    "answer": 3,
    "explanation": "dict يحفظ ترتيب إدخال المفاتيح منذ Python 3.7."
  },
  {
    "id": "py-02-039",
    "topic": "Variables, types and mutability",
    "difficulty": "medium",
    "question": "ما خطر استخدام قائمة كقيمة افتراضية لوسيط دالة؟",
    "code": "def add(item, box=[]):\n    box.append(item)\n    return box",
    "options": [
      "القائمة تُنشأ مرة واحدة وتُشارك بين الاستدعاءات",
      "القائمة تُحذف بعد كل استدعاء",
      "يحدث SyntaxError",
      "تتحول إلى tuple"
    ],
    "answer": 0,
    "explanation": "القيم الافتراضية تُقيَّم مرة واحدة عند تعريف الدالة، فتتراكم التعديلات بين الاستدعاءات."
  },
  {
    "id": "py-02-040",
    "topic": "Variables, types and mutability",
    "difficulty": "hard",
    "question": "كيف نحصل على نسخة عميقة مستقلة تماماً من بنية متداخلة؟",
    "options": [
      "list.copy فقط",
      "copy.deepcopy من وحدة copy",
      "الإسناد باسم آخر",
      "tuple() حول البنية"
    ],
    "answer": 1,
    "explanation": "deepcopy ينسخ الكائنات المتداخلة أيضاً، بخلاف النسخ السطحي."
  },
  {
    "id": "py-02-041",
    "topic": "Variables, types and mutability",
    "difficulty": "hard",
    "question": "متى يكون tuple قابلاً للـhash؟",
    "options": [
      "دائماً مهما احتوى",
      "عندما يكون فارغاً فقط",
      "عندما تكون كل عناصره قابلة للـhash",
      "أبداً"
    ],
    "answer": 2,
    "explanation": "قابلية tuple للـhash تعتمد على قابلية عناصره؛ فوجود list داخله يمنعها."
  },
  {
    "id": "py-02-042",
    "topic": "Variables, types and mutability",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "def outer():\n    count = 0\n    def inner():\n        nonlocal count\n        count += 1\n        return count\n    return inner\nf = outer()\nprint(f(), f())",
    "options": [
      "1 1",
      "0 1",
      "NameError",
      "1 2"
    ],
    "answer": 3,
    "explanation": "nonlocal يربط الاسم بمتغير الدالة المحيطة، فيحتفظ بحالته بين الاستدعاءات."
  },
  {
    "id": "py-02-043",
    "topic": "Variables, types and mutability",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "squares = [x * x for x in range(3)]\nprint(x)",
    "options": [
      "NameError لأن x محلي داخل comprehension",
      "2",
      "4",
      "0"
    ],
    "answer": 0,
    "explanation": "في Python 3 لمتغير comprehension نطاق خاص لا يتسرب إلى الخارج."
  },
  {
    "id": "py-02-044",
    "topic": "Variables, types and mutability",
    "difficulty": "hard",
    "question": "لماذا لا يصح الاعتماد على a is b للأعداد الصحيحة المتساوية؟",
    "options": [
      "لأن is لا تعمل مع الأعداد",
      "لأن تخزين الأعداد الصغيرة مؤقتاً caching تفصيل تنفيذي غير مضمون لكل القيم",
      "لأن الأعداد لا تتساوى أبداً",
      "لأن == أسرع دائماً"
    ],
    "answer": 1,
    "explanation": "قد تتشارك الأعداد الصغيرة الكائن نفسه كتحسين داخلي، لكن ذلك غير مضمون؛ استخدم == للقيمة."
  },
  {
    "id": "py-02-045",
    "topic": "Variables, types and mutability",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "a = [1, 2]\nb = a\na += [3]\nprint(b)",
    "options": [
      "[1, 2]",
      "3",
      "[1, 2, 3]",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "عامل += مع list يعدّل القائمة في مكانها in-place، فيظهر التغيير عبر كل المراجع."
  },
  {
    "id": "py-02-046",
    "topic": "Variables, types and mutability",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "a = (1, 2)\nb = a\na += (3,)\nprint(b)",
    "options": [
      "(1, 2, 3)",
      "3",
      "TypeError",
      "(1, 2)"
    ],
    "answer": 3,
    "explanation": "مع tuple ينشئ += كائناً جديداً ويعيد ربط الاسم، فلا يتأثر المرجع الآخر."
  },
  {
    "id": "py-02-047",
    "topic": "Variables, types and mutability",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(type(3 + 4j).__name__)",
    "options": [
      "complex",
      "float",
      "tuple",
      "decimal"
    ],
    "answer": 0,
    "explanation": "الأعداد المركبة تُكتب باللاحقة j ونوعها complex."
  },
  {
    "id": "py-02-048",
    "topic": "Variables, types and mutability",
    "difficulty": "hard",
    "question": "أي عبارة صحيحة عن frozenset؟",
    "options": [
      "مجموعة مرتبة دائماً",
      "مجموعة ثابتة قابلة للـhash تصلح مفتاحاً في dict",
      "قائمة مجمدة العناصر بالترتيب",
      "نوع خاص بالأعداد فقط"
    ],
    "answer": 1,
    "explanation": "frozenset نسخة ثابتة من set، ولذلك يمكن استخدامها مفتاحاً أو عنصراً في set أخرى."
  },
  {
    "id": "py-02-049",
    "topic": "Variables, types and mutability",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = 10 ** 100\nprint(type(x).__name__)",
    "options": [
      "float",
      "OverflowError",
      "int",
      "str"
    ],
    "answer": 2,
    "explanation": "أعداد int في Python ذات دقة غير محدودة arbitrary precision فلا تفيض."
  },
  {
    "id": "py-02-050",
    "topic": "Variables, types and mutability",
    "difficulty": "hard",
    "question": "ما الفرق الجوهري بين == و is؟",
    "options": [
      "== تقارن الهوية، و is تقارن القيمة",
      "لا فرق عملي بينهما",
      "is تعمل مع السلاسل فقط",
      "== تقارن القيمة، و is تقارن هوية الكائن نفسه في الذاكرة"
    ],
    "answer": 3,
    "explanation": "== تسأل هل القيمتان متساويتان، بينما is تسأل هل الاسمين يشيران إلى الكائن ذاته."
  },
  {
    "id": "py-03-001",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(7 / 2)",
    "options": [
      "3.5",
      "3",
      "4",
      "3.0"
    ],
    "answer": 0,
    "explanation": "عامل القسمة / يعيد دائماً float في Python 3."
  },
  {
    "id": "py-03-002",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(7 // 2)",
    "options": [
      "3.5",
      "3",
      "4",
      "1"
    ],
    "answer": 1,
    "explanation": "القسمة الأرضية // تعيد الجزء الصحيح الأدنى من الناتج."
  },
  {
    "id": "py-03-003",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(7 % 3)",
    "options": [
      "2",
      "3",
      "1",
      "0"
    ],
    "answer": 2,
    "explanation": "عامل % يعيد باقي القسمة، وباقي قسمة 7 على 3 هو 1."
  },
  {
    "id": "py-03-004",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(2 ** 3)",
    "options": [
      "6",
      "9",
      "5",
      "8"
    ],
    "answer": 3,
    "explanation": "عامل ** هو الأس، و2 أس 3 يساوي 8."
  },
  {
    "id": "py-03-005",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print('Py' + 'thon')",
    "options": [
      "Python",
      "Py thon",
      "TypeError",
      "Py+thon"
    ],
    "answer": 0,
    "explanation": "عامل + يدمج السلاسل النصية concatenation."
  },
  {
    "id": "py-03-006",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print('ab' * 3)",
    "options": [
      "ab3",
      "ababab",
      "TypeError",
      "abab"
    ],
    "answer": 1,
    "explanation": "ضرب سلسلة في عدد صحيح يكررها ذلك العدد من المرات."
  },
  {
    "id": "py-03-007",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print([1, 2] + [3])",
    "options": [
      "TypeError",
      "[4]",
      "[1, 2, 3]",
      "[[1, 2], 3]"
    ],
    "answer": 2,
    "explanation": "عامل + يدمج قائمتين في قائمة جديدة."
  },
  {
    "id": "py-03-008",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(5 != 5)",
    "options": [
      "True",
      "0",
      "None",
      "False"
    ],
    "answer": 3,
    "explanation": "عامل != يختبر عدم التساوي، و5 تساوي 5 فالنتيجة False."
  },
  {
    "id": "py-03-009",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(3 < 5)",
    "options": [
      "True",
      "False",
      "3",
      "TypeError"
    ],
    "answer": 0,
    "explanation": "عوامل المقارنة تعيد قيمة منطقية bool."
  },
  {
    "id": "py-03-010",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(1 < 2 < 3)",
    "options": [
      "False",
      "True",
      "SyntaxError",
      "2"
    ],
    "answer": 1,
    "explanation": "المقارنات المتسلسلة تعني 1<2 و2<3 معاً."
  },
  {
    "id": "py-03-011",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(True and False)",
    "options": [
      "True",
      "None",
      "False",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "عامل and يعيد قيمة كاذبة إذا كان أي طرف كاذباً."
  },
  {
    "id": "py-03-012",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(False or True)",
    "options": [
      "False",
      "None",
      "TypeError",
      "True"
    ],
    "answer": 3,
    "explanation": "عامل or يعيد قيمة صادقة إذا كان أي طرف صادقاً."
  },
  {
    "id": "py-03-013",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(not True)",
    "options": [
      "False",
      "True",
      "None",
      "TypeError"
    ],
    "answer": 0,
    "explanation": "عامل not يعكس القيمة المنطقية."
  },
  {
    "id": "py-03-014",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print('a' in 'cat')",
    "options": [
      "False",
      "True",
      "TypeError",
      "'a'"
    ],
    "answer": 1,
    "explanation": "عامل in يختبر وجود عنصر أو سلسلة فرعية داخل حاوية."
  },
  {
    "id": "py-03-015",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(4 not in [1, 2, 3])",
    "options": [
      "False",
      "4",
      "True",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "not in يختبر غياب العنصر عن الحاوية."
  },
  {
    "id": "py-03-016",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(bool(0))",
    "options": [
      "True",
      "0",
      "TypeError",
      "False"
    ],
    "answer": 3,
    "explanation": "الصفر قيمة كاذبة falsy في Python."
  },
  {
    "id": "py-03-017",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(bool(''))",
    "options": [
      "False",
      "True",
      "None",
      "TypeError"
    ],
    "answer": 0,
    "explanation": "السلسلة الفارغة قيمة كاذبة falsy."
  },
  {
    "id": "py-03-018",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(bool([]))",
    "options": [
      "True",
      "False",
      "None",
      "TypeError"
    ],
    "answer": 1,
    "explanation": "الحاويات الفارغة قيم كاذبة falsy."
  },
  {
    "id": "py-03-019",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(bool('False'))",
    "options": [
      "False",
      "None",
      "True",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "أي سلسلة غير فارغة صادقة truthy مهما كان محتواها النصي."
  },
  {
    "id": "py-03-020",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(2 + 3 * 4)",
    "options": [
      "20",
      "24",
      "9",
      "14"
    ],
    "answer": 3,
    "explanation": "الضرب له أولوية أعلى من الجمع، فيُحسب 3*4 أولاً."
  },
  {
    "id": "py-03-021",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(-7 // 2)",
    "options": [
      "-4",
      "-3",
      "-3.5",
      "3"
    ],
    "answer": 0,
    "explanation": "القسمة الأرضية تتجه نحو سالب اللانهاية، فحاصل -3.5 يُقرَّب إلى -4."
  },
  {
    "id": "py-03-022",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(-7 % 3)",
    "options": [
      "-1",
      "2",
      "1",
      "-2"
    ],
    "answer": 1,
    "explanation": "إشارة ناتج % تتبع المقسوم عليه في Python، فالباقي 2."
  },
  {
    "id": "py-03-023",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(2 ** 3 ** 2)",
    "options": [
      "64",
      "36",
      "512",
      "12"
    ],
    "answer": 2,
    "explanation": "عامل الأس ترابطه يميني right-associative، فيُحسب 3**2 أولاً ثم 2**9."
  },
  {
    "id": "py-03-024",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(0 or 'default')",
    "options": [
      "0",
      "False",
      "True",
      "default"
    ],
    "answer": 3,
    "explanation": "عامل or يعيد قيمة الطرف نفسه لا bool، فيعيد الطرف الثاني عند كذب الأول."
  },
  {
    "id": "py-03-025",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print('a' and 'b')",
    "options": [
      "b",
      "a",
      "True",
      "False"
    ],
    "answer": 0,
    "explanation": "عامل and يعيد الطرف الثاني إذا كان الأول صادقاً."
  },
  {
    "id": "py-03-026",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = 0\nresult = x != 0 and 10 / x > 1\nprint(result)",
    "options": [
      "ZeroDivisionError",
      "False دون حدوث خطأ قسمة",
      "True",
      "None"
    ],
    "answer": 1,
    "explanation": "التقييم قصير الدائرة short-circuit يوقف and عند أول قيمة كاذبة فلا تُحسب القسمة."
  },
  {
    "id": "py-03-027",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(1 == 1.0)",
    "options": [
      "False",
      "TypeError",
      "True",
      "1"
    ],
    "answer": 2,
    "explanation": "المقارنة العددية تقارن القيمة عبر الأنواع الرقمية، فـ1 يساوي 1.0."
  },
  {
    "id": "py-03-028",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print('apple' < 'banana')",
    "options": [
      "False",
      "TypeError",
      "None",
      "True"
    ],
    "answer": 3,
    "explanation": "السلاسل تُقارن معجمياً lexicographically حرفاً بحرف."
  },
  {
    "id": "py-03-029",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print([1, 2] < [1, 3])",
    "options": [
      "True",
      "False",
      "TypeError",
      "None"
    ],
    "answer": 0,
    "explanation": "القوائم تُقارن عنصراً بعنصر حتى أول اختلاف."
  },
  {
    "id": "py-03-030",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(5 & 3)",
    "options": [
      "7",
      "1",
      "6",
      "8"
    ],
    "answer": 1,
    "explanation": "عامل & هو AND على مستوى البتات: 101 و011 يعطيان 001."
  },
  {
    "id": "py-03-031",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(5 | 3)",
    "options": [
      "1",
      "6",
      "7",
      "8"
    ],
    "answer": 2,
    "explanation": "عامل | هو OR على مستوى البتات: 101 أو 011 يعطيان 111 أي 7."
  },
  {
    "id": "py-03-032",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(1 << 4)",
    "options": [
      "4",
      "8",
      "20",
      "16"
    ],
    "answer": 3,
    "explanation": "الإزاحة اليسرى << بمقدار 4 تضرب العدد في 16."
  },
  {
    "id": "py-03-033",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(-2 ** 2)",
    "options": [
      "-4",
      "4",
      "-2",
      "SyntaxError"
    ],
    "answer": 0,
    "explanation": "الأس له أولوية أعلى من السالب الأحادي على يساره، فيُحسب 2**2 ثم يُنفى."
  },
  {
    "id": "py-03-034",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print((-2) ** 2)",
    "options": [
      "-4",
      "4",
      "2",
      "SyntaxError"
    ],
    "answer": 1,
    "explanation": "الأقواس تجعل الأساس -2، ومربع العدد السالب موجب."
  },
  {
    "id": "py-03-035",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = float('nan')\nprint(x == x)",
    "options": [
      "True",
      "TypeError",
      "False",
      "None"
    ],
    "answer": 2,
    "explanation": "قيمة NaN لا تساوي أي قيمة حتى نفسها وفق معيار IEEE 754."
  },
  {
    "id": "py-03-036",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(not 1 == 2)",
    "options": [
      "False",
      "SyntaxError",
      "None",
      "True"
    ],
    "answer": 3,
    "explanation": "المقارنة == أعلى أولوية من not، فيُحسب 1==2 أولاً ثم يُعكس."
  },
  {
    "id": "py-03-037",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(True or False and False)",
    "options": [
      "True",
      "False",
      "None",
      "SyntaxError"
    ],
    "answer": 0,
    "explanation": "عامل and أعلى أولوية من or، فيُحسب False and False أولاً ثم True or False."
  },
  {
    "id": "py-03-038",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "hard",
    "question": "ماذا يعيد divmod(17, 5)؟",
    "options": [
      "(2, 3)",
      "(3, 2)",
      "3.4",
      "(3.0, 2.0)"
    ],
    "answer": 1,
    "explanation": "دالة divmod تعيد زوجاً من حاصل القسمة الأرضية والباقي."
  },
  {
    "id": "py-03-039",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "print(pow(2, 3, 5))",
    "options": [
      "8",
      "1",
      "3",
      "0"
    ],
    "answer": 2,
    "explanation": "pow بثلاثة وسائط تحسب الأس ثم الباقي: 8 % 5 يساوي 3."
  },
  {
    "id": "py-03-040",
    "topic": "Operators, comparisons and truthiness",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "data = {'a': 1}\nprint('a' in data, 1 in data)",
    "options": [
      "True True",
      "False True",
      "TypeError",
      "True False"
    ],
    "answer": 3,
    "explanation": "عامل in مع dict يختبر المفاتيح لا القيم."
  },
  {
    "id": "py-04-001",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = 5\nif x > 3:\n    print('big')\nelse:\n    print('small')",
    "options": [
      "big",
      "small",
      "big small",
      "لا شيء"
    ],
    "answer": 0,
    "explanation": "الشرط x > 3 صادق، فيُنفذ فرع if فقط."
  },
  {
    "id": "py-04-002",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = 2\nif x > 3:\n    print('big')\nelse:\n    print('small')",
    "options": [
      "big",
      "small",
      "big small",
      "لا شيء"
    ],
    "answer": 1,
    "explanation": "الشرط كاذب، فيُنفذ فرع else."
  },
  {
    "id": "py-04-003",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما دور elif في سلسلة الشروط؟",
    "options": [
      "تكرار الكتلة دائماً",
      "إنهاء البرنامج",
      "اختبار شرط إضافي عند كذب الشروط السابقة",
      "تعريف دالة"
    ],
    "answer": 2,
    "explanation": "elif تختبر شرطاً بديلاً ولا تُنفذ إلا إذا كذبت كل الشروط قبلها."
  },
  {
    "id": "py-04-004",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for i in range(3):\n    print(i, end=' ')",
    "options": [
      "1 2 3 ",
      "0 1 2 3 ",
      "3 2 1 ",
      "0 1 2 "
    ],
    "answer": 3,
    "explanation": "range(3) تولد 0 و1 و2 دون شمول الحد النهائي."
  },
  {
    "id": "py-04-005",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for ch in 'ab':\n    print(ch, end='-')",
    "options": [
      "a-b-",
      "ab-",
      "b-a-",
      "TypeError"
    ],
    "answer": 0,
    "explanation": "حلقة for تمر على حروف السلسلة واحداً واحداً."
  },
  {
    "id": "py-04-006",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "total = 0\nfor n in [1, 2, 3]:\n    total += n\nprint(total)",
    "options": [
      "3",
      "6",
      "123",
      "0"
    ],
    "answer": 1,
    "explanation": "تجمع الحلقة عناصر القائمة: 1+2+3 يساوي 6."
  },
  {
    "id": "py-04-007",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "i = 0\nwhile i < 3:\n    i += 1\nprint(i)",
    "options": [
      "2",
      "4",
      "3",
      "حلقة لا نهائية"
    ],
    "answer": 2,
    "explanation": "تتوقف while عندما يصل i إلى 3 فيصبح الشرط كاذباً."
  },
  {
    "id": "py-04-008",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ماذا يحدث إذا كان شرط while كاذباً من البداية؟",
    "code": "while False:\n    print('x')\nprint('done')",
    "options": [
      "تُطبع x مرة واحدة",
      "حلقة لا نهائية",
      "SyntaxError",
      "تُطبع done فقط"
    ],
    "answer": 3,
    "explanation": "جسم while لا يُنفذ إطلاقاً إذا كان الشرط كاذباً ابتداءً."
  },
  {
    "id": "py-04-009",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما وظيفة break داخل حلقة؟",
    "options": [
      "الخروج من الحلقة فوراً",
      "تخطي التكرار الحالي فقط",
      "إعادة الحلقة من البداية",
      "إنهاء البرنامج كله"
    ],
    "answer": 0,
    "explanation": "break تنهي الحلقة المحيطة مباشرة وتنتقل لما بعدها."
  },
  {
    "id": "py-04-010",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما وظيفة continue داخل حلقة؟",
    "options": [
      "الخروج من الحلقة نهائياً",
      "تخطي بقية التكرار الحالي والانتقال للتالي",
      "تكرار العبارة السابقة",
      "إيقاف البرنامج"
    ],
    "answer": 1,
    "explanation": "continue تتجاوز بقية جسم التكرار الحالي وتبدأ التكرار التالي."
  },
  {
    "id": "py-04-011",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for i in range(5):\n    if i == 2:\n        break\n    print(i, end=' ')",
    "options": [
      "0 1 2 ",
      "2 3 4 ",
      "0 1 ",
      "0 1 3 4 "
    ],
    "answer": 2,
    "explanation": "عند i=2 تنفذ break قبل الطباعة فتتوقف الحلقة."
  },
  {
    "id": "py-04-012",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for i in range(4):\n    if i == 2:\n        continue\n    print(i, end=' ')",
    "options": [
      "0 1 ",
      "0 1 2 3 ",
      "2 ",
      "0 1 3 "
    ],
    "answer": 3,
    "explanation": "continue تتخطى طباعة 2 فقط وتكمل بقية التكرارات."
  },
  {
    "id": "py-04-013",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for i in range(1, 10, 3):\n    print(i, end=' ')",
    "options": [
      "1 4 7 ",
      "1 3 6 9 ",
      "0 3 6 9 ",
      "1 4 7 10 "
    ],
    "answer": 0,
    "explanation": "range ببداية ونهاية وخطوة تولد 1 ثم 4 ثم 7 دون بلوغ 10."
  },
  {
    "id": "py-04-014",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for i in range(0):\n    print(i)\nprint('end')",
    "options": [
      "0 ثم end",
      "end فقط",
      "حلقة لا نهائية",
      "ValueError"
    ],
    "answer": 1,
    "explanation": "range(0) فارغة فلا يُنفذ جسم الحلقة، ثم تُطبع end."
  },
  {
    "id": "py-04-015",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما سبب شائع لحلقة while لا نهائية؟",
    "options": [
      "استخدام print داخل الحلقة",
      "وجود else بعد الحلقة",
      "عدم تغيير المتغير الذي يعتمد عليه الشرط داخل الجسم",
      "استخدام break"
    ],
    "answer": 2,
    "explanation": "إذا لم يتغير ما يجعل الشرط كاذباً فلن تتوقف الحلقة."
  },
  {
    "id": "py-04-016",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = 7\nif x > 0 and x < 10:\n    print('inside')\nelse:\n    print('outside')",
    "options": [
      "outside",
      "SyntaxError",
      "لا شيء",
      "inside"
    ],
    "answer": 3,
    "explanation": "الشرطان صادقان معاً، فيُنفذ فرع if."
  },
  {
    "id": "py-04-017",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "status = 200\nmatch status:\n    case 200:\n        print('ok')\n    case 404:\n        print('missing')\n    case _:\n        print('other')",
    "options": [
      "ok",
      "missing",
      "other",
      "SyntaxError"
    ],
    "answer": 0,
    "explanation": "عبارة match تقارن القيمة بأنماط case بالترتيب وتنفذ أول مطابق."
  },
  {
    "id": "py-04-018",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما دور النمط _ في match؟",
    "options": [
      "مطابقة القيمة صفر فقط",
      "نمط شامل wildcard يطابق أي قيمة دون ربطها باسم",
      "حذف القيمة",
      "خطأ نحوي"
    ],
    "answer": 1,
    "explanation": "الشرطة السفلية نمط شامل يلتقط كل ما لم تطابقه الأنماط السابقة."
  },
  {
    "id": "py-04-019",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "day = 'Sat'\nmatch day:\n    case 'Sat' | 'Sun':\n        print('weekend')\n    case _:\n        print('workday')",
    "options": [
      "workday",
      "SyntaxError",
      "weekend",
      "لا شيء"
    ],
    "answer": 2,
    "explanation": "الرمز | في الأنماط يعني بدائل: يطابق أيّاً منها."
  },
  {
    "id": "py-04-020",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for key in {'a': 1, 'b': 2}:\n    print(key, end=' ')",
    "options": [
      "1 2 ",
      "a 1 b 2 ",
      "b a ",
      "a b "
    ],
    "answer": 3,
    "explanation": "المرور على dict مباشرة يعطي مفاتيحه بترتيب إدخالها."
  },
  {
    "id": "py-04-021",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for index, value in enumerate(['x', 'y']):\n    print(index, value)",
    "options": [
      "0 x ثم 1 y في سطرين",
      "x 0 ثم y 1",
      "1 x ثم 2 y",
      "TypeError"
    ],
    "answer": 0,
    "explanation": "enumerate تعطي أزواجاً من الفهرس والقيمة بدءاً من صفر."
  },
  {
    "id": "py-04-022",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for a, b in zip([1, 2], ['x', 'y']):\n    print(a, b)",
    "options": [
      "1 2 ثم x y",
      "1 x ثم 2 y في سطرين",
      "TypeError",
      "(1, 'x') فقط"
    ],
    "answer": 1,
    "explanation": "zip تجمع عناصر التسلسلات المتقابلة في أزواج."
  },
  {
    "id": "py-04-023",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "x = 10\nif x > 5:\n    if x > 20:\n        print('huge')\n    else:\n        print('medium')",
    "options": [
      "huge",
      "لا شيء",
      "medium",
      "SyntaxError"
    ],
    "answer": 2,
    "explanation": "الشرط الخارجي صادق والداخلي كاذب، فيُنفذ else الداخلية."
  },
  {
    "id": "py-04-024",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "أي بنية أنسب عندما نعرف عدد التكرارات مسبقاً؟",
    "options": [
      "while True دون break",
      "if متداخلة فقط",
      "match",
      "for مع range"
    ],
    "answer": 3,
    "explanation": "حلقة for مع range مصممة للتكرار بعدد معروف."
  },
  {
    "id": "py-04-025",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for i in range(3):\n    pass\nelse:\n    print('finished')",
    "options": [
      "finished",
      "لا شيء",
      "SyntaxError",
      "pass"
    ],
    "answer": 0,
    "explanation": "فرع else بعد for يُنفذ إذا انتهت الحلقة طبيعياً دون break."
  },
  {
    "id": "py-04-026",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for i in range(3):\n    break\nelse:\n    print('finished')\nprint('after')",
    "options": [
      "finished ثم after",
      "after فقط",
      "finished فقط",
      "لا شيء"
    ],
    "answer": 1,
    "explanation": "وجود break يمنع تنفيذ else الخاصة بالحلقة."
  },
  {
    "id": "py-04-027",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "i = 0\nwhile i < 2:\n    i += 1\nelse:\n    print('done', i)",
    "options": [
      "done 1",
      "لا شيء",
      "done 2",
      "SyntaxError"
    ],
    "answer": 2,
    "explanation": "else بعد while تُنفذ عند انتهاء الحلقة بكذب الشرط لا بـbreak."
  },
  {
    "id": "py-04-028",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for i in range(2):\n    for j in range(3):\n        if j == 1:\n            break\n        print(i, j)",
    "options": [
      "0 0 فقط",
      "0 0 ثم 0 2 ثم 1 0 ثم 1 2",
      "SyntaxError",
      "0 0 ثم 1 0 في سطرين"
    ],
    "answer": 3,
    "explanation": "break تنهي الحلقة الداخلية فقط، وتستمر الخارجية."
  },
  {
    "id": "py-04-029",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for i, v in enumerate(['a', 'b'], start=1):\n    print(i, v)",
    "options": [
      "1 a ثم 2 b في سطرين",
      "0 a ثم 1 b",
      "a 1 ثم b 2",
      "TypeError"
    ],
    "answer": 0,
    "explanation": "وسيط start في enumerate يحدد قيمة بدء العد."
  },
  {
    "id": "py-04-030",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "pairs = list(zip([1, 2, 3], ['a', 'b']))\nprint(pairs)",
    "options": [
      "[(1, 'a'), (2, 'b'), (3, None)]",
      "[(1, 'a'), (2, 'b')]",
      "TypeError",
      "[(1, 2, 3), ('a', 'b')]"
    ],
    "answer": 1,
    "explanation": "zip تتوقف عند أقصر تسلسل، فتُهمل العناصر الزائدة."
  },
  {
    "id": "py-04-031",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for i in range(5, 0, -2):\n    print(i, end=' ')",
    "options": [
      "5 4 3 2 1 ",
      "1 3 5 ",
      "5 3 1 ",
      "لا شيء"
    ],
    "answer": 2,
    "explanation": "الخطوة السالبة تجعل range تنازلية من 5 حتى ما قبل صفر."
  },
  {
    "id": "py-04-032",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "value = 42\nmatch value:\n    case 0:\n        print('zero')\n    case n:\n        print('captured', n)",
    "options": [
      "zero",
      "SyntaxError",
      "لا شيء",
      "captured 42"
    ],
    "answer": 3,
    "explanation": "الاسم المجرد في case نمط التقاط capture يربط القيمة بذلك الاسم ويطابق دائماً."
  },
  {
    "id": "py-04-033",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "point = (3, 4)\nmatch point:\n    case (0, 0):\n        print('origin')\n    case (x, y):\n        print(x + y)",
    "options": [
      "7",
      "origin",
      "SyntaxError",
      "لا شيء"
    ],
    "answer": 0,
    "explanation": "نمط التسلسل يفكك العناصر ويربطها بالأسماء x وy."
  },
  {
    "id": "py-04-034",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "user = {'name': 'Sara', 'age': 20}\nmatch user:\n    case {'name': name}:\n        print(name)\n    case _:\n        print('unknown')",
    "options": [
      "unknown",
      "Sara",
      "SyntaxError",
      "{'name': 'Sara'}"
    ],
    "answer": 1,
    "explanation": "نمط mapping يطابق وجود المفتاح ويربط قيمته، ولا يهتم بالمفاتيح الإضافية."
  },
  {
    "id": "py-04-035",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "score = 85\nmatch score:\n    case s if s >= 90:\n        print('A')\n    case s if s >= 60:\n        print('pass')\n    case _:\n        print('fail')",
    "options": [
      "A",
      "fail",
      "pass",
      "SyntaxError"
    ],
    "answer": 2,
    "explanation": "الحارس guard بعد if شرط إضافي يجب تحققه لاعتماد النمط."
  },
  {
    "id": "py-04-036",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "لماذا يُنصح بعدم تعديل قائمة أثناء المرور عليها بـfor؟",
    "options": [
      "لأنه يسبب SyntaxError دائماً",
      "لأن القائمة تصبح tuple",
      "لأنه يوقف البرنامج فوراً",
      "لأن الإضافة أو الحذف قد يسبب تخطي عناصر أو تكراراً غير متوقع"
    ],
    "answer": 3,
    "explanation": "تغيير حجم القائمة أثناء التكرار يربك المؤشر الداخلي؛ الأفضل المرور على نسخة."
  },
  {
    "id": "py-04-037",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "for i in range(3):\n    pass\nprint(i)",
    "options": [
      "2",
      "3",
      "NameError",
      "0"
    ],
    "answer": 0,
    "explanation": "متغير الحلقة يبقى معرفاً بعد انتهائها محتفظاً بآخر قيمة."
  },
  {
    "id": "py-04-038",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "data = [1, 2, 3, 4]\nmatch data:\n    case [first, *rest]:\n        print(first, rest)",
    "options": [
      "1 (2, 3, 4)",
      "1 [2, 3, 4]",
      "[1, 2, 3, 4] []",
      "SyntaxError"
    ],
    "answer": 1,
    "explanation": "النجمة في نمط التسلسل تلتقط العناصر المتبقية في قائمة."
  },
  {
    "id": "py-04-039",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "config = {'host': 'x', 'port': 80, 'debug': True}\nmatch config:\n    case {'host': host, **rest}:\n        print(host, sorted(rest))",
    "options": [
      "x []",
      "SyntaxError",
      "x ['debug', 'port']",
      "x {'port': 80, 'debug': True} بترتيب مضمون"
    ],
    "answer": 2,
    "explanation": "النمط **rest يلتقط بقية مفاتيح mapping في dict جديد."
  },
  {
    "id": "py-04-040",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "ما الفرق بين case RED وcase Color.RED في match؟",
    "options": [
      "كلاهما يقارن بثابت",
      "كلاهما يلتقط متغيراً",
      "الثاني خطأ نحوي",
      "الأول يلتقط القيمة في متغير جديد، والثاني يقارن بقيمة السمة Color.RED"
    ],
    "answer": 3,
    "explanation": "الاسم المجرد نمط التقاط، بينما الاسم المنقّط dotted name نمط قيمة يقارن فعلياً."
  },
  {
    "id": "py-04-041",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "ماذا يحدث إذا فشل guard بعد مطابقة النمط في match؟",
    "options": [
      "ينتقل التنفيذ لاختبار case التالية",
      "يُنفذ جسم case رغم فشل الحارس",
      "يحدث SyntaxError",
      "تتوقف match دون أي تنفيذ حتماً"
    ],
    "answer": 0,
    "explanation": "فشل الحارس يعني عدم اعتماد هذه case، فيُجرَّب النمط التالي."
  },
  {
    "id": "py-04-042",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "value = True\nmatch value:\n    case 1:\n        print('one')\n    case True:\n        print('true')",
    "options": [
      "true",
      "one",
      "SyntaxError",
      "لا شيء"
    ],
    "answer": 1,
    "explanation": "الأنماط الحرفية العددية تقارن بالمساواة، وTrue تساوي 1 فتطابق case 1 أولاً."
  },
  {
    "id": "py-04-043",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "value = 1\nmatch value:\n    case True:\n        print('true')\n    case _:\n        print('other')",
    "options": [
      "true",
      "SyntaxError",
      "other",
      "لا شيء"
    ],
    "answer": 2,
    "explanation": "أنماط True وFalse وNone تقارن بالهوية identity، والعدد 1 ليس True ذاته."
  },
  {
    "id": "py-04-044",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "count = 0\nfor i in range(3):\n    for j in range(3):\n        if i == j:\n            continue\n        count += 1\nprint(count)",
    "options": [
      "9",
      "3",
      "0",
      "6"
    ],
    "answer": 3,
    "explanation": "من تسع تركيبات تُستبعد ثلاث حيث i تساوي j، فيبقى ست."
  },
  {
    "id": "py-04-045",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "result = [n for n in range(10) if n % 3 == 0]\nprint(result)",
    "options": [
      "[0, 3, 6, 9]",
      "[3, 6, 9]",
      "[0, 3, 6]",
      "[1, 4, 7]"
    ],
    "answer": 0,
    "explanation": "شرط if داخل comprehension يرشح العناصر القابلة للقسمة على 3 شاملاً الصفر."
  },
  {
    "id": "py-05-001",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "ما الكلمة المفتاحية المستخدمة لتعريف دالة (function) في Python؟",
    "options": [
      "def",
      "function",
      "func",
      "define"
    ],
    "answer": 0,
    "explanation": "تُعرَّف الدوال في Python بالكلمة def يليها الاسم والمعاملات."
  },
  {
    "id": "py-05-002",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين return وprint داخل الدالة؟",
    "options": [
      "return تُستخدم خارج الدوال فقط",
      "return تُعيد قيمة للمستدعي، وprint تعرض نصاً فقط",
      "print تُعيد قيمة، وreturn تعرض فقط",
      "كلاهما يعيد القيمة نفسها دائماً"
    ],
    "answer": 1,
    "explanation": "return تنهي الدالة وتسلّم قيمة للمستدعي، بينما print للعرض ولا تُعيد قيمة مفيدة."
  },
  {
    "id": "py-05-003",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "كيف تُستدعى دالة اسمها greet دون معاملات؟",
    "options": [
      "call greet",
      "greet[]",
      "greet()",
      "greet"
    ],
    "answer": 2,
    "explanation": "الأقواس () تنفّذ الاستدعاء؛ الاسم وحده يشير إلى كائن الدالة."
  },
  {
    "id": "py-05-004",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "في تعريف def add(a, b) ما اسم a وb؟",
    "options": [
      "وسائط فعلية (arguments) عند التعريف",
      "قيم إرجاع",
      "متغيرات عامة حتماً",
      "معاملات (parameters)"
    ],
    "answer": 3,
    "explanation": "المعامل parameter هو الاسم في التعريف، والوسيط argument هو القيمة الممررة عند الاستدعاء."
  },
  {
    "id": "py-05-005",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "ما ناتج استدعاء الدالة دون وسيط؟",
    "code": "def greet(name='Sara'):\n    return 'Hi ' + name\nprint(greet())",
    "options": [
      "Hi Sara",
      "Hi",
      "خطأ TypeError",
      "None"
    ],
    "answer": 0,
    "explanation": "القيمة الافتراضية name='Sara' تُستخدم عند غياب الوسيط."
  },
  {
    "id": "py-05-006",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "أي استدعاء يستخدم وسيطاً بالاسم (keyword argument)؟",
    "options": [
      "power(3)(2)",
      "power(exp=2, base=3)",
      "power(3, 2)",
      "power(*[3, 2])"
    ],
    "answer": 1,
    "explanation": "الوسيط بالاسم يُكتب بصيغة name=value ويمكن تغيير ترتيبه."
  },
  {
    "id": "py-05-007",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "في power(3, 2) كيف تُربط القيمتان بالمعاملين base وexp؟",
    "options": [
      "base=2 وexp=3 دائماً",
      "لا تُربط إلا بالاسم",
      "حسب الموضع: base=3 وexp=2",
      "حسب الترتيب الأبجدي"
    ],
    "answer": 2,
    "explanation": "الوسائط الموضعية positional تُربط بترتيب ظهورها."
  },
  {
    "id": "py-05-008",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "ما قيمة استدعاء دالة لا تحتوي على return؟",
    "code": "def f():\n    x = 5\nprint(f())",
    "options": [
      "0",
      "سلسلة فارغة",
      "خطأ SyntaxError",
      "None"
    ],
    "answer": 3,
    "explanation": "الدالة التي تنتهي دون return تُعيد None ضمنياً."
  },
  {
    "id": "py-05-009",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "ما نوع القيمة المُعادة هنا؟",
    "code": "def stats():\n    return 3, 9\nprint(type(stats()).__name__)",
    "options": [
      "tuple يحتوي قيمتين",
      "list تحتوي قيمتين",
      "قيمتان منفصلتان بلا حاوية",
      "dict"
    ],
    "answer": 0,
    "explanation": "إرجاع قيم مفصولة بفواصل يبني tuple واحداً."
  },
  {
    "id": "py-05-010",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "أين يُكتب docstring الخاص بالدالة؟",
    "options": [
      "في تعليق بآخر الملف",
      "أول عبارة داخل جسم الدالة",
      "قبل كلمة def",
      "بعد آخر return حتماً"
    ],
    "answer": 1,
    "explanation": "docstring هو أول سلسلة نصية داخل جسم الدالة ويُحفظ في __doc__."
  },
  {
    "id": "py-05-011",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "أين يمكن الوصول إلى متغير محلي عُرّف داخل دالة؟",
    "options": [
      "داخل كل الدوال الأخرى",
      "بعد استدعاء الدالة من الخارج مباشرة",
      "داخل الدالة فقط أثناء تنفيذها",
      "في أي مكان بالملف"
    ],
    "answer": 2,
    "explanation": "المتغير المحلي local نطاقه الدالة التي عُرّف فيها."
  },
  {
    "id": "py-05-012",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "هل تستطيع الدالة قراءة متغير عام (global) دون إعلانه داخلها؟",
    "options": [
      "لا، يلزم global للقراءة أيضاً",
      "نعم فقط إذا كان رقمياً",
      "لا، يحدث NameError دائماً",
      "نعم، القراءة مسموحة"
    ],
    "answer": 3,
    "explanation": "قراءة global مسموحة؛ كلمة global تلزم عند إعادة الإسناد إليه داخل الدالة."
  },
  {
    "id": "py-05-013",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "ما نوع args داخل الدالة؟",
    "code": "def f(*args):\n    return type(args).__name__",
    "options": [
      "tuple",
      "list",
      "dict",
      "set"
    ],
    "answer": 0,
    "explanation": "المعامل *args يجمع الوسائط الموضعية الزائدة في tuple."
  },
  {
    "id": "py-05-014",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "ما نوع kwargs داخل الدالة؟",
    "code": "def f(**kwargs):\n    return type(kwargs).__name__",
    "options": [
      "set",
      "dict",
      "tuple",
      "list"
    ],
    "answer": 1,
    "explanation": "المعامل **kwargs يجمع الوسائط بالاسم في dict."
  },
  {
    "id": "py-05-015",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "أي تعبير يعرّف lambda صحيحة تضاعف العدد؟",
    "options": [
      "def lambda x: x * 2",
      "lambda(x) { return x * 2 }",
      "lambda x: x * 2",
      "lambda x => x * 2"
    ],
    "answer": 2,
    "explanation": "صيغة lambda هي lambda parameters: expression."
  },
  {
    "id": "py-05-016",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "ماذا يحدث عند إسناد دالة إلى متغير آخر ثم استدعائه؟",
    "options": [
      "خطأ، الدوال لا تُسند",
      "يُستدعى الاسم الأصلي فقط",
      "يتحول المتغير إلى نص",
      "يعمل، لأن الدالة كائن يمكن إسناده"
    ],
    "answer": 3,
    "explanation": "الدوال كائنات first-class يمكن إسنادها وتمريرها وإرجاعها."
  },
  {
    "id": "py-05-017",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "ما فائدة pass داخل جسم دالة فارغة مؤقتاً؟",
    "options": [
      "عبارة لا تفعل شيئاً وتجعل الجسم صالحاً نحوياً",
      "تُنهي البرنامج",
      "تُعيد None صراحة فقط",
      "تتخطى تعريف الدالة"
    ],
    "answer": 0,
    "explanation": "pass placeholder يملأ جسماً مطلوباً نحوياً دون أي فعل."
  },
  {
    "id": "py-05-018",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "easy",
    "question": "هل تفرض type hints مثل def f(x: int) نوع الوسيط وقت التشغيل؟",
    "options": [
      "فقط داخل lambda",
      "لا، هي توثيق لا يفرضه المفسّر",
      "نعم، ترفع TypeError تلقائياً",
      "نعم، تحوّل القيمة إلى int"
    ],
    "answer": 1,
    "explanation": "التلميحات النوعية annotations لا تُنفَّذ كفحص تلقائي وقت التشغيل."
  },
  {
    "id": "py-05-019",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما ناتج الاستدعاءين المتتاليين بسبب mutable default argument؟",
    "code": "def add(x=[]):\n    x.append(1)\n    return x\nprint(add())\nprint(add())",
    "options": [
      "[] ثم [1]",
      "خطأ في الاستدعاء الثاني",
      "[1] ثم [1, 1]",
      "[1] ثم [1]"
    ],
    "answer": 2,
    "explanation": "القائمة الافتراضية تُنشأ مرة واحدة وتُشارك بين الاستدعاءات فتتراكم الإضافات."
  },
  {
    "id": "py-05-020",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما النمط الصحيح لتجنّب مشاركة قائمة افتراضية بين الاستدعاءات؟",
    "options": [
      "استخدام [] لكن مع نسخها عند الإرجاع فقط",
      "تعريف القائمة خارج الدالة",
      "استخدام global list",
      "استخدام None ثم إنشاء قائمة جديدة داخل الدالة"
    ],
    "answer": 3,
    "explanation": "None قيمة ثابتة آمنة، وعندها تُنشأ قائمة جديدة لكل استدعاء يحتاجها."
  },
  {
    "id": "py-05-021",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ماذا يعني وجود * وحده قبل المعامل b؟",
    "code": "def f(a, *, b):\n    return a + b",
    "options": [
      "b معامل keyword-only يجب تمريره بالاسم",
      "b يجمع tuple",
      "b اختياري دائماً",
      "b positional-only"
    ],
    "answer": 0,
    "explanation": "العلامة * تجعل ما بعدها keyword-only."
  },
  {
    "id": "py-05-022",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ماذا يعني وجود / بعد المعامل a؟",
    "code": "def f(a, /, b):\n    return a + b",
    "options": [
      "a يجمع بقية الوسائط",
      "a معامل positional-only لا يُمرَّر بالاسم",
      "a يقبل القسمة فقط",
      "a معامل اختياري"
    ],
    "answer": 1,
    "explanation": "العلامة / تجعل ما قبلها positional-only."
  },
  {
    "id": "py-05-023",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما ناتج فكّ الحزم (unpacking) عند الاستدعاء؟",
    "code": "def total(a, b, c):\n    return a + b + c\nprint(total(*[1, 2, 3]))",
    "options": [
      "[1, 2, 3]",
      "123",
      "6",
      "خطأ TypeError"
    ],
    "answer": 2,
    "explanation": "العلامة * تفك عناصر القائمة وسائط موضعية منفصلة."
  },
  {
    "id": "py-05-024",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما ناتج فكّ قاموس عند الاستدعاء؟",
    "code": "def total(a, b):\n    return a + b\nprint(total(**{'a': 2, 'b': 3}))",
    "options": [
      "خطأ لأن dict لا يُفك",
      "'ab'",
      "None",
      "5"
    ],
    "answer": 3,
    "explanation": "العلامة ** تفك مفاتيح القاموس وسائط بالاسم مطابقة للمعاملات."
  },
  {
    "id": "py-05-025",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "لماذا تستطيع inner الوصول إلى x بعد انتهاء outer؟",
    "code": "def outer():\n    x = 10\n    def inner():\n        return x\n    return inner\nprint(outer()())",
    "options": [
      "لأنها closure تحتفظ ببيئة تعريفها",
      "لأن x أصبح global",
      "لأن Python ينسخ x إلى كل دالة",
      "لأن inner تُستدعى داخل outer حتماً"
    ],
    "answer": 0,
    "explanation": "الدالة الداخلية closure تلتقط المتغيرات الحرة من النطاق المحيط وتبقيها حيّة."
  },
  {
    "id": "py-05-026",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما دور nonlocal داخل دالة متداخلة؟",
    "options": [
      "جعل المتغير ثابتاً",
      "إعادة إسناد متغير من أقرب نطاق دالة محيط",
      "إنشاء متغير global",
      "منع قراءة المتغير المحيط"
    ],
    "answer": 1,
    "explanation": "nonlocal يربط الاسم بمتغير في النطاق المحيط غير العام للسماح بتعديله."
  },
  {
    "id": "py-05-027",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما الخطأ المتوقع هنا؟",
    "code": "count = 0\ndef inc():\n    count = count + 1\ninc()",
    "options": [
      "لا خطأ ويطبع 1",
      "SyntaxError",
      "UnboundLocalError",
      "NameError للمتغير الخارجي فقط"
    ],
    "answer": 2,
    "explanation": "الإسناد داخل الدالة يجعل count محلياً في كل الجسم، فقراءته قبل إسناده ترفع UnboundLocalError."
  },
  {
    "id": "py-05-028",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما ترتيب البحث عن الاسم وفق قاعدة LEGB؟",
    "options": [
      "Global ثم Local ثم Built-in ثم Enclosing",
      "Built-in ثم Global ثم Local ثم Enclosing",
      "Enclosing ثم Built-in ثم Global ثم Local",
      "Local ثم Enclosing ثم Global ثم Built-in"
    ],
    "answer": 3,
    "explanation": "LEGB هي ترتيب نطاقات البحث عن الأسماء في Python."
  },
  {
    "id": "py-05-029",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما العنصر الذي يمنع recursion من الاستمرار بلا نهاية؟",
    "options": [
      "base case يعيد قيمة دون استدعاء ذاتي",
      "استخدام return فقط",
      "زيادة العمق كل مرة",
      "تعريف الدالة داخل نفسها"
    ],
    "answer": 0,
    "explanation": "الحالة الأساسية base case توقف الاستدعاءات الذاتية المتسلسلة."
  },
  {
    "id": "py-05-030",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما ناتج fact(4)؟",
    "code": "def fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)\nprint(fact(4))",
    "options": [
      "10",
      "24",
      "12",
      "16"
    ],
    "answer": 1,
    "explanation": "fact(4)=4*3*2*1=24."
  },
  {
    "id": "py-05-031",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ماذا تُعيد outer في هذا المثال؟",
    "code": "def outer():\n    def inner():\n        return 7\n    return inner",
    "options": [
      "قيمة x فقط",
      "None",
      "دالة inner نفسها دون تنفيذها",
      "نتيجة تنفيذ inner"
    ],
    "answer": 2,
    "explanation": "غياب الأقواس بعد inner يعني إرجاع كائن الدالة لا استدعاءها."
  },
  {
    "id": "py-05-032",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما دور wrapper في decorator بسيط؟",
    "options": [
      "تعليق يوثّق الدالة",
      "متغير يخزن النتيجة فقط",
      "اسم آخر للمعامل الأول",
      "دالة تستبدل الأصلية وتضيف سلوكاً حول استدعائها"
    ],
    "answer": 3,
    "explanation": "decorator يستقبل دالة ويعيد دالة wrapper تنفّذ سلوكاً إضافياً ثم تستدعي الأصلية."
  },
  {
    "id": "py-05-033",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "لماذا يُستخدم functools.wraps داخل decorator؟",
    "options": [
      "للحفاظ على اسم الدالة الأصلية وdocstring وبياناتها",
      "لتسريع تنفيذ الدالة",
      "لمنع الاستدعاء المتكرر",
      "لتحويل الدالة إلى lambda"
    ],
    "answer": 0,
    "explanation": "wraps ينسخ البيانات الوصفية من الدالة الأصلية إلى wrapper."
  },
  {
    "id": "py-05-034",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "أي مثال يمرّر دالة كوسيط (first-class function)؟",
    "options": [
      "words.sort()",
      "sorted(words, key=len)",
      "sorted(words)[0]",
      "len(words)"
    ],
    "answer": 1,
    "explanation": "تمرير len دون أقواس إلى key يعني تسليم الدالة نفسها لتستدعيها sorted."
  },
  {
    "id": "py-05-035",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما ناتج ترتيب الكلمات حسب الطول؟",
    "code": "print(sorted(['ccc', 'a', 'bb'], key=lambda w: len(w)))",
    "options": [
      "['bb', 'a', 'ccc']",
      "خطأ لأن lambda لا تعمل مع sorted",
      "['a', 'bb', 'ccc']",
      "['ccc', 'bb', 'a']"
    ],
    "answer": 2,
    "explanation": "key=lambda w: len(w) يجعل المقارنة بأطوال الكلمات تصاعدياً."
  },
  {
    "id": "py-05-036",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "متى تُقيَّم قيمة المعامل الافتراضي في Python؟",
    "options": [
      "عند كل استدعاء",
      "عند أول استدعاء فقط",
      "بعد انتهاء البرنامج",
      "مرة واحدة عند تعريف الدالة"
    ],
    "answer": 3,
    "explanation": "القيم الافتراضية تُقيَّم عند تنفيذ def، وهذا سبب مشكلة mutable default."
  },
  {
    "id": "py-05-037",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما ناتج تعديل قائمة ممررة إلى دالة؟",
    "code": "def add_item(items):\n    items.append(2)\ndata = [1]\nadd_item(data)\nprint(data)",
    "options": [
      "[1, 2] لأن القائمة نفسها عُدّلت",
      "[1] لأن الوسائط تُنسخ دائماً",
      "خطأ لأن القوائم ثابتة",
      "None"
    ],
    "answer": 0,
    "explanation": "تمرير القائمة يمرّر مرجعاً للكائن نفسه، فالتعديل في مكانه يظهر للمستدعي."
  },
  {
    "id": "py-05-038",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما ناتج إعادة إسناد المعامل داخل الدالة؟",
    "code": "def replace(items):\n    items = [9]\ndata = [1]\nreplace(data)\nprint(data)",
    "options": [
      "خطأ TypeError",
      "[1] لأن إعادة الربط محلية",
      "[9] لأن المعامل مرجع دائماً",
      "[]"
    ],
    "answer": 1,
    "explanation": "إعادة إسناد الاسم المحلي لا تغيّر ربط متغير المستدعي، بخلاف تعديل الكائن نفسه."
  },
  {
    "id": "py-05-039",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما ناتج الدالة عند إدخال قيمة سالبة؟",
    "code": "def sign(n):\n    if n < 0:\n        return 'negative'\n    return 'positive'\nprint(sign(-3))",
    "options": [
      "None",
      "خطأ لأن return لا تتكرر",
      "'negative' بسبب return المبكر",
      "'positive'"
    ],
    "answer": 2,
    "explanation": "return المبكر ينهي الدالة فوراً ولا ينفّذ ما بعده."
  },
  {
    "id": "py-05-040",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما الفرق بين دالة فيها yield ودالة عادية؟",
    "options": [
      "yield تعيد كل القيم دفعة واحدة كقائمة",
      "yield تُستخدم خارج الدوال فقط",
      "لا فرق إطلاقاً",
      "الأولى generator تنتج قيماً بتكاسل عند الطلب"
    ],
    "answer": 3,
    "explanation": "وجود yield يجعل الدالة generator function تُعيد iterator كسولاً."
  },
  {
    "id": "py-05-041",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "medium",
    "question": "ما ناتج تحويل generator إلى list؟",
    "code": "def squares():\n    for i in range(3):\n        yield i * i\nprint(list(squares()))",
    "options": [
      "[0, 1, 4]",
      "0 فقط",
      "خطأ لأن yield لا تتكرر",
      "[1, 4, 9]"
    ],
    "answer": 0,
    "explanation": "كل yield ينتج قيمة ثم يستأنف التنفيذ من مكانه عند الطلب التالي."
  },
  {
    "id": "py-05-042",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "ما ناتج قائمة lambdas المنشأة داخل حلقة دون تثبيت القيمة؟",
    "code": "funcs = [lambda: i for i in range(3)]\nprint([f() for f in funcs])",
    "options": [
      "خطأ NameError",
      "[2, 2, 2] بسبب late binding",
      "[0, 1, 2]",
      "[0, 0, 0]"
    ],
    "answer": 1,
    "explanation": "closures تلتقط المتغير نفسه لا قيمته لحظة الإنشاء، وبعد الحلقة تكون قيمته 2."
  },
  {
    "id": "py-05-043",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "كيف تُصلح مشكلة late binding في lambdas داخل حلقة؟",
    "options": [
      "حذف range",
      "استدعاء lambda داخل قائمة فقط",
      "lambda i=i: i لتثبيت القيمة الحالية كقيمة افتراضية",
      "استخدام global i"
    ],
    "answer": 2,
    "explanation": "القيمة الافتراضية تُقيَّم فوراً عند إنشاء كل lambda فتثبّت نسخة من i."
  },
  {
    "id": "py-05-044",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "كم مستوى تداخل يحتاج decorator يقبل وسائط مثل @repeat(3)؟",
    "options": [
      "مستوى واحد فقط",
      "مستويان دائماً بلا wrapper",
      "أربعة مستويات إلزامية",
      "ثلاثة: دالة تستقبل الوسائط وتعيد decorator يعيد wrapper"
    ],
    "answer": 3,
    "explanation": "repeat(3) تُستدعى أولاً فتعيد decorator، وهذا يستقبل الدالة ويعيد wrapper."
  },
  {
    "id": "py-05-045",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "ماذا يحدث عند recursion عميق جداً بلا توقف كافٍ؟",
    "options": [
      "RecursionError عند تجاوز حد عمق الاستدعاء",
      "يتحول تلقائياً إلى حلقة",
      "يعيد None بهدوء",
      "يتجاهل Python الاستدعاءات الزائدة"
    ],
    "answer": 0,
    "explanation": "Python يفرض حداً لعمق مكدّس الاستدعاءات ويرفع RecursionError عند تجاوزه."
  },
  {
    "id": "py-05-046",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "هل يطبّق Python تحسين tail call optimization؟",
    "options": [
      "نعم عند استخدام return",
      "لا، الاستدعاء الذاتي الأخير يستهلك إطاراً جديداً",
      "نعم دائماً",
      "نعم داخل lambda فقط"
    ],
    "answer": 1,
    "explanation": "CPython لا يطبّق TCO، لذا قد يلزم تحويل recursion العميق إلى حلقة."
  },
  {
    "id": "py-05-047",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "ما ناتج عدّادين مستقلين منشأين من الدالة نفسها؟",
    "code": "def make_counter():\n    count = 0\n    def inc():\n        nonlocal count\n        count += 1\n        return count\n    return inc\na = make_counter(); b = make_counter()\nprint(a(), b())",
    "options": [
      "2 ثم 2",
      "خطأ nonlocal",
      "1 ثم 1 لأن لكل closure خلية مستقلة",
      "1 ثم 2 لأنهما يتشاركان count"
    ],
    "answer": 2,
    "explanation": "كل استدعاء لـmake_counter ينشئ بيئة وخلية count مستقلة."
  },
  {
    "id": "py-05-048",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "ما فائدة توقيع wrapper(*args, **kwargs) في decorator؟",
    "options": [
      "منع تمرير الوسائط",
      "تحويل كل الوسائط إلى نص",
      "جعل الدالة بلا معاملات",
      "تمرير أي وسائط موضعية وبالاسم إلى الدالة الأصلية"
    ],
    "answer": 3,
    "explanation": "جمع الوسائط ثم فكّها عند الاستدعاء يجعل decorator عاماً لأي توقيع."
  },
  {
    "id": "py-05-049",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "ما الخطأ عند استدعاء f(1, a=2) لدالة def f(a)؟",
    "options": [
      "TypeError: قيمة مكررة للمعامل a",
      "لا خطأ وتكون a=2",
      "ValueError",
      "SyntaxError"
    ],
    "answer": 0,
    "explanation": "المعامل a تلقّى قيمة موضعية وأخرى بالاسم في الاستدعاء نفسه."
  },
  {
    "id": "py-05-050",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "أي استدعاء صحيح لدالة def f(a, *args, b)؟",
    "options": [
      "f(1, b=3, 2)",
      "f(1, 2, b=3)",
      "f(1, 2, 3)",
      "f(a=1, b=3, 2)"
    ],
    "answer": 1,
    "explanation": "المعامل b بعد *args يكون keyword-only فيجب تمريره بالاسم."
  },
  {
    "id": "py-05-051",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "ما الخطأ عند استدعاء f(a=1) لدالة def f(a, /)؟",
    "options": [
      "NameError",
      "ValueError",
      "TypeError لأن a positional-only",
      "لا خطأ"
    ],
    "answer": 2,
    "explanation": "المعامل قبل / لا يقبل التمرير بالاسم."
  },
  {
    "id": "py-05-052",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "سيناريو: دالة تجمع نتائج في قائمة افتراضية وتُستدعى لطلبات مستقلة فتختلط النتائج. ما السبب الجذري؟",
    "options": [
      "ترتيب الاستدعاءات عشوائي",
      "append تنسخ القائمة كل مرة",
      "return يعيد نسخة جديدة دائماً",
      "القائمة الافتراضية كائن واحد مشترك بين الاستدعاءات"
    ],
    "answer": 3,
    "explanation": "mutable default يُنشأ مرة واحدة، فتتراكم بيانات الطلبات في الكائن نفسه."
  },
  {
    "id": "py-05-053",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "ما ناتج is_even(4) مع mutual recursion؟",
    "code": "def is_even(n):\n    return True if n == 0 else is_odd(n - 1)\ndef is_odd(n):\n    return False if n == 0 else is_even(n - 1)\nprint(is_even(4))",
    "options": [
      "True",
      "False",
      "RecursionError",
      "None"
    ],
    "answer": 0,
    "explanation": "is_even(4) يستدعي is_odd(3) ثم is_even(2) ثم is_odd(1) ثم is_even(0) فيعيد True."
  },
  {
    "id": "py-05-054",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "ماذا يفعل yield from sub_iterable داخل generator؟",
    "options": [
      "يستدعي دالة عادية فقط",
      "يفوّض الإنتاج إلى iterable فرعي ويمرّر قيمه",
      "ينهي generator فوراً",
      "يحوّل القيم إلى list"
    ],
    "answer": 1,
    "explanation": "yield from يمرّر كل قيم المصدر الفرعي ويتعامل مع send وreturn الخاصة به."
  },
  {
    "id": "py-05-055",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "هل يمكن إرفاق سمة (attribute) بكائن دالة مثل f.count = 0؟",
    "options": [
      "نعم فقط داخل lambda",
      "لا، يحدث SyntaxError",
      "نعم، الدوال كائنات تقبل سمات",
      "لا، السمات للكلاسات فقط"
    ],
    "answer": 2,
    "explanation": "كائنات الدوال في Python تقبل إسناد سمات مخصصة إليها."
  },
  {
    "id": "py-05-056",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "كيف تتحقق أن القائمة الافتراضية هي الكائن نفسه عبر الاستدعاءات؟",
    "options": [
      "مقارنة الطول فقط",
      "استخدام == مع قائمة جديدة",
      "طباعة النوع فقط",
      "مقارنة الهوية بـis أو فحص __defaults__"
    ],
    "answer": 3,
    "explanation": "__defaults__ يحتفظ بالقيم الافتراضية، وis تتحقق من هوية الكائن لا تساوي قيمته."
  },
  {
    "id": "py-05-057",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "ما أثر تعريف متغير محلي باسم list داخل دالة؟",
    "options": [
      "يحجب builtin list داخل نطاق الدالة",
      "يغيّر builtin في كل البرنامج",
      "يمنع استخدام القوائم نهائياً",
      "يرفع SyntaxError"
    ],
    "answer": 0,
    "explanation": "الاسم المحلي يظلّل shadowing الاسم المدمج داخل النطاق المحلي فقط وفق LEGB."
  },
  {
    "id": "py-05-058",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "ما ناتج generator يستخدم send بعد أول next؟",
    "options": [
      "يرفع StopIteration فوراً",
      "يستقبل القيمة المرسلة كنتيجة لتعبير yield",
      "يتجاهل القيمة دائماً",
      "يعيد البدء من الصفر"
    ],
    "answer": 1,
    "explanation": "send(value) تستأنف generator وتجعل تعبير yield يساوي value."
  },
  {
    "id": "py-05-059",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "أي توقيع يجمع positional-only وkeyword-only معاً بصورة صحيحة؟",
    "options": [
      "def f(/, a, c, *)",
      "def f(a, *, /, c)",
      "def f(a, /, b, *, c)",
      "def f(a, *, b, /, c)"
    ],
    "answer": 2,
    "explanation": "الترتيب الصحيح: positional-only ثم / ثم عادي ثم * ثم keyword-only."
  },
  {
    "id": "py-05-060",
    "topic": "Functions, arguments, scope and closures",
    "difficulty": "hard",
    "question": "ما ناتج decorator يضاعف نتيجة الدالة الأصلية؟",
    "code": "def double(fn):\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs) * 2\n    return wrapper\n@double\ndef five():\n    return 5\nprint(five())",
    "options": [
      "5",
      "25",
      "خطأ لأن wrapper لا يعيد قيمة",
      "10"
    ],
    "answer": 3,
    "explanation": "wrapper يستدعي الأصلية فيحصل على 5 ثم يعيد ضعفها 10."
  },
  {
    "id": "py-06-001",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "هل السلاسل النصية (strings) في Python قابلة للتعديل في مكانها؟",
    "options": [
      "لا، هي immutable",
      "نعم، بتغيير أي حرف بالإسناد",
      "نعم فقط إذا كانت قصيرة",
      "نعم باستخدام append"
    ],
    "answer": 0,
    "explanation": "السلاسل immutable؛ أي تعديل ينشئ سلسلة جديدة."
  },
  {
    "id": "py-06-002",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما الحرف عند الفهرس 0 في 'Python'؟",
    "options": [
      "خطأ لأن الفهرسة تبدأ من 1",
      "'P'",
      "'y'",
      "'n'"
    ],
    "answer": 1,
    "explanation": "الفهرسة تبدأ من صفر، فأول حرف عند 0."
  },
  {
    "id": "py-06-003",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج 'Python'[-1]؟",
    "options": [
      "خطأ IndexError",
      "'o'",
      "'n'",
      "'P'"
    ],
    "answer": 2,
    "explanation": "الفهرس السالب -1 يشير إلى آخر حرف."
  },
  {
    "id": "py-06-004",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج len('hello')؟",
    "options": [
      "4",
      "6",
      "خطأ لأن len للقوائم فقط",
      "5"
    ],
    "answer": 3,
    "explanation": "len تعيد عدد الأحرف في السلسلة."
  },
  {
    "id": "py-06-005",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج 'Py' + 'thon'؟",
    "options": [
      "'Python'",
      "'Py thon'",
      "خطأ TypeError",
      "'thonPy'"
    ],
    "answer": 0,
    "explanation": "عامل + يدمج سلسلتين concatenation دون إضافة مسافة."
  },
  {
    "id": "py-06-006",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج 'ab' * 3؟",
    "options": [
      "'aaabbb'",
      "'ababab'",
      "'ab3'",
      "خطأ TypeError"
    ],
    "answer": 1,
    "explanation": "ضرب السلسلة بعدد صحيح يكررها ذلك العدد من المرات."
  },
  {
    "id": "py-06-007",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج 'Python'[1:4]؟",
    "options": [
      "'Pyt'",
      "'tho'",
      "'yth'",
      "'ytho'"
    ],
    "answer": 2,
    "explanation": "الشريحة تشمل البداية 1 وتستبعد النهاية 4."
  },
  {
    "id": "py-06-008",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج 'abc'.upper()؟",
    "options": [
      "'Abc'",
      "'abc' دون تغيير في الناتج المعاد",
      "خطأ لأن upper للقوائم",
      "'ABC'"
    ],
    "answer": 3,
    "explanation": "upper تعيد نسخة بأحرف كبيرة دون تعديل الأصل."
  },
  {
    "id": "py-06-009",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج '  hi  '.strip()؟",
    "options": [
      "'hi'",
      "'  hi'",
      "'hi  '",
      "'h i'"
    ],
    "answer": 0,
    "explanation": "strip تزيل المسافات البيضاء من الطرفين."
  },
  {
    "id": "py-06-010",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج 'a,b,c'.split(',')؟",
    "options": [
      "['a,b,c']",
      "['a', 'b', 'c']",
      "'abc'",
      "('a', 'b', 'c')"
    ],
    "answer": 1,
    "explanation": "split تقسم السلسلة عند الفاصل وتعيد list."
  },
  {
    "id": "py-06-011",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج '-'.join(['a', 'b'])؟",
    "options": [
      "['a-b']",
      "خطأ لأن join على قائمة",
      "'a-b'",
      "'ab-'"
    ],
    "answer": 2,
    "explanation": "join تُستدعى على الفاصل وتدمج عناصر iterable نصية."
  },
  {
    "id": "py-06-012",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج 'banana'.replace('a', 'o')؟",
    "options": [
      "'banana'",
      "'bonana'",
      "'bonono' مع تعديل الأصل في مكانه",
      "'bonono'"
    ],
    "answer": 3,
    "explanation": "replace تعيد سلسلة جديدة تستبدل كل التكرارات."
  },
  {
    "id": "py-06-013",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما الفرق بين find وindex عند غياب النص الفرعي؟",
    "options": [
      "find تعيد -1 وindex ترفع ValueError",
      "كلاهما يعيد -1",
      "find ترفع خطأ وindex تعيد -1",
      "كلاهما يعيد None"
    ],
    "answer": 0,
    "explanation": "find آمنة عند الغياب، بينما index ترفع ValueError."
  },
  {
    "id": "py-06-014",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج 'cat' in 'concatenate'؟",
    "options": [
      "خطأ TypeError",
      "True",
      "False",
      "1"
    ],
    "answer": 1,
    "explanation": "عامل in يتحقق من وجود سلسلة فرعية."
  },
  {
    "id": "py-06-015",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج 'hello'.startswith('he')؟",
    "options": [
      "'he'",
      "0",
      "True",
      "False"
    ],
    "answer": 2,
    "explanation": "startswith تتحقق من بداية السلسلة وتعيد bool."
  },
  {
    "id": "py-06-016",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج f-string التالية؟",
    "code": "x = 5\nprint(f'x={x}')",
    "options": [
      "'x={x}'",
      "'x= x'",
      "خطأ SyntaxError",
      "'x=5'"
    ],
    "answer": 3,
    "explanation": "f-string تقيّم التعبير داخل الأقواس المعقوفة وتدرج قيمته."
  },
  {
    "id": "py-06-017",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج '{} + {}'.format(2, 3)؟",
    "options": [
      "'2 + 3'",
      "'{} + {}'",
      "'5'",
      "خطأ لأن format للأرقام فقط"
    ],
    "answer": 0,
    "explanation": "format تستبدل المواضع {} بالوسائط بالترتيب."
  },
  {
    "id": "py-06-018",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ماذا يمثل التسلسل \\n داخل سلسلة عادية؟",
    "options": [
      "نهاية السلسلة",
      "حرف سطر جديد",
      "حرف n مسبوق بشرطة مائلة حرفياً",
      "مسافة جدولة"
    ],
    "answer": 1,
    "explanation": "\\n escape sequence تمثل newline."
  },
  {
    "id": "py-06-019",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما فائدة البادئة r قبل السلسلة مثل r'C:\\new'؟",
    "options": [
      "تحولها إلى bytes",
      "تحذف الشرطات المائلة",
      "تعامل الشرطة المائلة حرفياً raw string",
      "تجعل السلسلة قابلة للتعديل"
    ],
    "answer": 2,
    "explanation": "raw string تلغي تفسير escape sequences، مفيدة لمسارات وregex."
  },
  {
    "id": "py-06-020",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما استخدام السلاسل ثلاثية الاقتباس؟",
    "options": [
      "تعليق فقط لا يُخزن",
      "قائمة أحرف",
      "سلسلة بلا أحرف خاصة",
      "نص متعدد الأسطر أو docstring"
    ],
    "answer": 3,
    "explanation": "الاقتباس الثلاثي يسمح بأسطر متعددة داخل السلسلة."
  },
  {
    "id": "py-06-021",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج 'hello world'.title()؟",
    "options": [
      "'Hello World'",
      "'Hello world'",
      "'HELLO WORLD'",
      "'hello World'"
    ],
    "answer": 0,
    "explanation": "title تكبّر أول حرف من كل كلمة."
  },
  {
    "id": "py-06-022",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج '123'.isdigit()؟",
    "options": [
      "خطأ لأنها سلسلة",
      "True",
      "False",
      "123"
    ],
    "answer": 1,
    "explanation": "isdigit تتحقق أن كل الأحرف أرقام عشرية."
  },
  {
    "id": "py-06-023",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما ناتج 'banana'.count('a')؟",
    "options": [
      "1",
      "0",
      "3",
      "2"
    ],
    "answer": 2,
    "explanation": "count تعدّ تكرارات السلسلة الفرعية غير المتداخلة."
  },
  {
    "id": "py-06-024",
    "topic": "Strings and formatting",
    "difficulty": "easy",
    "question": "ما العلاقة بين ord وchr؟",
    "options": [
      "كلاهما يحول إلى رقم",
      "chr يعيد الرمز وord يعيد الحرف",
      "لا علاقة بينهما",
      "ord يعيد رمز الحرف وchr يعيد الحرف من الرمز"
    ],
    "answer": 3,
    "explanation": "ord('A') يعيد 65 وchr(65) يعيد 'A'."
  },
  {
    "id": "py-06-025",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج عكس السلسلة بالشريحة؟",
    "code": "print('Python'[::-1])",
    "options": [
      "'nohtyP'",
      "'Python'",
      "'n'",
      "خطأ لأن الخطوة سالبة"
    ],
    "answer": 0,
    "explanation": "الخطوة -1 تسير من النهاية إلى البداية فتعكس السلسلة."
  },
  {
    "id": "py-06-026",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج 'abc'[1:100]؟",
    "options": [
      "''",
      "'bc' دون خطأ",
      "خطأ IndexError",
      "'b' فقط"
    ],
    "answer": 1,
    "explanation": "حدود الشريحة خارج النطاق تُقصّ تلقائياً دون خطأ."
  },
  {
    "id": "py-06-027",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما خطأ 'abc'[10]؟",
    "options": [
      "يعيد 'c'",
      "ValueError",
      "IndexError",
      "يعيد ''"
    ],
    "answer": 2,
    "explanation": "الفهرس المفرد خارج النطاق يرفع IndexError، بخلاف الشريحة."
  },
  {
    "id": "py-06-028",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج 'a,b,c'.split(',', 1)؟",
    "options": [
      "['a', 'b', 'c']",
      "['a,b', 'c']",
      "خطأ لأن maxsplit غير مدعوم",
      "['a', 'b,c']"
    ],
    "answer": 3,
    "explanation": "maxsplit=1 يحدّ عدد مرات التقسيم إلى مرة واحدة."
  },
  {
    "id": "py-06-029",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج 'key=value'.partition('=')؟",
    "options": [
      "('key', '=', 'value')",
      "['key', 'value']",
      "('key=value', '', '')",
      "'keyvalue'"
    ],
    "answer": 0,
    "explanation": "partition تعيد tuple من ثلاثة: قبل الفاصل والفاصل وبعده."
  },
  {
    "id": "py-06-030",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج 'unhappy'.removeprefix('un')؟",
    "options": [
      "خطأ لأن removeprefix للقوائم",
      "'happy'",
      "'unhappy'",
      "'happy' مع تعديل الأصل"
    ],
    "answer": 1,
    "explanation": "removeprefix تزيل البادئة إن وجدت وتعيد سلسلة جديدة."
  },
  {
    "id": "py-06-031",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج تنسيق العدد العشري برقمين؟",
    "code": "print(f'{3.14159:.2f}')",
    "options": [
      "'3.1'",
      "خطأ format spec",
      "'3.14'",
      "'3.14159'"
    ],
    "answer": 2,
    "explanation": "المواصفة .2f تعرض رقمين بعد الفاصلة مع التقريب."
  },
  {
    "id": "py-06-032",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج محاذاة النص في عرض 6؟",
    "code": "word = 'hi'\nprint(f'{word:^6}')",
    "options": [
      "'hi    '",
      "'    hi'",
      "'hi' دون حشو",
      "'  hi  ' ممركزاً بمسافتين لكل جانب"
    ],
    "answer": 3,
    "explanation": "المواصفة ^6 تمركز النص في عرض ستة أحرف مع حشو بالمسافات."
  },
  {
    "id": "py-06-033",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج تنسيق النسبة المئوية؟",
    "code": "print(f'{0.25:.1%}')",
    "options": [
      "'25.0%'",
      "'0.25%'",
      "'25%' دون كسر",
      "خطأ لأن % عامل باقٍ فقط"
    ],
    "answer": 0,
    "explanation": "المواصفة .1% تضرب في 100 وتضيف علامة % مع منزلة عشرية."
  },
  {
    "id": "py-06-034",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج 'é'.encode('utf-8') من حيث النوع؟",
    "options": [
      "bytearray حتماً",
      "bytes",
      "str",
      "list من الأرقام"
    ],
    "answer": 1,
    "explanation": "encode تحوّل str إلى bytes وفق الترميز المحدد."
  },
  {
    "id": "py-06-035",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "لماذا تُفضَّل casefold على lower لمقارنة نصوص غير حساسة لحالة الأحرف؟",
    "options": [
      "لأن lower لا تعمل إلا بالإنجليزية",
      "لأن casefold تعدّل الأصل",
      "لأنها أشد في طيّ الحالات وتعالج أحرفاً مثل ß",
      "لأنها أسرع دائماً"
    ],
    "answer": 2,
    "explanation": "casefold مصممة للمطابقة caseless وتحوّل ß إلى ss."
  },
  {
    "id": "py-06-036",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما خطأ ','.join([1, 2])؟",
    "options": [
      "لا خطأ ويعيد '1,2'",
      "ValueError",
      "يعيد قائمة أرقام",
      "TypeError لأن العناصر ليست نصوصاً"
    ],
    "answer": 3,
    "explanation": "join تتطلب عناصر str؛ يجب تحويل الأرقام بـstr أولاً."
  },
  {
    "id": "py-06-037",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج 'ab' * -1؟",
    "options": [
      "'' سلسلة فارغة",
      "'ba'",
      "خطأ ValueError",
      "'ab'"
    ],
    "answer": 0,
    "explanation": "تكرار السلسلة بعدد صفر أو سالب يعيد سلسلة فارغة."
  },
  {
    "id": "py-06-038",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "كيف تُقارن السلاسل بعامل < ؟",
    "options": [
      "لا يمكن مقارنتها",
      "معجمياً حرفاً حرفاً حسب رموز Unicode",
      "حسب الطول فقط",
      "حسب أول حرف فقط دائماً"
    ],
    "answer": 1,
    "explanation": "المقارنة lexicographic تعتمد على قيم رموز الأحرف بالتسلسل."
  },
  {
    "id": "py-06-039",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج f-string بعلامة المساواة للتصحيح؟",
    "code": "x = 5\nprint(f'{x=}')",
    "options": [
      "'5=5'",
      "خطأ SyntaxError",
      "'x=5'",
      "'x'"
    ],
    "answer": 2,
    "explanation": "الصيغة f'{x=}' تعرض اسم التعبير وقيمته، مفيدة للتصحيح."
  },
  {
    "id": "py-06-040",
    "topic": "Strings and formatting",
    "difficulty": "medium",
    "question": "ما ناتج 'a b  c'.split() دون وسيط؟",
    "options": [
      "['a', 'b', '', 'c']",
      "'abc'",
      "خطأ لأن الفاصل مطلوب",
      "['a', 'b', 'c']"
    ],
    "answer": 3,
    "explanation": "split دون وسيط تقسم على أي مسافات بيضاء متتالية وتتجاهل الفراغات الطرفية."
  },
  {
    "id": "py-06-041",
    "topic": "Strings and formatting",
    "difficulty": "hard",
    "question": "ما ناتج التحويل !r داخل f-string؟",
    "code": "s = 'hi'\nprint(f'{s!r}')",
    "options": [
      "يعرض repr السلسلة مع اقتباسات",
      "يعرض السلسلة دون اقتباسات",
      "يعكس السلسلة",
      "يحولها إلى bytes"
    ],
    "answer": 0,
    "explanation": "!r يطبّق repr() فيظهر الاقتباس وحروف الهروب."
  },
  {
    "id": "py-06-042",
    "topic": "Strings and formatting",
    "difficulty": "hard",
    "question": "ما ناتج حشو العدد بالأصفار مع الإشارة؟",
    "code": "print(f'{42:+06d}')",
    "options": [
      "'42'",
      "'+00042'",
      "'00042+'",
      "'+42   '"
    ],
    "answer": 1,
    "explanation": "المواصفة +06 تعرض الإشارة دائماً وتحشو بالأصفار حتى عرض 6."
  },
  {
    "id": "py-06-043",
    "topic": "Strings and formatting",
    "difficulty": "hard",
    "question": "لماذا قد يكون len لنص فيه حرف مركّب أكبر من عدد الحروف المرئية؟",
    "options": [
      "لأن النص يحتوي مسافات مخفية حتماً",
      "لأن Python يضيف حرف نهاية",
      "لأن len تعدّ نقاط رمز Unicode لا الحروف المرسومة",
      "لأن len تعدّ البايتات دائماً"
    ],
    "answer": 2,
    "explanation": "الحرف المركّب قد يتكون من حرف أساسي وعلامة تشكيل، ولكل منهما نقطة رمز."
  },
  {
    "id": "py-06-044",
    "topic": "Strings and formatting",
    "difficulty": "hard",
    "question": "ما الطريقة الصحيحة لبناء سلسلة معدّلة من أجزاء؟",
    "options": [
      "إسناد s[1] = 'X' مباشرة",
      "استخدام s.append('X')",
      "حذف الحرف بـdel s[1]",
      "دمج شرائح مثل s[:1] + 'X' + s[2:]"
    ],
    "answer": 3,
    "explanation": "لأن السلاسل immutable تُبنى سلسلة جديدة من الشرائح."
  },
  {
    "id": "py-06-045",
    "topic": "Strings and formatting",
    "difficulty": "hard",
    "question": "ما وظيفة str.translate مع جدول maketrans؟",
    "options": [
      "استبدال أحرف متعددة وفق خريطة ترجمة بكفاءة",
      "ترجمة لغة طبيعية",
      "تحويل السلسلة إلى bytes",
      "عكس ترتيب الأحرف"
    ],
    "answer": 0,
    "explanation": "translate تطبّق خريطة من رموز الأحرف إلى بدائلها على كل حرف."
  },
  {
    "id": "py-06-046",
    "topic": "Strings and formatting",
    "difficulty": "hard",
    "question": "ما خطأ فك ترميز bytes غير صالحة بـUTF-8 دون معالجة؟",
    "options": [
      "يستبدل تلقائياً بعلامة استفهام",
      "UnicodeDecodeError",
      "يعيد سلسلة فارغة",
      "ValueError عام فقط بلا نوع خاص"
    ],
    "answer": 1,
    "explanation": "decode الصارمة ترفع UnicodeDecodeError عند تسلسل بايتات غير صالح."
  },
  {
    "id": "py-06-047",
    "topic": "Strings and formatting",
    "difficulty": "hard",
    "question": "ما ناتج 'ß'.casefold()؟",
    "options": [
      "'SS'",
      "خطأ لأن الحرف غير إنجليزي",
      "'ss'",
      "'ß'"
    ],
    "answer": 2,
    "explanation": "casefold تحوّل الحرف الألماني ß إلى ss لمطابقة caseless."
  },
  {
    "id": "py-06-048",
    "topic": "Strings and formatting",
    "difficulty": "hard",
    "question": "ما ناتج عرض ديناميكي داخل format spec؟",
    "code": "width = 5\nword = 'hi'\nprint(f'{word:>{width}}')",
    "options": [
      "'hi   '",
      "'hi'",
      "خطأ لأن العرض لا يكون متغيراً",
      "'   hi' محاذاة يمين بعرض 5"
    ],
    "answer": 3,
    "explanation": "يمكن تضمين تعبير داخل مواصفة التنسيق مثل {width} لتحديد العرض."
  },
  {
    "id": "py-06-049",
    "topic": "Strings and formatting",
    "difficulty": "hard",
    "question": "متى تتفوق partition على split في تحليل 'name=value'؟",
    "options": [
      "عند الحاجة للفاصل نفسه وضمان ثلاثة أجزاء حتى عند غيابه",
      "عند تقسيم كل الفواصل المتكررة",
      "عند حذف الفاصل دائماً",
      "عند إرجاع list"
    ],
    "answer": 0,
    "explanation": "partition تعيد دائماً 3 عناصر وتحتفظ بالفاصل، فتسهّل كشف غيابه."
  },
  {
    "id": "py-06-050",
    "topic": "Strings and formatting",
    "difficulty": "hard",
    "question": "ما ناتج startswith مع tuple من البادئات؟",
    "code": "print('hello'.startswith(('he', 'yo')))",
    "options": [
      "'he'",
      "True لأن إحدى البادئات تطابق",
      "خطأ TypeError",
      "False دائماً"
    ],
    "answer": 1,
    "explanation": "startswith تقبل tuple وتعيد True عند مطابقة أي بادئة."
  },
  {
    "id": "py-07-001",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "أي تعبير ينشئ list؟",
    "options": [
      "{1, 2, 3}",
      "'1,2,3'",
      "[1, 2, 3]",
      "(1, 2, 3)"
    ],
    "answer": 2,
    "explanation": "الأقواس المعقوفة [] تنشئ list."
  },
  {
    "id": "py-07-002",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج الفهرسة في قائمة؟",
    "code": "nums = [10, 20, 30]\nprint(nums[1])",
    "options": [
      "10",
      "30",
      "خطأ IndexError",
      "20"
    ],
    "answer": 3,
    "explanation": "الفهرس 1 يشير إلى العنصر الثاني."
  },
  {
    "id": "py-07-003",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ماذا تفعل append في القائمة؟",
    "options": [
      "تضيف عنصراً واحداً في النهاية",
      "تضيف كل عناصر iterable منفصلة",
      "تدرج في البداية",
      "تعيد قائمة جديدة دون تعديل"
    ],
    "answer": 0,
    "explanation": "append تضيف العنصر كوحدة واحدة في نهاية القائمة وتعدّلها في مكانها."
  },
  {
    "id": "py-07-004",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج extend بقائمة أخرى؟",
    "code": "a = [1]\na.extend([2, 3])\nprint(a)",
    "options": [
      "خطأ TypeError",
      "[1, 2, 3]",
      "[1, [2, 3]]",
      "[1, 2] دون تغيير"
    ],
    "answer": 1,
    "explanation": "extend تضيف كل عنصر من iterable على حدة."
  },
  {
    "id": "py-07-005",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج insert عند الفهرس 1؟",
    "code": "a = [1, 2]\na.insert(1, 9)\nprint(a)",
    "options": [
      "[1, 2, 9]",
      "خطأ لأن insert للنهاية فقط",
      "[1, 9, 2]",
      "[9, 1, 2]"
    ],
    "answer": 2,
    "explanation": "insert تدرج العنصر قبل الموضع المحدد وتزيح الباقي."
  },
  {
    "id": "py-07-006",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ماذا تفعل remove(x) في القائمة؟",
    "options": [
      "تحذف كل تكرارات x",
      "تحذف العنصر عند الفهرس x",
      "تعيد العنصر المحذوف",
      "تحذف أول تكرار للقيمة x"
    ],
    "answer": 3,
    "explanation": "remove تحذف أول عنصر مساوٍ للقيمة وترفع ValueError إن غاب."
  },
  {
    "id": "py-07-007",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما قيمة pop دون وسيط؟",
    "code": "a = [1, 2, 3]\nprint(a.pop())",
    "options": [
      "آخر عنصر، ويُحذف من القائمة",
      "أول عنصر دون حذف",
      "None دائماً",
      "طول القائمة"
    ],
    "answer": 0,
    "explanation": "pop() تحذف آخر عنصر وتعيده."
  },
  {
    "id": "py-07-008",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج len لقائمة من أربعة عناصر؟",
    "code": "print(len(['a', 'b', 'c', 'd']))",
    "options": [
      "خطأ لأن len للنصوص فقط",
      "4",
      "3",
      "5"
    ],
    "answer": 1,
    "explanation": "len تعيد عدد عناصر القائمة."
  },
  {
    "id": "py-07-009",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج اختبار العضوية في قائمة؟",
    "code": "print(3 in [1, 2, 3])",
    "options": [
      "1",
      "خطأ TypeError",
      "True",
      "False"
    ],
    "answer": 2,
    "explanation": "عامل in يبحث عن قيمة مساوية لأحد العناصر."
  },
  {
    "id": "py-07-010",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما الفرق بين list.sort وsorted؟",
    "options": [
      "sorted تعدّل الأصل وتعيد None",
      "كلاهما يعيد قائمة جديدة",
      "sort تعمل على النصوص فقط",
      "sort تعدّل في مكانها وتعيد None، وsorted تعيد قائمة جديدة"
    ],
    "answer": 3,
    "explanation": "sort طريقة in-place، بينما sorted دالة تعيد قائمة مرتبة جديدة."
  },
  {
    "id": "py-07-011",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ماذا تفعل reverse في القائمة؟",
    "options": [
      "تعكس ترتيب العناصر في مكانها",
      "تعيد قائمة معكوسة دون تعديل الأصل",
      "ترتب تنازلياً",
      "تحذف آخر عنصر"
    ],
    "answer": 0,
    "explanation": "reverse تعكس الترتيب الحالي in-place وتعيد None."
  },
  {
    "id": "py-07-012",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج count وindex معاً؟",
    "code": "a = [5, 7, 5]\nprint(a.count(5), a.index(5))",
    "options": [
      "خطأ لأن index تعدّ",
      "2 ثم 0",
      "1 ثم 2",
      "2 ثم 2"
    ],
    "answer": 1,
    "explanation": "count تعدّ تكرارات 5 فتعيد 2، وindex تعيد فهرس أول تكرار وهو 0."
  },
  {
    "id": "py-07-013",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "هل tuple قابلة لتعديل عناصرها بالإسناد؟",
    "options": [
      "نعم فقط إذا كانت قصيرة",
      "نعم باستخدام append",
      "لا، هي immutable",
      "نعم مثل list"
    ],
    "answer": 2,
    "explanation": "لا يمكن إسناد عنصر جديد إلى موضع في tuple بعد إنشائها."
  },
  {
    "id": "py-07-014",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "كيف يُنشأ tuple من عنصر واحد؟",
    "options": [
      "(5) دون فاصلة",
      "tuple[5]",
      "[5,] فهي tuple",
      "(5,) بالفاصلة"
    ],
    "answer": 3,
    "explanation": "الفاصلة هي ما يصنع tuple؛ (5) مجرد عدد بين قوسين."
  },
  {
    "id": "py-07-015",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج فك حزم tuple إلى متغيرين؟",
    "code": "a, b = (1, 2)\nprint(a, b)",
    "options": [
      "1 ثم 2",
      "(1, 2) ثم خطأ",
      "2 ثم 1",
      "خطأ لأن tuple لا تُفك"
    ],
    "answer": 0,
    "explanation": "unpacking يسند كل عنصر إلى متغير مقابل بالترتيب."
  },
  {
    "id": "py-07-016",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج دمج قائمتين بعامل +؟",
    "code": "print([1] + [2, 3])",
    "options": [
      "خطأ TypeError",
      "[1, 2, 3] قائمة جديدة",
      "[1, [2, 3]]",
      "تعديل القائمة الأولى في مكانها"
    ],
    "answer": 1,
    "explanation": "عامل + للقوائم ينشئ قائمة جديدة بعناصر الطرفين."
  },
  {
    "id": "py-07-017",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج [0] * 3؟",
    "options": [
      "[[0, 0, 0]]",
      "خطأ TypeError",
      "[0, 0, 0]",
      "[3]"
    ],
    "answer": 2,
    "explanation": "ضرب القائمة بعدد يكرر عناصرها."
  },
  {
    "id": "py-07-018",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج شريحة قائمة؟",
    "code": "print([1, 2, 3, 4][1:3])",
    "options": [
      "[1, 2]",
      "[2, 3, 4]",
      "[3]",
      "[2, 3]"
    ],
    "answer": 3,
    "explanation": "الشريحة [1:3] تشمل الفهرسين 1 و2 وتستبعد 3، وتعيد قائمة جديدة."
  },
  {
    "id": "py-07-019",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ماذا تفعل clear في القائمة؟",
    "options": [
      "تحذف كل العناصر وتبقي القائمة نفسها فارغة",
      "تنشئ قائمة جديدة فقط",
      "تحذف آخر عنصر",
      "تعيد العناصر المحذوفة"
    ],
    "answer": 0,
    "explanation": "clear تفرّغ القائمة في مكانها فيراها كل مرجع لها فارغة."
  },
  {
    "id": "py-07-020",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ماذا تعيد list.copy؟",
    "options": [
      "None",
      "نسخة سطحية جديدة من القائمة",
      "المرجع نفسه",
      "tuple من العناصر"
    ],
    "answer": 1,
    "explanation": "copy تنشئ قائمة جديدة بعناصر نفسها سطحياً shallow copy."
  },
  {
    "id": "py-07-021",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج sum وmax لقائمة أرقام؟",
    "code": "nums = [1, 2, 3]\nprint(sum(nums), max(nums))",
    "options": [
      "6 ثم 1",
      "خطأ لأن sum للنصوص",
      "6 ثم 3",
      "3 ثم 6"
    ],
    "answer": 2,
    "explanation": "sum تجمع العناصر وmax تعيد أكبرها."
  },
  {
    "id": "py-07-022",
    "topic": "Lists and tuples",
    "difficulty": "easy",
    "question": "ما ناتج الوصول إلى عنصر في قائمة متداخلة؟",
    "code": "matrix = [[1, 2], [3, 4]]\nprint(matrix[1][0])",
    "options": [
      "4",
      "[3, 4]",
      "خطأ لأن القوائم لا تتداخل",
      "3"
    ],
    "answer": 3,
    "explanation": "matrix[1] هي الصف الثاني [3, 4]، والعنصر عند الفهرس 0 فيه هو 3."
  },
  {
    "id": "py-07-023",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما ناتج إسناد قائمة لمتغير آخر ثم الإضافة؟",
    "code": "a = [1]\nb = a\nb.append(2)\nprint(a)",
    "options": [
      "تظهر الإضافة في المتغيرين لأنهما يشيران للكائن نفسه",
      "تظهر في الثاني فقط لأن الإسناد ينسخ",
      "خطأ لأن القوائم لا تُسند",
      "تظهر نسخة منفصلة"
    ],
    "answer": 0,
    "explanation": "الإسناد ينسخ المرجع aliasing لا الكائن، فالتعديل يظهر عبر الاسمين."
  },
  {
    "id": "py-07-024",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما أثر النسخ السطحي على قائمة داخلية مشتركة؟",
    "code": "a = [[1]]\nb = a.copy()\nb[0].append(2)\nprint(a)",
    "options": [
      "خطأ TypeError",
      "تعديل القائمة الداخلية يظهر في النسختين",
      "لا يظهر لأن النسخ عميق",
      "ينحذف العنصر الداخلي"
    ],
    "answer": 1,
    "explanation": "shallow copy ينسخ الحاوية الخارجية فقط ويشارك العناصر الداخلية نفسها."
  },
  {
    "id": "py-07-025",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما ناتج إسناد شريحة بقائمة أطول؟",
    "code": "a = [1, 2, 3, 4]\na[1:3] = [8, 9, 7]\nprint(a)",
    "options": [
      "خطأ اختلاف الطول",
      "[8, 9]",
      "[1, 8, 9, 7, 4]",
      "[1, 8, 4] فقط"
    ],
    "answer": 2,
    "explanation": "إسناد الشريحة يستبدل المقطع ويمكن أن يغيّر طول القائمة."
  },
  {
    "id": "py-07-026",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما ناتج ترتيب كلمات بمفتاح الطول؟",
    "code": "print(sorted(['ccc', 'a', 'bb'], key=len))",
    "options": [
      "['ccc', 'bb', 'a']",
      "ترتيب أبجدي",
      "خطأ لأن key للنصوص فقط",
      "['a', 'bb', 'ccc']"
    ],
    "answer": 3,
    "explanation": "key=len يجعل المقارنة بأطوال العناصر."
  },
  {
    "id": "py-07-027",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما ناتج الترتيب التنازلي؟",
    "code": "print(sorted([2, 1, 3], reverse=True))",
    "options": [
      "[3, 2, 1]",
      "[1, 2, 3]",
      "[3, 1, 2]",
      "خطأ لأن reverse غير مدعوم"
    ],
    "answer": 0,
    "explanation": "reverse=True في sorted يعكس اتجاه الترتيب."
  },
  {
    "id": "py-07-028",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "متى يكون tuple قابلاً للاستخدام كمفتاح dict؟",
    "options": [
      "إذا كان فارغاً فقط",
      "إذا كانت كل عناصره قابلة للتجزئة hashable",
      "دائماً مهما احتوى",
      "أبداً"
    ],
    "answer": 1,
    "explanation": "tuple قابل للتجزئة فقط إذا كانت جميع عناصره hashable."
  },
  {
    "id": "py-07-029",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما ناتج دمج tuple مع list بعامل +؟",
    "code": "print((1, 2) + [3])",
    "options": [
      "(1, 2, 3)",
      "[1, 2, 3]",
      "TypeError لأن عامل + لا يدمج tuple مع list",
      "(1, 2, [3])"
    ],
    "answer": 2,
    "explanation": "عامل + في التسلسلات يشترط تطابق النوعين، فدمج tuple مع list يرفع TypeError؛ الحل تحويل أحدهما إلى نوع الآخر أولاً."
  },
  {
    "id": "py-07-030",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما ناتج فك الحزم مع النجمة؟",
    "code": "first, *middle, last = [1, 2, 3, 4, 5]\nprint(first, middle, last)",
    "options": [
      "1 ثم 2 ثم 5",
      "خطأ لأن النجمة للضرب فقط",
      "[1, 2, 3, 4, 5] كاملة في first",
      "1 ثم [2, 3, 4] ثم 5"
    ],
    "answer": 3,
    "explanation": "المتغير المسبوق بـ* يجمع العناصر الوسيطة المتبقية في list."
  },
  {
    "id": "py-07-031",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "كيف تتم مبادلة قيمتين دون متغير مؤقت؟",
    "options": [
      "a, b = b, a",
      "a = b ثم b = a",
      "swap(a, b) المدمجة",
      "a, b = a, b"
    ],
    "answer": 0,
    "explanation": "الطرف الأيمن يُقيَّم أولاً كـtuple ثم يُفك إلى المتغيرين."
  },
  {
    "id": "py-07-032",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما ناتج list comprehension لمربعات الأعداد؟",
    "code": "print([i * i for i in range(4)])",
    "options": [
      "خطأ SyntaxError",
      "[0, 1, 4, 9]",
      "[1, 4, 9, 16]",
      "(0, 1, 4, 9)"
    ],
    "answer": 1,
    "explanation": "comprehension تطبّق التعبير على كل عنصر من range(4)."
  },
  {
    "id": "py-07-033",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما ناتج comprehension بشرط؟",
    "code": "print([i for i in range(6) if i % 2 == 0])",
    "options": [
      "[0, 1, 2, 3, 4, 5]",
      "خطأ لأن الشرط لا يوضع فيها",
      "[0, 2, 4]",
      "[1, 3, 5]"
    ],
    "answer": 2,
    "explanation": "شرط if في comprehension يرشّح العناصر قبل إدراجها."
  },
  {
    "id": "py-07-034",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما ناتج حذف شريحة بـdel؟",
    "code": "a = [1, 2, 3, 4]\ndel a[1:3]\nprint(a)",
    "options": [
      "[1, 2, 4]",
      "[]",
      "خطأ لأن del للمتغيرات فقط",
      "[1, 4]"
    ],
    "answer": 3,
    "explanation": "del a[1:3] تحذف العنصرين عند الفهرسين 1 و2."
  },
  {
    "id": "py-07-035",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما خطأ pop من قائمة فارغة؟",
    "options": [
      "IndexError",
      "ValueError",
      "يعيد None",
      "KeyError"
    ],
    "answer": 0,
    "explanation": "pop من قائمة فارغة أو بفهرس خارج النطاق يرفع IndexError."
  },
  {
    "id": "py-07-036",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "كم عنصراً تحذف remove عند تكرار القيمة؟",
    "options": [
      "لا تحذف عند التكرار",
      "أول تكرار واحد فقط",
      "كل التكرارات",
      "آخر تكرار"
    ],
    "answer": 1,
    "explanation": "remove تتوقف عند أول عنصر مساوٍ للقيمة."
  },
  {
    "id": "py-07-037",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما الفرق بين append وextend عند تمرير قائمة؟",
    "options": [
      "extend تضيف القائمة كعنصر واحد",
      "append لا تقبل القوائم",
      "append تضيف القائمة كعنصر واحد وextend تضيف عناصرها",
      "كلاهما يضيف العناصر منفصلة"
    ],
    "answer": 2,
    "explanation": "append تعامل الوسيط كعنصر واحد مهما كان نوعه، وextend تفك iterable."
  },
  {
    "id": "py-07-038",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ماذا يحدث عند دمج tupleين بعامل +؟",
    "options": [
      "يُعدَّل الأول في مكانه",
      "يتحولان إلى list",
      "خطأ TypeError",
      "يُنشأ tuple جديد ولا يتغير الأصليان"
    ],
    "answer": 3,
    "explanation": "لأن tuple immutable، عملية + تبني tuple جديداً."
  },
  {
    "id": "py-07-039",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما مشكلة [[0]] * 3 عند تعديل صف واحد؟",
    "options": [
      "كل الصفوف تشير للقائمة الداخلية نفسها فتتعدل معاً",
      "كل صف نسخة مستقلة",
      "يحدث خطأ عند الإنشاء",
      "تتعدل الخلية الأولى فقط"
    ],
    "answer": 0,
    "explanation": "التكرار يكرر المرجع نفسه للقائمة الداخلية لا نسخاً منها."
  },
  {
    "id": "py-07-040",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما معنى استقرار الترتيب (stable sort) في Python؟",
    "options": [
      "الترتيب يعمل دون ذاكرة إضافية",
      "العناصر المتساوية بالمفتاح تحتفظ بترتيبها الأصلي",
      "الترتيب لا يتغير أبداً",
      "العناصر تُرتب أبجدياً دائماً"
    ],
    "answer": 1,
    "explanation": "Timsort مستقر، فيحافظ على الترتيب النسبي للعناصر متساوية المفتاح."
  },
  {
    "id": "py-07-041",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما نوع ناتج sorted على tuple؟",
    "options": [
      "set",
      "generator",
      "list",
      "tuple"
    ],
    "answer": 2,
    "explanation": "sorted تعيد list دائماً مهما كان نوع المدخل iterable."
  },
  {
    "id": "py-07-042",
    "topic": "Lists and tuples",
    "difficulty": "medium",
    "question": "ما ناتج enumerate داخل comprehension؟",
    "code": "print([(i, x) for i, x in enumerate(['a', 'b'])])",
    "options": [
      "[('a', 0), ('b', 1)]",
      "['a', 'b']",
      "خطأ لأن enumerate للقواميس",
      "[(0, 'a'), (1, 'b')]"
    ],
    "answer": 3,
    "explanation": "enumerate ينتج أزواج (index, value) بدءاً من صفر."
  },
  {
    "id": "py-07-043",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "سيناريو: نسخت قائمة طلبات بـcopy ثم عدّلت قائمة أصناف داخلية فتغيّر الأصل. ما الحل؟",
    "options": [
      "استخدام copy.deepcopy لنسخ البنية المتداخلة كاملة",
      "استخدام الإسناد المباشر",
      "استخدام sorted",
      "تحويلها إلى tuple خارجياً فقط"
    ],
    "answer": 0,
    "explanation": "النسخ السطحي يشارك الداخلي، وdeepcopy ينسخ كل المستويات."
  },
  {
    "id": "py-07-044",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "ما ناتج ترتيب أزواج بمفتاح مركّب؟",
    "code": "data = [('a', 2), ('b', 1)]\nprint(sorted(data, key=lambda p: (p[1], p[0])))",
    "options": [
      "خطأ لأن المفتاح لا يكون tuple",
      "[('b', 1), ('a', 2)]",
      "ترتيب حسب الاسم فقط",
      "[('a', 2), ('b', 1)]"
    ],
    "answer": 1,
    "explanation": "المفتاح tuple يقارن بالعنصر الأول ثم الثاني عند التعادل."
  },
  {
    "id": "py-07-045",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "هل يتسرب متغير comprehension إلى النطاق المحيط في Python 3؟",
    "options": [
      "نعم داخل الدوال فقط",
      "يُحذف المتغير الخارجي",
      "لا، له نطاق خاص ولا يغيّر متغيراً خارجياً بنفس الاسم",
      "نعم دائماً"
    ],
    "answer": 2,
    "explanation": "comprehensions في Python 3 لها نطاق خاص بها."
  },
  {
    "id": "py-07-046",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "ما ناتج منقولة مصفوفة بـcomprehension متداخلة؟",
    "code": "m = [[1, 2], [3, 4]]\nprint([[row[c] for row in m] for c in range(2)])",
    "options": [
      "[[1, 2], [3, 4]]",
      "[[4, 3], [2, 1]]",
      "خطأ SyntaxError",
      "[[1, 3], [2, 4]]"
    ],
    "answer": 3,
    "explanation": "الcomprehension الخارجية على الأعمدة والداخلية على الصفوف تنتج transpose."
  },
  {
    "id": "py-07-047",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "ما شرط إسناد شريحة ذات خطوة مثل a[::2] = [...]؟",
    "options": [
      "عدد القيم يجب أن يساوي عدد المواضع المحددة بالضبط",
      "يمكن أي عدد دائماً",
      "قيمة واحدة فقط",
      "لا يمكن الإسناد لشريحة بخطوة"
    ],
    "answer": 0,
    "explanation": "الشريحة الممتدة extended slice تتطلب تطابقاً دقيقاً في العدد."
  },
  {
    "id": "py-07-048",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "ما الفرق بين a += [2] وa = a + [2] بوجود مرجع آخر b = a؟",
    "options": [
      "كلاهما ينشئ قائمة جديدة",
      "الأولى تعدّل القائمة نفسها فيرى b التغيير، والثانية تنشئ قائمة جديدة",
      "لا فرق إطلاقاً",
      "الثانية تعدّل في مكانها والأولى تنشئ جديدة"
    ],
    "answer": 1,
    "explanation": "للقوائم، += تعمل in-place عبر __iadd__، بينما + يبني كائناً جديداً."
  },
  {
    "id": "py-07-049",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "هل يمكن تعديل قائمة داخل tuple؟",
    "options": [
      "نعم فقط بحذف tuple",
      "لا، يحدث TypeError دائماً",
      "نعم، لأن ثبات tuple يخص مراجع عناصره لا محتوى العناصر القابلة للتعديل",
      "لا، كل ما داخل tuple ثابت"
    ],
    "answer": 2,
    "explanation": "لا يمكن استبدال العنصر في tuple، لكن تعديل كائن قابل للتعديل بداخله مسموح."
  },
  {
    "id": "py-07-050",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "ما ناتج ترتيب كلمات بالطول مع تساوي أطوال بعضها؟",
    "options": [
      "يُعكس ترتيب المتساوين",
      "يُرتب المتساوون أبجدياً تلقائياً",
      "خطأ عند تساوي المفاتيح",
      "يحتفظ المتساوون بترتيبهم الأصلي لاستقرار الترتيب"
    ],
    "answer": 3,
    "explanation": "الترتيب المستقر يحافظ على الترتيب الأصلي عند تساوي المفتاح."
  },
  {
    "id": "py-07-051",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "ما فائدة bisect.insort في قائمة مرتبة؟",
    "options": [
      "إدراج عنصر في موضعه الصحيح مع بقاء القائمة مرتبة",
      "ترتيب القائمة من الصفر",
      "البحث الخطي عن عنصر",
      "حذف العناصر المكررة"
    ],
    "answer": 0,
    "explanation": "insort يستخدم بحثاً ثنائياً لتحديد موضع الإدراج في قائمة مرتبة."
  },
  {
    "id": "py-07-052",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "لماذا لا تصلح list كطابور queue بكفاءة عند الحذف من البداية؟",
    "options": [
      "لأن deque أبطأ دائماً",
      "pop(0) يزيح كل العناصر فتكلفته O(n)، والأفضل collections.deque",
      "لأن pop لا تقبل فهرساً",
      "لأن القوائم لا تحذف من البداية"
    ],
    "answer": 1,
    "explanation": "الحذف من بداية list مكلف، وdeque توفر popleft بزمن ثابت تقريباً."
  },
  {
    "id": "py-07-053",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "ما ناتج فك حزم متداخل مع نجمة داخل tuple داخلي؟",
    "code": "a, (b, *c), d = (1, (2, 3, 4), 5)\nprint(a, b, c, d)",
    "options": [
      "[1, 2, 3] ثم 4",
      "1 ثم [2, 3, 4] ثم 5",
      "1 ثم 2 ثم [3, 4] ثم 5",
      "خطأ لأن النجمة لا تتداخل"
    ],
    "answer": 2,
    "explanation": "الفك المتداخل يطابق بنية البيانات، والنجمة داخل البنية الداخلية تجمع بقاياها في list."
  },
  {
    "id": "py-07-054",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "ما ناتج نسخ قائمة بفك الحزم وفحص الهوية؟",
    "code": "a = [1, 2]\nb = [*a]\nprint(b, b is a)",
    "options": [
      "[1, 2] True لأنها القائمة نفسها",
      "(1, 2) False",
      "خطأ SyntaxError",
      "[1, 2] False لأنها قائمة جديدة سطحية النسخ"
    ],
    "answer": 3,
    "explanation": "[*a] يبني list جديدة بعناصر a، فالهوية مختلفة رغم تساوي القيم."
  },
  {
    "id": "py-07-055",
    "topic": "Lists and tuples",
    "difficulty": "hard",
    "question": "ما خطأ ترتيب قائمة تخلط أرقاماً ونصوصاً دون مفتاح؟",
    "options": [
      "TypeError لعدم قابلية المقارنة بين int وstr",
      "تُرتب الأرقام أولاً تلقائياً",
      "ValueError",
      "تتحول كلها إلى نصوص"
    ],
    "answer": 0,
    "explanation": "Python 3 لا يقارن أنواعاً غير متوافقة مثل int وstr مباشرة."
  },
  {
    "id": "py-08-001",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "أي تعبير ينشئ set؟",
    "options": [
      "{'a': 1}",
      "{1, 2, 3}",
      "[1, 2, 3]",
      "(1, 2, 3)"
    ],
    "answer": 1,
    "explanation": "الأقواس { } بعناصر دون مفاتيح تنشئ set."
  },
  {
    "id": "py-08-002",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "كيف تُنشأ مجموعة فارغة (empty set)؟",
    "options": [
      "[]",
      "set[]",
      "set()",
      "{} لأنها set فارغة"
    ],
    "answer": 2,
    "explanation": "{} تنشئ dict فارغاً، لذا تُستخدم set() للمجموعة الفارغة."
  },
  {
    "id": "py-08-003",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ماذا تفعل add في set؟",
    "options": [
      "تضيف كل عناصر iterable",
      "تضيف في موضع محدد بفهرس",
      "تعيد مجموعة جديدة دائماً",
      "تضيف عنصراً واحداً إن لم يكن موجوداً"
    ],
    "answer": 3,
    "explanation": "add تضيف عنصراً واحداً في مكانها، ولا أثر لتكرار موجود."
  },
  {
    "id": "py-08-004",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ما الفرق بين remove وdiscard في set؟",
    "options": [
      "remove ترفع KeyError عند غياب العنصر وdiscard لا تفعل شيئاً",
      "discard ترفع خطأ وremove لا",
      "كلاهما يرفع خطأ",
      "remove تحذف كل العناصر"
    ],
    "answer": 0,
    "explanation": "remove صارمة عند الغياب، وdiscard آمنة."
  },
  {
    "id": "py-08-005",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ما ناتج اختبار عضوية في set؟",
    "code": "print(2 in {1, 2, 3})",
    "options": [
      "خطأ لأن set بلا فهارس",
      "True",
      "False",
      "1"
    ],
    "answer": 1,
    "explanation": "عامل in يتحقق من وجود العنصر في المجموعة."
  },
  {
    "id": "py-08-006",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ما ناتج اتحاد مجموعتين من حيث المحتوى؟",
    "code": "print({1, 2} | {2, 3})",
    "options": [
      "{1, 3}",
      "{1, 2, 2, 3}",
      "{1, 2, 3}",
      "{2}"
    ],
    "answer": 2,
    "explanation": "عامل | union يجمع العناصر دون تكرار، ولا يعتمد السؤال على ترتيب العرض."
  },
  {
    "id": "py-08-007",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ما ناتج تقاطع مجموعتين؟",
    "code": "print({1, 2} & {2, 3})",
    "options": [
      "{1, 2, 3}",
      "{1, 3}",
      "مجموعة فارغة",
      "{2}"
    ],
    "answer": 3,
    "explanation": "عامل & intersection يحتفظ بالعناصر المشتركة فقط."
  },
  {
    "id": "py-08-008",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ما ناتج فرق مجموعتين {1,2,3} - {2}؟",
    "options": [
      "{1, 3}",
      "{2}",
      "{1, 2, 3}",
      "{3} فقط"
    ],
    "answer": 0,
    "explanation": "عامل - difference يحتفظ بعناصر الأولى غير الموجودة في الثانية."
  },
  {
    "id": "py-08-009",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "أي تعبير ينشئ dict؟",
    "options": [
      "('name': 'Sara')",
      "{'name': 'Sara', 'age': 20}",
      "{'name', 'age'}",
      "[('name', 'Sara')] دون تحويل"
    ],
    "answer": 1,
    "explanation": "dict يتكون من أزواج مفتاح: قيمة داخل { }."
  },
  {
    "id": "py-08-010",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ما ناتج الوصول إلى قيمة بمفتاح؟",
    "code": "user = {'name': 'Sara'}\nprint(user['name'])",
    "options": [
      "خطأ KeyError",
      "None",
      "'Sara'",
      "'name'"
    ],
    "answer": 2,
    "explanation": "الأقواس المعقوفة بالمفتاح تعيد القيمة المرتبطة به."
  },
  {
    "id": "py-08-011",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ماذا تعيد dict.get عند غياب المفتاح دون قيمة افتراضية؟",
    "options": [
      "KeyError",
      "سلسلة فارغة",
      "0",
      "None"
    ],
    "answer": 3,
    "explanation": "get تعيد None افتراضياً بدل رفع KeyError."
  },
  {
    "id": "py-08-012",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ماذا تعيد keys وvalues وitems؟",
    "options": [
      "مناظر views للمفاتيح والقيم والأزواج على الترتيب",
      "قوائم مستقلة دائماً",
      "مجموعات فقط",
      "نسخ عميقة من القاموس"
    ],
    "answer": 0,
    "explanation": "هذه الطرق تعيد view objects حية مرتبطة بالقاموس."
  },
  {
    "id": "py-08-013",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ماذا تفعل dict.update؟",
    "options": [
      "ترتب المفاتيح أبجدياً",
      "تضيف أزواجاً جديدة وتحدّث قيم مفاتيح موجودة في مكانها",
      "تعيد قاموساً جديداً دون تعديل الأصل",
      "تحذف المفاتيح المكررة من الأصل"
    ],
    "answer": 1,
    "explanation": "update تعدّل القاموس في مكانه وتعيد None."
  },
  {
    "id": "py-08-014",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ما ناتج pop بمفتاح موجود في dict؟",
    "code": "d = {'a': 1, 'b': 2}\nprint(d.pop('a'))",
    "options": [
      "يحذف آخر زوج دائماً",
      "يعيد None دائماً",
      "يعيد القيمة ويحذف الزوج",
      "يعيد المفتاح فقط دون حذف"
    ],
    "answer": 2,
    "explanation": "pop(key) تحذف الزوج وتعيد قيمته."
  },
  {
    "id": "py-08-015",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "كيف يُحذف زوج من dict بمفتاحه؟",
    "options": [
      "d.remove('a')",
      "d.discard('a')",
      "del d.a",
      "del d['a']"
    ],
    "answer": 3,
    "explanation": "عبارة del تحذف الزوج ذا المفتاح المحدد."
  },
  {
    "id": "py-08-016",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ما ناتج len لقاموس من زوجين؟",
    "code": "print(len({'a': 1, 'b': 2}))",
    "options": [
      "2",
      "4 لأن كل مفتاح وقيمة يعدّان",
      "1",
      "خطأ لأن len للقوائم"
    ],
    "answer": 0,
    "explanation": "len في dict تعدّ عدد الأزواج أي المفاتيح."
  },
  {
    "id": "py-08-017",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ماذا يحدث عند تكرار مفتاح نفسه في dict literal؟",
    "code": "d = {'a': 1, 'a': 2}\nprint(d)",
    "options": [
      "تبقى القيمة الأولى",
      "تبقى القيمة الأخيرة للمفتاح",
      "تُحفظ القيمتان معاً",
      "يحدث SyntaxError"
    ],
    "answer": 1,
    "explanation": "المفاتيح فريدة، والإسناد اللاحق يستبدل القيمة السابقة."
  },
  {
    "id": "py-08-018",
    "topic": "Sets and dictionaries",
    "difficulty": "easy",
    "question": "ما محتوى set منشأة من قائمة فيها تكرار؟",
    "code": "print(set([1, 2, 2, 3]))",
    "options": [
      "{1, 2, 2, 3}",
      "خطأ لأن التكرار ممنوع في الإنشاء",
      "{1, 2, 3} دون تكرار",
      "[1, 2, 2, 3]"
    ],
    "answer": 2,
    "explanation": "set تحتفظ بكل قيمة مرة واحدة فقط."
  },
  {
    "id": "py-08-019",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما ناتج set comprehension لمربعات الأعداد؟",
    "code": "print({i * i for i in range(4)})",
    "options": [
      "[0, 1, 4, 9]",
      "{1, 4, 9, 16}",
      "خطأ SyntaxError",
      "{0, 1, 4, 9}"
    ],
    "answer": 3,
    "explanation": "الأقواس { } مع comprehension تنشئ set، ولا يعتمد الناتج على ترتيب."
  },
  {
    "id": "py-08-020",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما ناتج dict comprehension؟",
    "code": "print({i: i * i for i in range(1, 4)})",
    "options": [
      "{1: 1, 2: 4, 3: 9}",
      "{1, 4, 9}",
      "[1, 4, 9]",
      "خطأ لأن comprehension للقوائم فقط"
    ],
    "answer": 0,
    "explanation": "صيغة key: value داخل { } تنشئ dict."
  },
  {
    "id": "py-08-021",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما ناتج get بقيمة افتراضية مخصصة؟",
    "code": "print({}.get('count', 0))",
    "options": [
      "'missing'",
      "0",
      "None",
      "KeyError"
    ],
    "answer": 1,
    "explanation": "الوسيط الثاني لـget هو القيمة المعادة عند غياب المفتاح."
  },
  {
    "id": "py-08-022",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ماذا تفعل setdefault عند غياب المفتاح؟",
    "options": [
      "ترفع KeyError",
      "تحذف المفتاح",
      "تدرج القيمة الافتراضية وتعيدها",
      "تعيدها دون إدراجها"
    ],
    "answer": 2,
    "explanation": "setdefault تدرج الافتراضي عند الغياب وتعيد القيمة الحالية أو المدرجة."
  },
  {
    "id": "py-08-023",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما خطر dict.fromkeys بقيمة قائمة واحدة؟",
    "options": [
      "كل مفتاح يحصل على نسخة مستقلة",
      "يحدث خطأ عند الإنشاء",
      "تتحول القائمة إلى tuple",
      "كل المفاتيح تشارك القائمة نفسها فتتعدل معاً"
    ],
    "answer": 3,
    "explanation": "fromkeys تسند الكائن نفسه لكل مفتاح، فالقيمة القابلة للتعديل مشتركة."
  },
  {
    "id": "py-08-024",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما ناتج الفرق المتماثل symmetric difference؟",
    "code": "print({1, 2} ^ {2, 3})",
    "options": [
      "{1, 3}",
      "{2}",
      "{1, 2, 3}",
      "مجموعة فارغة"
    ],
    "answer": 0,
    "explanation": "عامل ^ يحتفظ بالعناصر الموجودة في مجموعة واحدة فقط."
  },
  {
    "id": "py-08-025",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما ناتج اختبار المجموعة الجزئية؟",
    "code": "print({1, 2} <= {1, 2, 3})",
    "options": [
      "خطأ TypeError",
      "True",
      "False",
      "{1, 2}"
    ],
    "answer": 1,
    "explanation": "عامل <= يتحقق أن كل عناصر الأولى موجودة في الثانية."
  },
  {
    "id": "py-08-026",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما ناتج isdisjoint لمجموعتين بلا عناصر مشتركة؟",
    "code": "print({1, 2}.isdisjoint({3, 4}))",
    "options": [
      "مجموعة فارغة",
      "خطأ لأن التقاطع فارغ",
      "True",
      "False"
    ],
    "answer": 2,
    "explanation": "isdisjoint تعيد True عند غياب أي عنصر مشترك."
  },
  {
    "id": "py-08-027",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما ترتيب مفاتيح dict عند التكرار عليها؟",
    "options": [
      "ترتيب أبجدي دائماً",
      "ترتيب عشوائي",
      "ترتيب عكسي للإدخال",
      "ترتيب إدخالها الأول"
    ],
    "answer": 3,
    "explanation": "منذ Python 3.7 ترتيب dict مضمون بترتيب الإدخال."
  },
  {
    "id": "py-08-028",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ماذا يحدث لموضع مفتاح موجود عند تحديث قيمته؟",
    "options": [
      "يبقى موضعه كما هو ولا ينتقل للنهاية",
      "ينتقل إلى النهاية",
      "ينتقل إلى البداية",
      "يُحذف ويُعاد إدخاله"
    ],
    "answer": 0,
    "explanation": "تحديث قيمة مفتاح موجود لا يغيّر ترتيب الإدخال الأصلي."
  },
  {
    "id": "py-08-029",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "أي زوج تحذفه popitem في dict؟",
    "code": "d = {'a': 1, 'b': 2}\nprint(d.popitem())",
    "options": [
      "أصغر مفتاح",
      "آخر زوج أُدخل LIFO",
      "أول زوج أُدخل",
      "زوج عشوائي"
    ],
    "answer": 1,
    "explanation": "popitem تحذف وتعيد آخر زوج مُدخل."
  },
  {
    "id": "py-08-030",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما ناتج دمج قاموسين بعامل |؟",
    "code": "print({'a': 1, 'b': 2} | {'b': 3})",
    "options": [
      "خطأ لأن | للمجموعات فقط",
      "تعديل القاموس الأول في مكانه",
      "{'a': 1, 'b': 3} حيث يغلب الأيمن عند التعارض",
      "{'a': 1, 'b': 2}"
    ],
    "answer": 2,
    "explanation": "عامل | في dict ينشئ قاموساً جديداً وقيم الأيمن تغلب عند تكرار المفتاح."
  },
  {
    "id": "py-08-031",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما الفرق بين d |= other وd = d | other بوجود مرجع آخر؟",
    "options": [
      "لا فرق إطلاقاً",
      "الثانية تعدّل في مكانها والأولى تنشئ جديداً",
      "كلاهما ينشئ جديداً",
      "الأولى تعدّل القاموس نفسه والثانية تنشئ قاموساً جديداً"
    ],
    "answer": 3,
    "explanation": "|= تحديث in-place، بينما | يبني dict جديداً."
  },
  {
    "id": "py-08-032",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما ناتج دمج قاموسين بفك الحزم؟",
    "code": "print({**{'a': 1, 'b': 2}, **{'b': 3}})",
    "options": [
      "{'a': 1, 'b': 3} لأن اللاحق يغلب",
      "{'a': 1, 'b': 2}",
      "خطأ تكرار مفتاح",
      "قائمة أزواج"
    ],
    "answer": 0,
    "explanation": "في {**d1, **d2} القيم اللاحقة تستبدل السابقة للمفتاح نفسه."
  },
  {
    "id": "py-08-033",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "أي مفتاح صالح في dict؟",
    "options": [
      "dict آخر",
      "tuple من أعداد مثل (1, 2)",
      "list مثل [1, 2]",
      "set مثل {1, 2}"
    ],
    "answer": 1,
    "explanation": "المفتاح يجب أن يكون hashable؛ tuple العناصر الثابتة صالح وlist غير صالحة."
  },
  {
    "id": "py-08-034",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما خاصية frozenset الأساسية؟",
    "options": [
      "قاموس بلا قيم",
      "قائمة مجمدة العناصر الداخلية",
      "مجموعة غير قابلة للتعديل وقابلة للتجزئة",
      "مجموعة مرتبة بالفهارس"
    ],
    "answer": 2,
    "explanation": "frozenset immutable لذا تصلح عنصراً في set أو مفتاحاً في dict."
  },
  {
    "id": "py-08-035",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ما الفرق بين set.union وقبولها iterable مقارنة بعامل |؟",
    "options": [
      "عامل | يقبل أي iterable وunion تتطلب set",
      "لا فرق إطلاقاً",
      "union تعدّل الأصل في مكانها",
      "union تقبل أي iterable، بينما | يتطلب set أو frozenset"
    ],
    "answer": 3,
    "explanation": "طرق المجموعات تقبل iterables عامة، والعوامل تتطلب مجموعات."
  },
  {
    "id": "py-08-036",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ماذا تفعل clear في dict؟",
    "options": [
      "تحذف كل الأزواج وتبقي القاموس نفسه فارغاً",
      "تنشئ قاموساً جديداً فقط",
      "تحذف آخر زوج",
      "تعيد الأزواج المحذوفة"
    ],
    "answer": 0,
    "explanation": "clear تفرّغ القاموس in-place فيراه كل مرجع فارغاً."
  },
  {
    "id": "py-08-037",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "ماذا تعيد dict.copy من حيث العمق؟",
    "options": [
      "frozenset من المفاتيح",
      "نسخة سطحية تشارك القيم الداخلية نفسها",
      "نسخة عميقة كاملة",
      "المرجع نفسه"
    ],
    "answer": 1,
    "explanation": "copy تنسخ الحاوية الخارجية فقط shallow copy."
  },
  {
    "id": "py-08-038",
    "topic": "Sets and dictionaries",
    "difficulty": "medium",
    "question": "سيناريو: عدّ تكرار كلمات بقاموس، ما النمط الأساسي؟",
    "options": [
      "counts.append(w)",
      "counts.add(w) فقط",
      "counts[w] = counts.get(w, 0) + 1",
      "counts[w] += 1 دون تهيئة أبداً"
    ],
    "answer": 2,
    "explanation": "get بقيمة افتراضية صفر يهيّئ العدّ عند أول ظهور للكلمة."
  },
  {
    "id": "py-08-039",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "ما حجم set تحتوي 1 وTrue و1.0؟",
    "code": "print(len({1, True, 1.0}))",
    "options": [
      "3 لأن أنواعها مختلفة",
      "2",
      "خطأ TypeError",
      "1 لأنها متساوية ولها hash نفسه"
    ],
    "answer": 3,
    "explanation": "في Python ‏1 == True == 1.0 وقيم hash متساوية، فتُعدّ عنصراً واحداً في set."
  },
  {
    "id": "py-08-040",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "ماذا يحدث عند استخدام 1 ثم True مفتاحين في dict؟",
    "options": [
      "يُعدّان المفتاح نفسه فتستبدل القيمة الثانية الأولى",
      "يُحفظان مفتاحين منفصلين",
      "يحدث TypeError",
      "يُحذف الزوجان"
    ],
    "answer": 0,
    "explanation": "تساوي القيمة وhash يجعل True و1 المفتاح نفسه في dict."
  },
  {
    "id": "py-08-041",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "لماذا لا يصلح tuple يحتوي list مفتاحاً في dict؟",
    "options": [
      "لأن المفاتيح نصوص فقط",
      "لأنه غير قابل للتجزئة لوجود عنصر unhashable بداخله",
      "لأن tuple لا يصلح مفتاحاً أبداً",
      "لأن طوله أكبر من واحد"
    ],
    "answer": 1,
    "explanation": "قابلية tuple للتجزئة تتطلب قابلية كل عناصره للتجزئة."
  },
  {
    "id": "py-08-042",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "أين يمكن استخدام frozenset ولا يمكن استخدام set؟",
    "options": [
      "في عملية union",
      "في len",
      "عنصراً داخل set أخرى أو مفتاحاً في dict",
      "في اختبار العضوية in"
    ],
    "answer": 2,
    "explanation": "لأن frozenset hashable، بينما set القابلة للتعديل unhashable."
  },
  {
    "id": "py-08-043",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "ما نمط تجميع عناصر بقوائم باستخدام setdefault؟",
    "options": [
      "groups[key].append(item) دون تهيئة أبداً",
      "groups.add(key, item)",
      "groups.update(key, item)",
      "groups.setdefault(key, []).append(item)"
    ],
    "answer": 3,
    "explanation": "setdefault يهيّئ قائمة فارغة عند أول ظهور للمفتاح ثم يُلحق بها العنصر."
  },
  {
    "id": "py-08-044",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "ما خاصية dict views مثل keys عند تعديل القاموس؟",
    "options": [
      "تعكس التعديلات لأنها مناظر حية لا نسخ",
      "تبقى ثابتة كنسخة لحظة إنشائها",
      "تتحول إلى list تلقائياً",
      "تُحذف عند أي تعديل"
    ],
    "answer": 0,
    "explanation": "views مرتبطة بالقاموس الأصلي وتعكس إضافاته وحذفه."
  },
  {
    "id": "py-08-045",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "ما ناتج عملية على keys view كمجموعة؟",
    "code": "d1 = {'a': 1, 'b': 2}\nd2 = {'b': 3, 'c': 4}\nprint(d1.keys() & d2.keys())",
    "options": [
      "{'a', 'b', 'c'}",
      "{'b'} مفاتيح مشتركة",
      "خطأ لأن views لا تدعم العمليات",
      "['b'] قائمة"
    ],
    "answer": 1,
    "explanation": "keys view تدعم عمليات شبيهة بالمجموعات مثل التقاطع."
  },
  {
    "id": "py-08-046",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "سيناريو: نسخت dict بـcopy ثم عدّلت قائمة قيمة داخلية فتغيّر الأصل. ما التفسير؟",
    "options": [
      "dict لا يقبل قيماً قائمة",
      "التعديل يغيّر المفاتيح",
      "النسخ سطحي والقائمة الداخلية مشتركة بين النسختين",
      "copy تنشئ نسخة عميقة دائماً"
    ],
    "answer": 2,
    "explanation": "shallow copy يشارك كائنات القيم الداخلية نفسها."
  },
  {
    "id": "py-08-047",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "كيف تنشئ قاموساً لكل مفتاح فيه قائمة مستقلة؟",
    "options": [
      "fromkeys بقائمة واحدة",
      "نسخ القاموس نفسه",
      "استخدام setdefault مرة واحدة للكل",
      "dict comprehension مثل {k: [] for k in keys}"
    ],
    "answer": 3,
    "explanation": "comprehension تنفّذ [] لكل مفتاح فتنشئ قوائم منفصلة."
  },
  {
    "id": "py-08-048",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "عند دمج ثلاثة قواميس بـ| ما القيمة الغالبة لمفتاح مكرر؟",
    "options": [
      "قيمة القاموس الأيمن الأقرب لنهاية التعبير",
      "قيمة الأول دائماً",
      "مجموع القيم",
      "خطأ تعارض"
    ],
    "answer": 0,
    "explanation": "الدمج يسير من اليسار لليمين واللاحق يستبدل السابق."
  },
  {
    "id": "py-08-049",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "ما ناتج dict comprehension بمفاتيح مكررة من بيانات؟",
    "options": [
      "تبقى القيمة الأولى",
      "تبقى القيمة الأخيرة لكل مفتاح مكرر",
      "تُحفظ كل القيم في قائمة تلقائياً",
      "يحدث خطأ تكرار"
    ],
    "answer": 1,
    "explanation": "إدراج مفتاح موجود يستبدل قيمته، فتغلب آخر قيمة."
  },
  {
    "id": "py-08-050",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "ماذا يحدث لترتيب مفتاح حُذف ثم أُعيد إدخاله في dict؟",
    "options": [
      "يبقى في البداية",
      "يُمنع إعادة إدخاله",
      "ينتقل إلى نهاية ترتيب الإدخال",
      "يعود لموضعه الأصلي"
    ],
    "answer": 2,
    "explanation": "الحذف يزيل موضعه، وإعادة الإدخال تُعدّ إدخالاً جديداً في النهاية."
  },
  {
    "id": "py-08-051",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "ما خطأ remove لعنصر غائب من set مقابل discard؟",
    "options": [
      "كلاهما يرفع KeyError",
      "discard ترفع وremove تمرّ",
      "كلاهما يعيد False",
      "remove ترفع KeyError وdiscard تمرّ بهدوء"
    ],
    "answer": 3,
    "explanation": "remove صارمة، وdiscard مصممة للحذف الآمن دون خطأ."
  },
  {
    "id": "py-08-052",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "ما الفرق بين <= و< لمجموعتين متساويتين؟",
    "options": [
      "<= تعيد True و< تعيد False لأنها جزئية صارمة",
      "كلاهما True",
      "كلاهما False",
      "< تعيد True و<= False"
    ],
    "answer": 0,
    "explanation": "الجزئية الصارمة proper subset تتطلب أن تكون أصغر فعلاً لا مساوية."
  },
  {
    "id": "py-08-053",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "ما محتوى الفرق المتماثل لثلاث مجموعات؟",
    "code": "print({1, 2} ^ {2, 3} ^ {3, 4})",
    "options": [
      "العناصر في الأولى فقط",
      "العناصر الموجودة في عدد فردي من المجموعات",
      "العناصر المشتركة بين الكل",
      "اتحاد الكل دون استثناء"
    ],
    "answer": 1,
    "explanation": "الفرق المتماثل المتسلسل يحتفظ بعناصر الظهور الفردي."
  },
  {
    "id": "py-08-054",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "لماذا لا يصح الاعتماد على ترتيب عرض set في الاختبارات؟",
    "options": [
      "لأنها تعكس ترتيب الإدخال دائماً",
      "لأن عرضها عشوائي في كل طباعة حتماً",
      "ترتيبها غير مضمون ويعتمد على hash والتنفيذ",
      "لأنها مرتبة أبجدياً دائماً"
    ],
    "answer": 2,
    "explanation": "set غير مرتبة تعاقدياً، بخلاف dict المضمون بترتيب الإدخال."
  },
  {
    "id": "py-08-055",
    "topic": "Sets and dictionaries",
    "difficulty": "hard",
    "question": "ما مشكلة عكس dict بقيم مكررة عبر {v: k for k, v in d.items()}؟",
    "options": [
      "ينعكس دون أي فقد دائماً",
      "يحدث خطأ تكرار",
      "تتحول القيم إلى قوائم تلقائياً",
      "تضيع مفاتيح لأن القيم المكررة تصبح مفتاحاً واحداً وتغلب الأخيرة"
    ],
    "answer": 3,
    "explanation": "المفاتيح في الناتج يجب أن تكون فريدة، فتكرار القيم يفقد بيانات."
  },
  {
    "id": "py-09-001",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما ناتج list comprehension التالية؟",
    "code": "[x * x for x in range(4)]",
    "options": [
      "[0, 1, 4, 9]",
      "[1, 4, 9, 16]",
      "[0, 1, 2, 3]",
      "[0, 2, 4, 6]"
    ],
    "answer": 0,
    "explanation": "range(4) يعطي 0 إلى 3، ويُربَّع كل عنصر فينتج [0, 1, 4, 9]."
  },
  {
    "id": "py-09-002",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما ناتج تصفية الأعداد الزوجية؟",
    "code": "[x for x in range(6) if x % 2 == 0]",
    "options": [
      "[2, 4, 6]",
      "[0, 2, 4]",
      "[1, 3, 5]",
      "[0, 2, 4, 6]"
    ],
    "answer": 1,
    "explanation": "شرط if يحتفظ فقط بالعناصر التي باقي قسمتها على 2 يساوي صفراً ضمن 0..5."
  },
  {
    "id": "py-09-003",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما ناتج set comprehension؟",
    "code": "{x % 3 for x in range(7)}",
    "options": [
      "{0, 1, 2, 3}",
      "[0, 1, 2, 0, 1, 2, 0]",
      "{0, 1, 2}",
      "{1, 2}"
    ],
    "answer": 2,
    "explanation": "البواقي تتكرر، لكن set يزيل التكرار فيبقى {0, 1, 2}."
  },
  {
    "id": "py-09-004",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما ناتج dict comprehension؟",
    "code": "{x: x * x for x in range(3)}",
    "options": [
      "{0: 1, 1: 2, 2: 3}",
      "[(0, 0), (1, 1), (2, 4)]",
      "{1: 1, 2: 4, 3: 9}",
      "{0: 0, 1: 1, 2: 4}"
    ],
    "answer": 3,
    "explanation": "كل x يصبح مفتاحاً وقيمته مربعه، من 0 إلى 2."
  },
  {
    "id": "py-09-005",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما نوع القيمة الناتجة؟",
    "code": "type((x for x in range(3))).__name__",
    "options": [
      "'generator'",
      "'list'",
      "'tuple'",
      "'range'"
    ],
    "answer": 0,
    "explanation": "الأقواس مع for تنشئ generator expression كسولاً لا قائمة."
  },
  {
    "id": "py-09-006",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما ناتج التحويل على حروف النص؟",
    "code": "[c.upper() for c in 'ab']",
    "options": [
      "'AB'",
      "['A', 'B']",
      "['a', 'b']",
      "[('A',), ('B',)]"
    ],
    "answer": 1,
    "explanation": "التكرار على النص يعطي حرفاً حرفاً، وupper يحوّل كلاً منهما، والناتج list."
  },
  {
    "id": "py-09-007",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما ناتج التعبير الشرطي داخل comprehension؟",
    "code": "['even' if x % 2 == 0 else 'odd' for x in range(3)]",
    "options": [
      "['even', 'even']",
      "['odd', 'even', 'odd']",
      "['even', 'odd', 'even']",
      "['even', 'odd']"
    ],
    "answer": 2,
    "explanation": "التعبير الشرطي قبل for يحوّل كل عنصر دون حذف أي عنصر."
  },
  {
    "id": "py-09-008",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما طول القائمة الناتجة؟",
    "code": "len([x for x in range(10) if x > 6])",
    "options": [
      "4",
      "6",
      "7",
      "3"
    ],
    "answer": 3,
    "explanation": "العناصر الأكبر من 6 ضمن 0..9 هي 7 و8 و9، أي ثلاثة."
  },
  {
    "id": "py-09-009",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ماذا يعطي التكرار على dict مباشرة داخل comprehension؟",
    "code": "[k for k in {'a': 1, 'b': 2}]",
    "options": [
      "['a', 'b']",
      "[1, 2]",
      "[('a', 1), ('b', 2)]",
      "['a', 1, 'b', 2]"
    ],
    "answer": 0,
    "explanation": "التكرار على dict يعطي مفاتيحه بترتيب إدخالها."
  },
  {
    "id": "py-09-010",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما ناتج استخراج القيم عبر items؟",
    "code": "[v for k, v in {'a': 1, 'b': 2}.items()]",
    "options": [
      "['a', 'b']",
      "[1, 2]",
      "[(1,), (2,)]",
      "{'a': 1, 'b': 2}"
    ],
    "answer": 1,
    "explanation": "items يعطي أزواج (مفتاح، قيمة) ويُفكَّك كل زوج فيؤخذ v فقط."
  },
  {
    "id": "py-09-011",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما ناتج استخدام خطوة في range داخل comprehension؟",
    "code": "[x for x in range(0, 10, 3)]",
    "options": [
      "[0, 3, 6]",
      "[3, 6, 9]",
      "[0, 3, 6, 9]",
      "[0, 3, 6, 9, 12]"
    ],
    "answer": 2,
    "explanation": "range يبدأ من 0 ويزيد 3 ويتوقف قبل 10."
  },
  {
    "id": "py-09-012",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما الفرق الجوهري بين if بعد for والتعبير الشرطي قبل for؟",
    "options": [
      "كلاهما يحذف العناصر دائماً",
      "التعبير الشرطي يوقف التكرار عند أول شرط خاطئ",
      "if بعد for تغيّر قيمة العنصر فقط",
      "if بعد for تُصفّي العناصر، والتعبير الشرطي يختار قيمة لكل عنصر"
    ],
    "answer": 3,
    "explanation": "التصفية تحذف عناصر من الناتج، بينما a if cond else b ينتج قيمة لكل عنصر مُدخل."
  },
  {
    "id": "py-09-013",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما ناتج حساب أطوال الكلمات دون تكرار؟",
    "code": "len({len(w) for w in ['a', 'bb', 'cc', 'ddd']})",
    "options": [
      "3",
      "4",
      "2",
      "6"
    ],
    "answer": 0,
    "explanation": "الأطوال هي 1 و2 و2 و3، وset يزيل التكرار فيبقى 3 قيم."
  },
  {
    "id": "py-09-014",
    "topic": "Comprehensions",
    "difficulty": "easy",
    "question": "ما ناتج dict comprehension عند تكرار المفاتيح؟",
    "code": "{x % 2: x for x in range(4)}",
    "options": [
      "{0: 0, 1: 1}",
      "{0: 2, 1: 3}",
      "{0: [0, 2], 1: [1, 3]}",
      "يحدث KeyError"
    ],
    "answer": 1,
    "explanation": "المفتاح المكرر يُستبدل بقيمة أحدث عنصر، فيفوز 2 للمفتاح 0 و3 للمفتاح 1."
  },
  {
    "id": "py-09-015",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما ترتيب الأزواج في nested comprehension بلا أقواس داخلية؟",
    "code": "[(x, y) for x in [1, 2] for y in [10, 20]]",
    "options": [
      "[(1, 10), (2, 10), (1, 20), (2, 20)]",
      "[(1, 10), (2, 20)]",
      "[(1, 10), (1, 20), (2, 10), (2, 20)]",
      "[(10, 1), (20, 1), (10, 2), (20, 2)]"
    ],
    "answer": 2,
    "explanation": "الحلقة الخارجية x تثبت بينما الداخلية y تدور كاملة، مثل حلقتين متداخلتين."
  },
  {
    "id": "py-09-016",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "كيف تُسطَّح قائمة قوائم بـ comprehension واحدة؟",
    "code": "rows = [[1, 2], [3]]\n[n for row in rows for n in row]",
    "options": [
      "[[1, 2], [3]]",
      "[(1, 2), (3,)]",
      "[3, 2, 1]",
      "[1, 2, 3]"
    ],
    "answer": 3,
    "explanation": "for الأولى تمر على الصفوف والثانية على عناصر كل صف بالترتيب."
  },
  {
    "id": "py-09-017",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما ناتج شرطين متتاليين في comprehension؟",
    "code": "[x for x in range(20) if x % 2 == 0 if x % 3 == 0]",
    "options": [
      "[0, 6, 12, 18]",
      "[0, 2, 3, 4, 6]",
      "[]",
      "[6, 12, 18]"
    ],
    "answer": 0,
    "explanation": "الشرطان يعملان كـ and، فيبقى ما يقبل القسمة على 2 و3 معاً بدءاً من 0."
  },
  {
    "id": "py-09-018",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "متى تُحسب قيم generator expression؟",
    "code": "g = (x * x for x in range(3))\nnext(g)",
    "options": [
      "كلها عند إنشاء g",
      "عند طلب كل قيمة بـ next أو التكرار، لا عند الإنشاء",
      "عند تعريف range فقط",
      "لا تُحسب أبداً"
    ],
    "answer": 1,
    "explanation": "generator كسول: الإنشاء لا ينفّذ التعبير، وnext يحسب القيمة التالية فقط."
  },
  {
    "id": "py-09-019",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما ناتج استهلاك generator مرتين؟",
    "code": "g = (x for x in [1, 2])\nprint(list(g), list(g))",
    "options": [
      "[1, 2] [1, 2]",
      "[] [1, 2]",
      "[1, 2] []",
      "يحدث RuntimeError"
    ],
    "answer": 2,
    "explanation": "generator iterator أحادي المرور؛ بعد استنفاده يعطي تسلسلاً فارغاً."
  },
  {
    "id": "py-09-020",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "لماذا يفضَّل generator expression مع any على قائمة كبيرة؟",
    "options": [
      "لأنه يرتّب العناصر تلقائياً",
      "لأنه يحوّل الناتج إلى set",
      "لأنه يتجاهل الشرط",
      "لأنه يتوقف عند أول قيمة صحيحة دون بناء قائمة كاملة"
    ],
    "answer": 3,
    "explanation": "any قصير الدائرة، والكسولية تعني عدم حساب بقية العناصر بعد أول True."
  },
  {
    "id": "py-09-021",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما الفرق العملي بين sum(x for x in data) و sum([x for x in data])؟",
    "options": [
      "الأول لا يبني قائمة وسيطة في الذاكرة",
      "الأول أسرع دائماً في كل الحالات حتماً",
      "الثاني لا يقرأ data",
      "لا فرق في استهلاك الذاكرة أبداً"
    ],
    "answer": 0,
    "explanation": "generator يمرّر القيم واحدة تلو الأخرى، بينما list comprehension يخزّنها كلها أولاً."
  },
  {
    "id": "py-09-022",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما ناتج walrus operator داخل comprehension؟",
    "code": "[y for x in [1, 2, 3] if (y := x * 2) > 2]",
    "options": [
      "[2, 4, 6]",
      "[4, 6]",
      "[1, 2, 3]",
      "[3]"
    ],
    "answer": 1,
    "explanation": "y يحسب ضعف x ويُستخدم في الشرط والناتج، فيبقى 4 و6 فقط."
  },
  {
    "id": "py-09-023",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ماذا يحدث لمتغير الحلقة x بعد list comprehension في Python 3؟",
    "code": "x = 99\n[x for x in range(3)]\nprint(x)",
    "options": [
      "2",
      "0",
      "99",
      "NameError"
    ],
    "answer": 2,
    "explanation": "comprehension لها نطاقها الخاص في Python 3 فلا تسرّب x إلى الخارج."
  },
  {
    "id": "py-09-024",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما ناتج تصفية dict حسب القيمة؟",
    "code": "d = {'a': 1, 'b': 5, 'c': 3}\n{k: v for k, v in d.items() if v >= 3}",
    "options": [
      "{'a': 1}",
      "{'b': 5}",
      "{'a': 1, 'b': 5, 'c': 3}",
      "{'b': 5, 'c': 3}"
    ],
    "answer": 3,
    "explanation": "الشرط يحتفظ بالأزواج التي قيمتها 3 فأكثر مع الحفاظ على الترتيب."
  },
  {
    "id": "py-09-025",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما ناتج تبديل صفوف مصفوفة وأعمدتها (transpose)؟",
    "code": "m = [[1, 2], [3, 4]]\n[[row[i] for row in m] for i in range(2)]",
    "options": [
      "[[1, 3], [2, 4]]",
      "[[1, 2], [3, 4]]",
      "[[4, 3], [2, 1]]",
      "[1, 3, 2, 4]"
    ],
    "answer": 0,
    "explanation": "comprehension الخارجية تختار العمود i والداخلية تجمعه من كل صف."
  },
  {
    "id": "py-09-026",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما ناتج التعبير الشرطي المتسلسل؟",
    "code": "['neg' if x < 0 else 'zero' if x == 0 else 'pos' for x in [-1, 0, 2]]",
    "options": [
      "['pos', 'zero', 'neg']",
      "['neg', 'zero', 'pos']",
      "['neg', 'pos']",
      "['zero', 'zero', 'zero']"
    ],
    "answer": 1,
    "explanation": "يُقيَّم الشرط الأول ثم الثاني، فيأخذ كل عدد تصنيفه الصحيح."
  },
  {
    "id": "py-09-027",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما ناتج enumerate مع بداية 1؟",
    "code": "[(i, c) for i, c in enumerate('ab', 1)]",
    "options": [
      "[(0, 'a'), (1, 'b')]",
      "[('a', 1), ('b', 2)]",
      "[(1, 'a'), (2, 'b')]",
      "['1a', '2b']"
    ],
    "answer": 2,
    "explanation": "enumerate يبدأ العد من القيمة المعطاة ويعطي (index, item)."
  },
  {
    "id": "py-09-028",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما ناتج دمج قائمتين بـ zip داخل comprehension؟",
    "code": "[a + b for a, b in zip([1, 2, 3], [10, 20])]",
    "options": [
      "[11, 22, 3]",
      "[11, 22, 30]",
      "يحدث ValueError",
      "[11, 22]"
    ],
    "answer": 3,
    "explanation": "zip يتوقف عند أقصر تسلسل، فلا يُعالج العنصر 3 الزائد."
  },
  {
    "id": "py-09-029",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما ناتج set comprehension مع تحويل وتصفية؟",
    "code": "{x * 10 for x in range(5) if x % 2}",
    "options": [
      "{10, 30}",
      "{0, 20, 40}",
      "{10, 30, 50}",
      "[10, 30]"
    ],
    "answer": 0,
    "explanation": "الشرط يبقي الفردي 1 و3، ثم يُضرب كل منهما في 10."
  },
  {
    "id": "py-09-030",
    "topic": "Comprehensions",
    "difficulty": "medium",
    "question": "ما ناتج join مع generator expression؟",
    "code": "','.join(str(x) for x in range(3))",
    "options": [
      "'012'",
      "'0,1,2'",
      "'[0, 1, 2]'",
      "يحدث TypeError"
    ],
    "answer": 1,
    "explanation": "join يقبل iterable من النصوص، وstr يحوّل كل رقم قبل الربط بفاصلة."
  },
  {
    "id": "py-09-031",
    "topic": "Comprehensions",
    "difficulty": "hard",
    "question": "ما ناتج استدعاء closures منشأة داخل comprehension؟",
    "code": "fns = [lambda: x for x in range(3)]\n[f() for f in fns]",
    "options": [
      "[0, 1, 2]",
      "[0, 0, 0]",
      "[2, 2, 2]",
      "NameError"
    ],
    "answer": 2,
    "explanation": "كل lambda تلتقط المتغير x نفسه لا قيمته لحظة الإنشاء، وبعد الحلقة قيمته 2."
  },
  {
    "id": "py-09-032",
    "topic": "Comprehensions",
    "difficulty": "hard",
    "question": "كيف يُصلَح التقاط القيمة المتأخر في closures داخل comprehension؟",
    "options": [
      "[lambda: x + 0 for x in range(3)]",
      "استخدام set comprehension بدل list",
      "تسمية المتغير باسم آخر فقط",
      "[lambda x=x: x for x in range(3)]"
    ],
    "answer": 3,
    "explanation": "القيمة الافتراضية x=x تُقيَّم عند إنشاء كل lambda فتُحفظ نسخة مستقلة."
  },
  {
    "id": "py-09-033",
    "topic": "Comprehensions",
    "difficulty": "hard",
    "question": "ما ناتج nested comprehension يعتمد فيها الداخلي على الخارجي؟",
    "code": "[[y for y in range(x)] for x in range(3)]",
    "options": [
      "[[], [0], [0, 1]]",
      "[[0], [0, 1], [0, 1, 2]]",
      "[[], [1], [1, 2]]",
      "[0, 0, 1]"
    ],
    "answer": 0,
    "explanation": "لكل x تُبنى قائمة range(x)، فتكون فارغة عند 0 وتكبر تدريجياً."
  },
  {
    "id": "py-09-034",
    "topic": "Comprehensions",
    "difficulty": "hard",
    "question": "متى تُطبع كلمة call في هذا الكود؟",
    "code": "def f(x):\n    print('call', x)\n    return x\ng = (f(x) for x in [1, 2])\nnext(g)",
    "options": [
      "عند إنشاء g مرتين",
      "عند next(g) فقط، لا عند إنشاء g",
      "عند تعريف f",
      "لا تُطبع أبداً"
    ],
    "answer": 1,
    "explanation": "كسولية generator تؤجل تنفيذ f حتى يُطلب العنصر الأول فعلياً."
  },
  {
    "id": "py-09-035",
    "topic": "Comprehensions",
    "difficulty": "hard",
    "question": "ما ناتج تداخل for وif بالتناوب؟",
    "code": "[(x, y) for x in range(3) if x != 1 for y in range(2) if y != 0]",
    "options": [
      "[(0, 0), (0, 1), (2, 0), (2, 1)]",
      "[(1, 1)]",
      "[(0, 1), (2, 1)]",
      "[(0, 1), (1, 1), (2, 1)]"
    ],
    "answer": 2,
    "explanation": "يُصفّى x قبل الحلقة الداخلية ويُصفّى y بعدها، فيبقى زوجان فقط."
  },
  {
    "id": "py-09-036",
    "topic": "Comprehensions",
    "difficulty": "hard",
    "question": "ما ترتيب المفاتيح وقيمها عند تكرار مفتاح في dict comprehension؟",
    "code": "{k: v for k, v in [('a', 1), ('b', 2), ('a', 3)]}",
    "options": [
      "{'b': 2, 'a': 3} بترتيب b ثم a",
      "{'a': 1, 'b': 2}",
      "يحدث KeyError",
      "{'a': 3, 'b': 2} بترتيب a ثم b"
    ],
    "answer": 3,
    "explanation": "إعادة تعيين مفتاح موجود تحدّث قيمته دون تغيير موضعه الأصلي في الترتيب."
  },
  {
    "id": "py-09-037",
    "topic": "Comprehensions",
    "difficulty": "hard",
    "question": "ما قيمة y بعد walrus داخل comprehension؟",
    "code": "[y := x * 2 for x in range(3)]\nprint(y)",
    "options": [
      "4",
      "NameError",
      "2",
      "6"
    ],
    "answer": 0,
    "explanation": "وفق PEP 572 يرتبط هدف walrus داخل comprehension بالنطاق المحيط، فيحتفظ بآخر قيمة 4."
  },
  {
    "id": "py-09-038",
    "topic": "Comprehensions",
    "difficulty": "hard",
    "question": "ما حالة iterator بعد comprehension توقفت بشرط تصفية؟",
    "code": "it = iter([1, 2, 3])\nprint([x for x in it if x < 3], list(it))",
    "options": [
      "[1, 2] [3]",
      "[1, 2] []",
      "[1, 2, 3] []",
      "[] [1, 2, 3]"
    ],
    "answer": 1,
    "explanation": "comprehension تستهلك iterator كاملاً لفحص كل عنصر، حتى المرفوض 3، فلا يبقى شيء."
  },
  {
    "id": "py-09-039",
    "topic": "Comprehensions",
    "difficulty": "hard",
    "question": "متى يحدث ZeroDivisionError هنا؟",
    "code": "g = (1 / x for x in [1, 0])\nnext(g)",
    "options": [
      "عند إنشاء g مباشرة",
      "عند أول next",
      "عند طلب العنصر الثاني من g",
      "لا يحدث أبداً"
    ],
    "answer": 2,
    "explanation": "القسمة على صفر لا تُقيَّم عند الإنشاء ولا عند العنصر الأول، بل عند الثاني."
  },
  {
    "id": "py-09-040",
    "topic": "Comprehensions",
    "difficulty": "hard",
    "question": "لديك تدفق ضخم من الأرقام وتريد مجموعه مرة واحدة فقط. ما الاختيار الأنسب؟",
    "options": [
      "بناء list كاملة ثم sum عليها",
      "set comprehension ثم sum",
      "dict comprehension بالمفاتيح والقيم",
      "sum(x for x in stream) بـ generator expression"
    ],
    "answer": 3,
    "explanation": "المجموع عملية مرور واحد، والgenerator يتجنب تخزين التدفق كله في الذاكرة."
  },
  {
    "id": "py-10-001",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ما ناتج استخدام دالة من وحدة math؟",
    "code": "import math\nmath.sqrt(16)",
    "options": [
      "4.0",
      "4",
      "16.0",
      "يحدث AttributeError"
    ],
    "answer": 0,
    "explanation": "sqrt يعيد الجذر التربيعي كعدد عشري float."
  },
  {
    "id": "py-10-002",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ماذا يفعل from math import sqrt؟",
    "options": [
      "يستورد كل دوال math بأسمائها",
      "يربط اسم sqrt مباشرة في النطاق الحالي",
      "ينسخ ملف math إلى المشروع",
      "يحوّل sqrt إلى متغير نصي"
    ],
    "answer": 1,
    "explanation": "الاستيراد من الوحدة يجلب الاسم المحدد فقط لاستخدامه دون بادئة."
  },
  {
    "id": "py-10-003",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ما دور as في import numpy as np؟",
    "options": [
      "إعادة تسمية ملف الوحدة على القرص",
      "استيراد نسخة قديمة من الوحدة",
      "إعطاء الوحدة اسماً بديلاً محلياً np",
      "منع تنفيذ الوحدة"
    ],
    "answer": 2,
    "explanation": "as يربط الوحدة المستوردة باسم مستعار داخل الكود الحالي فقط."
  },
  {
    "id": "py-10-004",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ما تعريف module في Python؟",
    "options": [
      "مجلد يحتوي صوراً فقط",
      "دالة داخل class",
      "ملف إعدادات JSON حصراً",
      "ملف .py يحتوي تعريفات وكوداً قابلاً للاستيراد"
    ],
    "answer": 3,
    "explanation": "أي ملف Python يمكن استيراده كوحدة بأسمائه المعرفة فيه."
  },
  {
    "id": "py-10-005",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ما package في Python؟",
    "options": [
      "مجلد يحتوي وحدات ويمكن استيراده كحزمة",
      "ملف مضغوط zip فقط",
      "دالة مدمجة",
      "نوع من القوائم"
    ],
    "answer": 0,
    "explanation": "الحزمة تنظّم وحدات متعددة تحت اسم واحد هرمي."
  },
  {
    "id": "py-10-006",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ما فائدة if __name__ == '__main__': ؟",
    "options": [
      "منع استيراد الوحدة نهائياً",
      "تشغيل كود البدء عند تنفيذ الملف مباشرة لا عند استيراده",
      "تسريع الاستيراد",
      "تعريف دالة main تلقائياً"
    ],
    "answer": 1,
    "explanation": "عند الاستيراد تختلف قيمة __name__ فلا يعمل كود التشغيل المباشر."
  },
  {
    "id": "py-10-007",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ما قيمة __name__ داخل وحدة مستوردة اسمها utils؟",
    "options": [
      "'__main__'",
      "'__init__'",
      "'utils'",
      "None"
    ],
    "answer": 2,
    "explanation": "عند الاستيراد تأخذ __name__ اسم الوحدة المؤهل."
  },
  {
    "id": "py-10-008",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ماذا تعيد dir(module)؟",
    "options": [
      "مسار ملف الوحدة",
      "حجم الوحدة بالبايت",
      "قائمة الوحدات المستوردة في النظام",
      "قائمة أسماء السمات المعرفة في الوحدة"
    ],
    "answer": 3,
    "explanation": "dir تسرد الأسماء المتاحة في نطاق الوحدة."
  },
  {
    "id": "py-10-009",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ما الفرق بين standard library ومكتبة خارجية؟",
    "options": [
      "الأولى تأتي مع Python والثانية تُثبَّت عادة بـ pip",
      "الأولى أبطأ دائماً",
      "الثانية لا يمكن استيرادها",
      "لا فرق إطلاقاً"
    ],
    "answer": 0,
    "explanation": "وحدات مثل math وjson مدمجة، بينما requests مثلاً تُثبَّت خارجياً."
  },
  {
    "id": "py-10-010",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "أين يبحث Python عن الوحدات عند الاستيراد؟",
    "options": [
      "في مجلد التنزيلات فقط",
      "في مسارات sys.path بالترتيب",
      "داخل ملف الكود الحالي فقط",
      "في سجل النظام"
    ],
    "answer": 1,
    "explanation": "sys.path قائمة مجلدات يفحصها نظام الاستيراد تباعاً."
  },
  {
    "id": "py-10-011",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ماذا يستورد from module import * افتراضياً؟",
    "options": [
      "كل الأسماء بما فيها _private حتماً",
      "الدوال فقط دون المتغيرات",
      "الأسماء العامة غير المبدوءة بشرطة سفلية ما لم توجد __all__",
      "لا شيء"
    ],
    "answer": 2,
    "explanation": "الاستيراد النجمي يتجنب الأسماء المبدوءة بـ _ ما لم تُذكر في __all__."
  },
  {
    "id": "py-10-012",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ما circular import؟",
    "options": [
      "استيراد الوحدة نفسها مرتين",
      "استيراد داخل حلقة",
      "استيراد من الإنترنت",
      "وحدتان تستورد كل منهما الأخرى أثناء التهيئة"
    ],
    "answer": 3,
    "explanation": "الاعتماد الدائري قد يترك وحدة مهيأة جزئياً عند طلب أسمائها."
  },
  {
    "id": "py-10-013",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ماذا تعني النقطة في from . import helpers داخل حزمة؟",
    "options": [
      "الحزمة الحالية نفسها (relative import)",
      "المجلد الأب للنظام",
      "نهاية الجملة",
      "وحدة مخفية"
    ],
    "answer": 0,
    "explanation": "النقطة الواحدة تشير إلى الحزمة التي تنتمي إليها الوحدة الحالية."
  },
  {
    "id": "py-10-014",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ما absolute import؟",
    "options": [
      "استيراد من مجلد النظام فقط",
      "استيراد بالمسار الكامل من جذر الحزمة مثل import pkg.sub",
      "استيراد دون تنفيذ أي كود",
      "استيراد ملف نصي"
    ],
    "answer": 1,
    "explanation": "المسار المطلق يبدأ من اسم الحزمة الأعلى دون نقاط نسبية."
  },
  {
    "id": "py-10-015",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "كيف تُعاد تهيئة وحدة معدّلة أثناء جلسة تفاعلية؟",
    "options": [
      "import module مرتين",
      "del module ثم استخدامها",
      "importlib.reload(module)",
      "module.restart()"
    ],
    "answer": 2,
    "explanation": "reload يعيد تنفيذ كود الوحدة في كائن الوحدة نفسه."
  },
  {
    "id": "py-10-016",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "كم مرة يُنفَّذ كود وحدة مستوردة في عملية واحدة عادة؟",
    "options": [
      "مرة عند كل import",
      "مرتين دائماً",
      "لا يُنفَّذ أبداً",
      "مرة واحدة ثم تُستخدم النسخة المخزنة في sys.modules"
    ],
    "answer": 3,
    "explanation": "نظام الاستيراد يخزّن الوحدة بعد أول تحميل ويعيد الكائن نفسه."
  },
  {
    "id": "py-10-017",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ما دور __all__ في وحدة؟",
    "options": [
      "تحديد الأسماء التي يصدّرها import *",
      "منع الاستيراد العادي",
      "تسمية الوحدة",
      "حذف الأسماء الخاصة من الذاكرة"
    ],
    "answer": 0,
    "explanation": "__all__ قائمة الأسماء العامة المقصودة للتصدير النجمي."
  },
  {
    "id": "py-10-018",
    "topic": "Modules, packages and imports",
    "difficulty": "easy",
    "question": "ما ناتج استيراد اسم غير موجود من وحدة؟",
    "code": "from math import cube_root_xyz",
    "options": [
      "NameError",
      "ImportError",
      "AttributeError فقط عند الاستدعاء",
      "ينشأ الاسم بقيمة None"
    ],
    "answer": 1,
    "explanation": "طلب اسم غير معرف في الوحدة يفشل وقت الاستيراد بـ ImportError."
  },
  {
    "id": "py-10-019",
    "topic": "Modules, packages and imports",
    "difficulty": "medium",
    "question": "ما namespace package؟",
    "options": [
      "حزمة سرية لا تُستورد",
      "وحدة بلا دوال",
      "حزمة بلا __init__.py تُدمج أجزاؤها من مسارات sys.path",
      "ملف __init__ فارغ"
    ],
    "answer": 2,
    "explanation": "منذ Python 3.3 يمكن للحزمة أن توجد دون __init__.py وتتوزع على مجلدات."
  },
  {
    "id": "py-10-020",
    "topic": "Modules, packages and imports",
    "difficulty": "medium",
    "question": "سمّيت ملفك math.py بجانب سكربتك واستوردت math. ما الخطر؟",
    "options": [
      "يُحذف ملف المكتبة القياسية",
      "يتحول ملفك إلى حزمة",
      "لا خطر لأن القياسية لها أولوية مطلقة",
      "قد يُستورد ملفك المحلي بدل وحدة المكتبة القياسية"
    ],
    "answer": 3,
    "explanation": "مجلد السكربت يسبق المكتبة القياسية في sys.path فيحجب الاسم نفسه."
  },
  {
    "id": "py-10-021",
    "topic": "Modules, packages and imports",
    "difficulty": "medium",
    "question": "ما الفرق بين import pkg.sub و from pkg import sub؟",
    "options": [
      "الأول يربط اسم pkg والثاني يربط sub مباشرة",
      "الأول لا ينفّذ pkg",
      "الثاني يستورد كل وحدات pkg",
      "لا فرق في الاسم المرتبط"
    ],
    "answer": 0,
    "explanation": "في الحالتين تُحمَّل الحزمة والوحدة الفرعية، ويختلف الاسم المتاح محلياً."
  },
  {
    "id": "py-10-022",
    "topic": "Modules, packages and imports",
    "difficulty": "medium",
    "question": "لماذا تضع بعض الحزم import في __init__.py مثل from .core import run؟",
    "options": [
      "لمنع الوصول إلى core",
      "لإعادة تصدير واجهة عامة مختصرة من مستوى الحزمة",
      "لتحويل الحزمة إلى ملف تنفيذي",
      "لإخفاء الأخطاء"
    ],
    "answer": 1,
    "explanation": "يصبح بإمكان المستخدم كتابة from pkg import run بدل المسار العميق."
  },
  {
    "id": "py-10-023",
    "topic": "Modules, packages and imports",
    "difficulty": "medium",
    "question": "متى يكون الاستيراد داخل دالة مبرراً؟",
    "options": [
      "دائماً لأنه أسرع",
      "لإخفاء الكود عن المراجعين",
      "لتبعية اختيارية أو كسر اعتماد دائري أو تأجيل كلفة تحميل",
      "عند استيراد math فقط"
    ],
    "answer": 2,
    "explanation": "الاستيراد المحلي يؤجل التحميل حتى الحاجة الفعلية للدالة."
  },
  {
    "id": "py-10-024",
    "topic": "Modules, packages and imports",
    "difficulty": "medium",
    "question": "كيف تستورد وحدة باسم يأتي من متغير نصي؟",
    "options": [
      "import name",
      "exec('import') دون حذر",
      "__import__ بلا وسائط",
      "importlib.import_module(name)"
    ],
    "answer": 3,
    "explanation": "import_module مصمم للاستيراد الديناميكي بالاسم النصي."
  },
  {
    "id": "py-10-025",
    "topic": "Modules, packages and imports",
    "difficulty": "medium",
    "question": "ما خطأ تنفيذ from . import x في سكربت يُشغَّل مباشرة؟",
    "options": [
      "ImportError: attempted relative import with no known parent package",
      "SyntaxError",
      "يعمل دائماً",
      "ModuleNotFoundError عن x فقط"
    ],
    "answer": 0,
    "explanation": "السكربت المباشر ليس جزءاً من حزمة فلا سياق نسبياً له."
  },
  {
    "id": "py-10-026",
    "topic": "Modules, packages and imports",
    "difficulty": "medium",
    "question": "ماذا تعطي module.__file__ غالباً؟",
    "options": [
      "محتوى الوحدة كنص",
      "مسار ملف الوحدة على القرص",
      "اسم الدالة الحالية",
      "تاريخ إنشاء الوحدة"
    ],
    "answer": 1,
    "explanation": "__file__ يساعد على معرفة موقع الوحدة المحملة فعلياً."
  },
  {
    "id": "py-10-027",
    "topic": "Modules, packages and imports",
    "difficulty": "medium",
    "question": "ما ميزة التشغيل بـ python -m pkg.tool على python pkg/tool.py؟",
    "options": [
      "يمنع تنفيذ أي كود",
      "يلغي الحاجة إلى __init__ دائماً",
      "يحفظ سياق الحزمة فتعمل الاستيرادات النسبية و__name__ تصبح __main__",
      "يحوّل الوحدة إلى مكتبة خارجية"
    ],
    "answer": 2,
    "explanation": "وضع -m يشغّل الوحدة ضمن حزمتها مع بقائها نقطة دخول."
  },
  {
    "id": "py-10-028",
    "topic": "Modules, packages and imports",
    "difficulty": "medium",
    "question": "ماذا يحدث لاسم مستورد بـ from x import value إذا أُعيد تعيين x.value لاحقاً؟",
    "code": "# x.py: value = 1\nfrom x import value\nimport x\nx.value = 2\nprint(value)",
    "options": [
      "2",
      "NameError",
      "None",
      "1"
    ],
    "answer": 3,
    "explanation": "from يربط الاسم المحلي بالكائن وقت الاستيراد، وإعادة التعيين في x لا تغيّر الربط المحلي."
  },
  {
    "id": "py-10-029",
    "topic": "Modules, packages and imports",
    "difficulty": "medium",
    "question": "لماذا يُنصح بتجنب كود تنفيذي ثقيل في أعلى الوحدة؟",
    "options": [
      "لأنه يعمل عند كل استيراد أول ويسبب آثاراً جانبية غير متوقعة",
      "لأن Python يتجاهل أعلى الملف",
      "لأنه يمنع تعريف الدوال",
      "لأنه يحوّل الوحدة إلى حزمة"
    ],
    "answer": 0,
    "explanation": "الاستيراد يجب أن يكون خفيفاً؛ كود التشغيل يوضع تحت حارس __main__."
  },
  {
    "id": "py-10-030",
    "topic": "Modules, packages and imports",
    "difficulty": "hard",
    "question": "وحدتان تستوردان بعضهما وتطلب إحداهما اسماً لم يُعرَّف بعد في الأخرى. ما الخطأ المرجح؟",
    "options": [
      "RecursionError حتماً",
      "ImportError عن اسم من وحدة مهيأة جزئياً (partially initialized)",
      "SyntaxError",
      "لا خطأ لأن Python يؤجل كل شيء"
    ],
    "answer": 1,
    "explanation": "عند الدوران تكون الوحدة الأولى في sys.modules لكن أسماءها لم تكتمل بعد."
  },
  {
    "id": "py-10-031",
    "topic": "Modules, packages and imports",
    "difficulty": "hard",
    "question": "ما ناتج مقارنة وحدة مستوردة باسمين؟",
    "code": "import math as a\nimport math as b\nprint(a is b)",
    "options": [
      "False",
      "يحدث ImportError",
      "True",
      "يعتمد على نظام التشغيل"
    ],
    "answer": 2,
    "explanation": "التخزين في sys.modules يجعل الاستيرادين يشيران إلى كائن الوحدة نفسه."
  },
  {
    "id": "py-10-032",
    "topic": "Modules, packages and imports",
    "difficulty": "hard",
    "question": "وحدة فيها import os و_secret=1 وpublic=2 وبلا __all__. ماذا يجلب import * منها؟",
    "options": [
      "public فقط حتماً",
      "_secret وpublic دون os",
      "لا شيء",
      "os وpublic دون _secret"
    ],
    "answer": 3,
    "explanation": "بلا __all__ يجلب الاستيراد النجمي كل اسم عام في نطاق الوحدة بما فيه المستورد."
  },
  {
    "id": "py-10-033",
    "topic": "Modules, packages and imports",
    "difficulty": "hard",
    "question": "لماذا يفشل relative import عند تشغيل ملف داخل حزمة كسكربت مباشر وينجح مع -m؟",
    "options": [
      "لأن -m يمنح الوحدة __package__ صحيحاً بينما السكربت المباشر بلا حزمة أب",
      "لأن -m يتجاهل النقاط",
      "لأن السكربت لا يقرأ الملفات المجاورة",
      "لأن __init__ يُحذف مع -m"
    ],
    "answer": 0,
    "explanation": "الاستيراد النسبي يحتاج سياق حزمة يوفره وضع التشغيل كوحدة."
  },
  {
    "id": "py-10-034",
    "topic": "Modules, packages and imports",
    "difficulty": "hard",
    "question": "كيف تعمل namespace package موزعة على مجلدين في sys.path؟",
    "options": [
      "يفوز المجلد الأول ويُلغى الثاني",
      "تُدمج أجزاؤها في حزمة واحدة تبحث عن وحداتها في كلا المجلدين",
      "تحدث نسختان منفصلتان بنفس الاسم",
      "يجب نسخ الملفات يدوياً"
    ],
    "answer": 1,
    "explanation": "أجزاء الحزمة الاسمية تُجمع عبر المسارات دون __init__.py."
  },
  {
    "id": "py-10-035",
    "topic": "Modules, packages and imports",
    "difficulty": "hard",
    "question": "ما فائدة تعريف __getattr__ على مستوى حزمة في __init__.py (PEP 562)؟",
    "options": [
      "منع أي استيراد",
      "تحويل الحزمة إلى class",
      "تحميل وحدات فرعية أو أسماء كسولاً عند أول وصول إليها",
      "إخفاء __all__"
    ],
    "answer": 2,
    "explanation": "module-level __getattr__ يُستدعى للأسماء غير الموجودة فيتيح التصدير الكسول."
  },
  {
    "id": "py-11-001",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ما الوضع الافتراضي لدالة open؟",
    "code": "open('data.txt')",
    "options": [
      "كتابة 'w'",
      "إلحاق 'a'",
      "قراءة ثنائية 'rb'",
      "قراءة نصية 'r'"
    ],
    "answer": 3,
    "explanation": "دون mode تفتح open الملف للقراءة النصية."
  },
  {
    "id": "py-11-002",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ماذا يفعل وضع 'w' بملف موجود؟",
    "options": [
      "يفرّغ محتواه (truncate) ثم يكتب من البداية",
      "يضيف في النهاية",
      "يرفض الفتح",
      "يقرأ فقط"
    ],
    "answer": 0,
    "explanation": "'w' ينشئ الملف إن غاب ويقطع محتواه إن وُجد."
  },
  {
    "id": "py-11-003",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ماذا يفعل وضع 'a'؟",
    "options": [
      "يفرّغ الملف",
      "يكتب في نهاية الملف وينشئه إن لم يوجد",
      "يقرأ من النهاية فقط",
      "يفشل إن لم يوجد الملف"
    ],
    "answer": 1,
    "explanation": "append يحافظ على المحتوى ويضيف بعده."
  },
  {
    "id": "py-11-004",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ما شرط وضع 'r+'؟",
    "options": [
      "ينشئ ملفاً جديداً دائماً",
      "يفرّغ الملف عند الفتح",
      "الملف يجب أن يوجد، ويتيح القراءة والكتابة دون تفريغ",
      "للكتابة الثنائية فقط"
    ],
    "answer": 2,
    "explanation": "r+ لا ينشئ ولا يقطع، بخلاف w+."
  },
  {
    "id": "py-11-005",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "لماذا نستخدم with open(...) as f؟",
    "options": [
      "لتسريع القراءة دائماً",
      "لمنع الأخطاء كلها",
      "لتحويل الملف إلى list",
      "لضمان إغلاق الملف حتى عند حدوث استثناء"
    ],
    "answer": 3,
    "explanation": "context manager يستدعي الإغلاق عند الخروج من الكتلة بأي طريقة."
  },
  {
    "id": "py-11-006",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ما الفرق بين read() وreadlines()؟",
    "options": [
      "الأولى تعيد النص كله والثانية قائمة أسطر",
      "الأولى تعيد سطراً واحداً",
      "الثانية تعيد bytes دائماً",
      "لا فرق"
    ],
    "answer": 0,
    "explanation": "read بلا وسيط تقرأ الباقي كله، وreadlines تقسّمه أسطراً."
  },
  {
    "id": "py-11-007",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ماذا تعيد f.write('abc')؟",
    "options": [
      "النص المكتوب نفسه",
      "عدد الأحرف المكتوبة 3",
      "None دائماً",
      "موضع المؤشر قبل الكتابة"
    ],
    "answer": 1,
    "explanation": "write تعيد عدد الأحرف (أو البايتات في الوضع الثنائي) المكتوبة."
  },
  {
    "id": "py-11-008",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "لماذا نحدد encoding='utf-8' صراحة لملف عربي؟",
    "options": [
      "لأن utf-8 أسرع دائماً",
      "لمنع إغلاق الملف",
      "لأن الترميز الافتراضي يعتمد على النظام وقد يختلف",
      "لتحويل النص إلى bytes في الذاكرة"
    ],
    "answer": 2,
    "explanation": "التحديد الصريح يجعل القراءة والكتابة متسقتين عبر الأجهزة."
  },
  {
    "id": "py-11-009",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ماذا تعيد القراءة من ملف مفتوح بـ 'rb'؟",
    "options": [
      "str مفكوكة بـ utf-8",
      "قائمة أعداد حتماً",
      "bytearray دائماً",
      "bytes دون فك ترميز"
    ],
    "answer": 3,
    "explanation": "الوضع الثنائي يتعامل مع البايتات الخام ولا يقبل encoding."
  },
  {
    "id": "py-11-010",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ماذا يحدث لنهايات الأسطر في الوضع النصي عند القراءة؟",
    "options": [
      "تُترجم إلى \\n مهما كانت صيغتها على القرص",
      "تُحذف نهائياً",
      "تبقى \\r\\n دائماً في كل الأنظمة",
      "تتحول إلى مسافات"
    ],
    "answer": 0,
    "explanation": "universal newlines يوحّد نهايات الأسطر إلى \\n عند القراءة."
  },
  {
    "id": "py-11-011",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ماذا تفعل Path('a.txt').read_text(encoding='utf-8')؟",
    "options": [
      "تعيد كائن ملف مفتوحاً",
      "تفتح الملف وتقرأ نصه وتغلقه وتعيد str",
      "تنشئ الملف فارغاً",
      "تقرأ أول سطر فقط"
    ],
    "answer": 1,
    "explanation": "read_text اختصار آمن للقراءة الكاملة مع الإغلاق."
  },
  {
    "id": "py-11-012",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ما ناتج عامل / مع pathlib؟",
    "code": "from pathlib import Path\nPath('data') / 'file.txt'",
    "options": [
      "نص 'datafile.txt'",
      "قسمة عددية",
      "Path('data/file.txt') بحسب نظام التشغيل",
      "يحدث TypeError"
    ],
    "answer": 2,
    "explanation": "عامل / في Path يضم أجزاء المسار بطريقة محمولة."
  },
  {
    "id": "py-11-013",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ما وظيفة f.seek(0)؟",
    "options": [
      "حذف الملف",
      "إغلاق الملف",
      "قراءة أول حرف",
      "إعادة مؤشر القراءة/الكتابة إلى بداية الملف"
    ],
    "answer": 3,
    "explanation": "seek ينقل موضع المؤشر إلى الإزاحة المطلوبة."
  },
  {
    "id": "py-11-014",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "لماذا التكرار for line in f أفضل لملف نصي ضخم؟",
    "options": [
      "يقرأ سطراً سطراً دون تحميل الملف كله في الذاكرة",
      "يرتّب الأسطر",
      "يمنع أخطاء الترميز",
      "يقرأ الملف مرتين"
    ],
    "answer": 0,
    "explanation": "التكرار على الملف كسول ويستهلك ذاكرة بقدر سطر واحد تقريباً."
  },
  {
    "id": "py-11-015",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ماذا يفعل f.close() ضمناً قبل الإغلاق؟",
    "options": [
      "يحذف المحتوى",
      "يفرّغ المخزن المؤقت (flush) إلى القرص",
      "يعيد المؤشر للبداية",
      "يفك الترميز"
    ],
    "answer": 1,
    "explanation": "الإغلاق يكتب البيانات المعلّقة في buffer قبل تحرير الملف."
  },
  {
    "id": "py-11-016",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ما الخطأ عند فتح ملف غير موجود بوضع 'r'؟",
    "options": [
      "ValueError",
      "KeyError",
      "FileNotFoundError",
      "لا خطأ وينشأ فارغاً"
    ],
    "answer": 2,
    "explanation": "القراءة تتطلب وجود الملف، فيُرفع استثناء فرعي من OSError."
  },
  {
    "id": "py-11-017",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ماذا يفعل وضع 'x'؟",
    "options": [
      "يفرّغ الموجود",
      "يفتح للقراءة فقط",
      "يلحق بالنهاية",
      "ينشئ ملفاً جديداً ويفشل بـ FileExistsError إن وُجد"
    ],
    "answer": 3,
    "explanation": "x للخلق الحصري الآمن دون الكتابة فوق ملف قائم."
  },
  {
    "id": "py-11-018",
    "topic": "File handling and context managers",
    "difficulty": "easy",
    "question": "ماذا تعيد f.tell()؟",
    "options": [
      "الموضع الحالي للمؤشر داخل الملف",
      "حجم الملف الكلي دائماً",
      "عدد الأسطر",
      "اسم الملف"
    ],
    "answer": 0,
    "explanation": "tell يخبرك أين يقف مؤشر القراءة/الكتابة الآن."
  },
  {
    "id": "py-11-019",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "ما البروتوكول الذي يجعل كائناً صالحاً لـ with؟",
    "options": [
      "تعريف __iter__ فقط",
      "تعريف __enter__ و__exit__",
      "الوراثة من file",
      "تعريف __str__"
    ],
    "answer": 1,
    "explanation": "with يستدعي __enter__ عند الدخول و__exit__ عند الخروج."
  },
  {
    "id": "py-11-020",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "كيف يعمل @contextmanager من contextlib؟",
    "options": [
      "يحوّل الدالة إلى class",
      "يمنع الاستثناءات كلها",
      "الدالة تصل إلى yield عند الدخول وتستأنف بعده عند الخروج للتنظيف",
      "يفتح ملفاً تلقائياً"
    ],
    "answer": 2,
    "explanation": "ما قبل yield تهيئة، والقيمة المُسلَّمة هي as، وما بعده تنظيف."
  },
  {
    "id": "py-11-021",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "متى تفيد contextlib.ExitStack؟",
    "options": [
      "عند قراءة سطر واحد",
      "لاستبدال encoding",
      "لمنع إغلاق أي ملف",
      "عند فتح عدد متغير من الموارد لا يُعرف إلا وقت التشغيل"
    ],
    "answer": 3,
    "explanation": "ExitStack يسجّل مديرين ديناميكياً ويغلقهم بترتيب عكسي."
  },
  {
    "id": "py-11-022",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "ماذا يفعل errors='replace' عند فك ترميز بايتات فاسدة؟",
    "options": [
      "يستبدلها بحرف الاستبدال � بدل رفع UnicodeDecodeError",
      "يحذف الملف",
      "يتجاهل الملف كله",
      "يحوّلها إلى أرقام"
    ],
    "answer": 0,
    "explanation": "وضع replace يتجاوز البايتات غير الصالحة بعلامة واضحة."
  },
  {
    "id": "py-11-023",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "ما الفرق بين flush وos.fsync؟",
    "options": [
      "هما الشيء نفسه تماماً",
      "flush يدفع من مخزن Python إلى نظام التشغيل وfsync يطلب الكتابة الفعلية على القرص",
      "fsync يغلق الملف",
      "flush يحذف المخزن دون كتابة"
    ],
    "answer": 1,
    "explanation": "المتانة عند انقطاع الطاقة تتطلب fsync بعد flush."
  },
  {
    "id": "py-11-024",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "ما الفرق بين Path.glob('*.txt') وrglob('*.txt')؟",
    "options": [
      "الأول للصور والثاني للنصوص",
      "rglob يبحث في الإنترنت",
      "الأول في المجلد الحالي فقط والثاني recursively في الفرعية أيضاً",
      "لا فرق"
    ],
    "answer": 2,
    "explanation": "rglob يضيف ** ضمنياً فينزل إلى المجلدات الفرعية."
  },
  {
    "id": "py-11-025",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "ماذا تفعل Path('a/b').mkdir(parents=True, exist_ok=True)؟",
    "options": [
      "تحذف a إن وُجد",
      "تنشئ ملفاً اسمه b",
      "تفشل دائماً إن غاب a",
      "تنشئ المجلدات الوسيطة ولا تفشل إن وُجد الهدف"
    ],
    "answer": 3,
    "explanation": "parents ينشئ السلسلة وexist_ok يتسامح مع الوجود المسبق."
  },
  {
    "id": "py-11-026",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "ما نمط الكتابة الذرية (atomic write) الآمن لملف إعدادات؟",
    "options": [
      "الكتابة في ملف مؤقت بالمجلد نفسه ثم os.replace فوق الهدف",
      "الكتابة المباشرة فوق الهدف ببطء",
      "حذف الهدف أولاً ثم الكتابة",
      "فتح الهدف بـ 'a'"
    ],
    "answer": 0,
    "explanation": "replace عملية ذرية على نظام الملفات نفسه فلا يظهر ملف نصف مكتوب."
  },
  {
    "id": "py-11-027",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "كيف تقرأ ملفاً ثنائياً ضخماً بذاكرة محدودة؟",
    "options": [
      "read() مرة واحدة",
      "حلقة تقرأ chunks بـ read(8192) حتى تعود b''",
      "readlines() دائماً",
      "تحويله إلى نص أولاً"
    ],
    "answer": 1,
    "explanation": "القراءة بقطع ثابتة الحجم تبقي استهلاك الذاكرة محدوداً."
  },
  {
    "id": "py-11-028",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "لماذا يُفتح ملف CSV بـ newline='' عند استخدام وحدة csv؟",
    "options": [
      "لتسريع القراءة",
      "لمنع الترميز",
      "ليتولى csv معالجة نهايات الأسطر بنفسه دون ترجمة مضاعفة",
      "لتحويل الفواصل إلى مسافات"
    ],
    "answer": 2,
    "explanation": "توثيق csv يوصي بذلك حتى لا تظهر أسطر فارغة زائدة خاصة على Windows."
  },
  {
    "id": "py-11-029",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "كيف تحفظ JSON فيه عربي مقروءاً في ملف؟",
    "options": [
      "ensure_ascii=True حتماً",
      "فتح الملف بـ 'rb'",
      "استخدام write دون تحويل",
      "json.dump(data, f, ensure_ascii=False) مع فتح الملف بـ encoding='utf-8'"
    ],
    "answer": 3,
    "explanation": "ensure_ascii=False يكتب الحروف العربية كما هي بدل تسلسلات \\u."
  },
  {
    "id": "py-11-030",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "قرأت ملفاً كاملاً ثم read() ثانية أعادت ''. ما الحل لإعادة القراءة؟",
    "options": [
      "f.seek(0) قبل القراءة الثانية",
      "إغلاق الملف وعدم فتحه",
      "f.flush()",
      "تغيير encoding"
    ],
    "answer": 0,
    "explanation": "المؤشر في النهاية، وإعادته للبداية يجعل القراءة ممكنة مجدداً."
  },
  {
    "id": "py-11-031",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "ما قيم Path('report.tar.gz').stem و.suffix؟",
    "options": [
      "'report' و'.tar.gz'",
      "'report.tar' و'.gz'",
      "'report.tar.gz' و''",
      "'gz' و'.tar'"
    ],
    "answer": 1,
    "explanation": "suffix هو الامتداد الأخير فقط وstem هو الاسم دونه."
  },
  {
    "id": "py-11-032",
    "topic": "File handling and context managers",
    "difficulty": "medium",
    "question": "ما الفرق بين shutil.copy وshutil.copy2؟",
    "options": [
      "copy للملفات النصية فقط",
      "copy2 يضغط الملف",
      "copy2 يحاول حفظ بيانات وصفية كأوقات التعديل أيضاً",
      "لا فرق إطلاقاً"
    ],
    "answer": 2,
    "explanation": "copy2 ينسخ المحتوى والصلاحيات والبيانات الوصفية قدر الإمكان."
  },
  {
    "id": "py-11-033",
    "topic": "File handling and context managers",
    "difficulty": "hard",
    "question": "ماذا يحدث إذا أعاد __exit__ القيمة True؟",
    "options": [
      "يُعاد تنفيذ الكتلة",
      "يُغلق البرنامج",
      "يتحول الاستثناء إلى تحذير",
      "يُكتم الاستثناء الذي حدث داخل with ولا ينتشر"
    ],
    "answer": 3,
    "explanation": "القيمة الحقيقية من __exit__ تعني أن الاستثناء عولج."
  },
  {
    "id": "py-11-034",
    "topic": "File handling and context managers",
    "difficulty": "hard",
    "question": "ما وسائط __exit__ الثلاثة بعد self؟",
    "options": [
      "نوع الاستثناء وقيمته وtraceback، أو None عند عدم حدوثه",
      "اسم الملف والوضع والترميز",
      "البداية والنهاية والخطوة",
      "لا وسائط"
    ],
    "answer": 0,
    "explanation": "بهذه المعلومات يقرر المدير التنظيف أو كتم الاستثناء."
  },
  {
    "id": "py-11-035",
    "topic": "File handling and context managers",
    "difficulty": "hard",
    "question": "بأي ترتيب تُغلق الموارد في with A(), B(): ؟",
    "options": [
      "A ثم B",
      "B أولاً ثم A، عكس ترتيب الفتح",
      "معاً في اللحظة نفسها",
      "لا تُغلق عند الاستثناء"
    ],
    "answer": 1,
    "explanation": "الخروج يتم كالمكدس: آخر ما فُتح أول ما يُغلق."
  },
  {
    "id": "py-11-036",
    "topic": "File handling and context managers",
    "difficulty": "hard",
    "question": "لماذا قد يصعب إعادة فتح NamedTemporaryFile باسمه على Windows وهو مفتوح؟",
    "options": [
      "لأن الاسم طويل",
      "لأن الملف نصي دائماً",
      "لأن delete=True وقيود المشاركة قد تمنع فتحاً ثانياً؛ يُستخدم delete=False عند الحاجة",
      "لأن tempfile لا يعمل على Windows"
    ],
    "answer": 2,
    "explanation": "الملف المؤقت المفتوح حصرياً قد لا يقبل فتحاً آخر حتى يُغلق."
  },
  {
    "id": "py-11-037",
    "topic": "File handling and context managers",
    "difficulty": "hard",
    "question": "متى تستخدم encoding='utf-8-sig' عند القراءة؟",
    "options": [
      "لملفات ثنائية",
      "لضغط النص",
      "لمنع العربية",
      "لملف قد يبدأ بـ BOM فيُزال تلقائياً إن وُجد"
    ],
    "answer": 3,
    "explanation": "utf-8-sig يتعرف على علامة BOM في البداية ويتجاهلها."
  },
  {
    "id": "py-11-038",
    "topic": "File handling and context managers",
    "difficulty": "hard",
    "question": "ما الفرق بين Path.absolute() وPath.resolve()؟",
    "options": [
      "resolve يزيل .. والروابط الرمزية symlinks بينما absolute يضم المجلد الحالي فقط",
      "absolute يحذف الملف",
      "resolve يعيد نصاً دائماً",
      "لا فرق أبداً"
    ],
    "answer": 0,
    "explanation": "resolve يعطي المسار القانوني النهائي بعد حل الروابط."
  },
  {
    "id": "py-11-039",
    "topic": "File handling and context managers",
    "difficulty": "hard",
    "question": "لماذا يجب أن يكون الملف المؤقت في مجلد الهدف نفسه عند os.replace الذري؟",
    "options": [
      "لأسباب جمالية",
      "لأن الاستبدال الذري يعمل داخل نظام ملفات واحد وقد يفشل أو ينسخ عبر الأجهزة",
      "لأن replace يرفض الأسماء المختلفة",
      "لتوفير مساحة فقط"
    ],
    "answer": 1,
    "explanation": "عبور أنظمة ملفات مختلفة يحوّل العملية إلى نسخ غير ذري."
  },
  {
    "id": "py-11-040",
    "topic": "File handling and context managers",
    "difficulty": "hard",
    "question": "ما علاقة os.fdopen بـ file descriptor؟",
    "options": [
      "يفتح مجلداً",
      "يحوّل النص إلى bytes",
      "يلفّ واصفاً رقمياً من os.open في كائن ملف يدعم with",
      "يغلق كل الملفات"
    ],
    "answer": 2,
    "explanation": "fdopen يجسر بين واجهة os المنخفضة وكائنات ملفات Python."
  },
  {
    "id": "py-12-001",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما ناتج التقاط قسمة على صفر؟",
    "code": "try:\n    1 / 0\nexcept ZeroDivisionError:\n    print('caught')",
    "options": [
      "يُطبع traceback وينتهي البرنامج",
      "0",
      "None",
      "caught"
    ],
    "answer": 3,
    "explanation": "الاستثناء المطابق ينقل التنفيذ إلى كتلة except بدل إنهاء البرنامج."
  },
  {
    "id": "py-12-002",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما خطأ int('abc')؟",
    "options": [
      "ValueError",
      "TypeError",
      "KeyError",
      "SyntaxError"
    ],
    "answer": 0,
    "explanation": "النوع صحيح لكن قيمة النص لا تمثل عدداً."
  },
  {
    "id": "py-12-003",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما خطأ 'a' + 1؟",
    "options": [
      "ValueError",
      "TypeError",
      "IndexError",
      "NameError"
    ],
    "answer": 1,
    "explanation": "جمع نص وعدد عملية غير مدعومة بين نوعين مختلفين."
  },
  {
    "id": "py-12-004",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما خطأ الوصول إلى مفتاح غائب بـ d['x']؟",
    "options": [
      "IndexError",
      "AttributeError",
      "KeyError",
      "ValueError"
    ],
    "answer": 2,
    "explanation": "dict يرفع KeyError، بينما get يعيد قيمة افتراضية دون استثناء."
  },
  {
    "id": "py-12-005",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما خطأ [1, 2][5]؟",
    "options": [
      "KeyError",
      "ValueError",
      "StopIteration",
      "IndexError"
    ],
    "answer": 3,
    "explanation": "المؤشر خارج حدود القائمة."
  },
  {
    "id": "py-12-006",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "متى تُنفَّذ كتلة finally؟",
    "options": [
      "دائماً: عند النجاح أو الاستثناء أو return",
      "عند الاستثناء فقط",
      "عند النجاح فقط",
      "لا تُنفَّذ إلا يدوياً"
    ],
    "answer": 0,
    "explanation": "finally مخصصة للتنظيف المضمون مهما كانت طريقة الخروج."
  },
  {
    "id": "py-12-007",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "متى تُنفَّذ كتلة else المرافقة لـ try؟",
    "options": [
      "دائماً بعد finally",
      "عند انتهاء try دون أي استثناء",
      "عند حدوث استثناء فقط",
      "عند return داخل try"
    ],
    "answer": 1,
    "explanation": "else تعمل فقط في مسار النجاح الكامل لكتلة try."
  },
  {
    "id": "py-12-008",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ماذا يفعل raise ValueError('bad input')؟",
    "options": [
      "يطبع الرسالة فقط",
      "يعيد القيمة إلى المستدعي",
      "يرفع استثناء ValueError بالرسالة المعطاة",
      "ينهي البرنامج فوراً دون إمكان التقاط"
    ],
    "answer": 2,
    "explanation": "raise ينشئ الاستثناء وينقله لأقرب معالج مطابق."
  },
  {
    "id": "py-12-009",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما دور as e في except ValueError as e؟",
    "options": [
      "إعادة تسمية نوع الاستثناء",
      "كتم الاستثناء",
      "تحويله إلى نص",
      "ربط كائن الاستثناء باسم e لفحص رسالته وسماته"
    ],
    "answer": 3,
    "explanation": "e يحمل تفاصيل الخطأ مثل الرسالة وargs."
  },
  {
    "id": "py-12-010",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "كيف تلتقط نوعين في معالج واحد؟",
    "options": [
      "except (ValueError, TypeError):",
      "except ValueError, TypeError: في Python 3",
      "except ValueError or TypeError:",
      "except [ValueError, TypeError]:"
    ],
    "answer": 0,
    "explanation": "الأنواع المتعددة توضع في tuple داخل except."
  },
  {
    "id": "py-12-011",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "لماذا يوضع except Exception بعد except ValueError؟",
    "options": [
      "لأسباب جمالية فقط",
      "لأن المعالجات تُفحص بالترتيب والأخص يجب أن يسبق الأعم",
      "لأن Exception لا يلتقط ValueError",
      "لأن Python يرتبها تلقائياً"
    ],
    "answer": 1,
    "explanation": "أول معالج مطابق يفوز، والأعم المبكر يحجب الأخص."
  },
  {
    "id": "py-12-012",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما خطأ assert 1 == 2؟",
    "options": [
      "ValueError",
      "RuntimeError دائماً",
      "AssertionError",
      "لا خطأ"
    ],
    "answer": 2,
    "explanation": "assert يرفع AssertionError عندما يكون الشرط خاطئاً."
  },
  {
    "id": "py-12-013",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما خطأ next(iter([])) دون قيمة افتراضية؟",
    "options": [
      "IndexError",
      "ValueError",
      "KeyError",
      "StopIteration"
    ],
    "answer": 3,
    "explanation": "iterator المستنفد يعلن نهايته بـ StopIteration."
  },
  {
    "id": "py-12-014",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "FileNotFoundError فرع من أي نوع أعم؟",
    "options": [
      "OSError",
      "ValueError",
      "RuntimeError",
      "KeyError"
    ],
    "answer": 0,
    "explanation": "أخطاء نظام التشغيل والملفات تنحدر من OSError."
  },
  {
    "id": "py-12-015",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما مشكلة except: pass الصامتة؟",
    "options": [
      "تجعل البرنامج أسرع",
      "تبتلع كل الأخطاء وتخفي أسباب الفشل الحقيقية",
      "تمنع finally",
      "تحوّل الأخطاء إلى تحذيرات"
    ],
    "answer": 1,
    "explanation": "الكتم الصامت يجعل تتبع الأعطال شبه مستحيل."
  },
  {
    "id": "py-12-016",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "كيف تُعرَّف استثناءات مخصصة عادة؟",
    "options": [
      "class MyError: pass",
      "def MyError(Exception):",
      "class MyError(Exception): pass",
      "raise MyError تعرّفه تلقائياً"
    ],
    "answer": 2,
    "explanation": "الوراثة من Exception تجعل النوع قابلاً للرفع والالتقاط كغيره."
  },
  {
    "id": "py-12-017",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ماذا يعرض traceback عند استثناء غير ملتقط؟",
    "options": [
      "قيمة المتغيرات كلها",
      "كود البرنامج كاملاً",
      "لا شيء",
      "سلسلة الاستدعاءات وموضع الخطأ ونوعه ورسالته"
    ],
    "answer": 3,
    "explanation": "traceback يرشد إلى السطر الذي نشأ فيه الخطأ وطريق الوصول إليه."
  },
  {
    "id": "py-12-018",
    "topic": "Exception handling",
    "difficulty": "easy",
    "question": "ما ناتج هذا الكود؟",
    "code": "try:\n    x = int('5')\nexcept ValueError:\n    x = 0\nprint(x)",
    "options": [
      "5",
      "0",
      "ValueError",
      "None"
    ],
    "answer": 0,
    "explanation": "التحويل ينجح فلا يعمل المعالج ويبقى x مساوياً 5."
  },
  {
    "id": "py-12-019",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما مشكلة وضع except Exception قبل except ValueError؟",
    "options": [
      "يحدث SyntaxError",
      "يصبح معالج ValueError غير قابل للوصول لأن الأعم يلتقطه أولاً",
      "يُستدعى المعالجان معاً",
      "لا مشكلة إطلاقاً"
    ],
    "answer": 1,
    "explanation": "الفحص ترتيبي، فالأعم المبكر يبتلع الأخص اللاحق."
  },
  {
    "id": "py-12-020",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما ناتج return داخل try مع else وfinally؟",
    "code": "def f():\n    try:\n        return 1\n    except Exception:\n        return 2\n    else:\n        print('else')\n    finally:\n        print('finally')\nprint(f())",
    "options": [
      "else ثم finally ثم 1",
      "finally ثم 2",
      "finally ثم 1",
      "1 فقط دون طباعة"
    ],
    "answer": 2,
    "explanation": "return يخرج من try فلا تعمل else، لكن finally تعمل قبل إتمام الإرجاع."
  },
  {
    "id": "py-12-021",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ماذا يفعل raise NewError from old_error؟",
    "options": [
      "يكتم الخطأ الجديد",
      "يعيد رفع القديم فقط",
      "يحذف traceback",
      "يربط السبب صراحة في __cause__ ويعرضه في traceback"
    ],
    "answer": 3,
    "explanation": "from يوثّق أن الخطأ الجديد نتيجة مباشرة للقديم."
  },
  {
    "id": "py-12-022",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ماذا يفعل raise وحده داخل except؟",
    "options": [
      "يعيد رفع الاستثناء الحالي نفسه بعد معالجة جزئية",
      "يرفع RuntimeError جديداً",
      "ينهي الدالة بقيمة None",
      "يكتم الاستثناء"
    ],
    "answer": 0,
    "explanation": "bare raise يحافظ على الاستثناء الأصلي وtraceback الخاص به."
  },
  {
    "id": "py-12-023",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما ترتيب الطباعة؟",
    "code": "try:\n    raise ValueError\nexcept ValueError:\n    print('except')\nelse:\n    print('else')\nfinally:\n    print('finally')",
    "options": [
      "else ثم finally",
      "except ثم finally",
      "finally ثم except",
      "except ثم else ثم finally"
    ],
    "answer": 1,
    "explanation": "الاستثناء يمنع else، ويعمل المعالج ثم finally."
  },
  {
    "id": "py-12-024",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "لماذا لا يلتقط except Exception ضغطة Ctrl+C؟",
    "options": [
      "لأن Ctrl+C لا يرفع استثناء",
      "لأن except يحتاج اسماً",
      "لأن KeyboardInterrupt ينحدر من BaseException لا Exception",
      "لأنه يُلتقط دائماً"
    ],
    "answer": 2,
    "explanation": "الاستثناءات النظامية خارج Exception حتى لا تُبتلع عرضاً."
  },
  {
    "id": "py-12-025",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما ناتج return داخل finally؟",
    "code": "def f():\n    try:\n        return 1\n    finally:\n        return 2\nprint(f())",
    "options": [
      "1",
      "يحدث RuntimeError",
      "None",
      "2"
    ],
    "answer": 3,
    "explanation": "return في finally يتجاوز قيمة الإرجاع المعلّقة من try."
  },
  {
    "id": "py-12-026",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "كيف تضيف بيانات إلى استثناء مخصص؟",
    "options": [
      "تعريف __init__ يحفظ سمات مثل self.code ثم super().__init__(msg)",
      "استخدام متغير عام",
      "تعديل traceback يدوياً",
      "لا يمكن إطلاقاً"
    ],
    "answer": 0,
    "explanation": "السمات الإضافية تتيح للمعالج اتخاذ قرار بناء على تفاصيل الخطأ."
  },
  {
    "id": "py-12-027",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما وظيفة contextlib.suppress(FileNotFoundError)؟",
    "options": [
      "حذف الملف",
      "كتم ذلك الاستثناء داخل الكتلة دون كتلة except صريحة",
      "تحويل الخطأ إلى تحذير",
      "إعادة المحاولة تلقائياً"
    ],
    "answer": 1,
    "explanation": "suppress اختصار واضح لتجاهل خطأ متوقع ومحدد."
  },
  {
    "id": "py-12-028",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما أسلوب EAFP في Python؟",
    "options": [
      "فحص كل شرط مسبقاً دائماً",
      "تجاهل الأخطاء",
      "تنفيذ العملية وافتراض النجاح ثم التقاط الاستثناء عند الفشل",
      "استخدام assert بدل except"
    ],
    "answer": 2,
    "explanation": "EAFP يعني طلب العفو لا الإذن، ويناسب عمليات dict والملفات."
  },
  {
    "id": "py-12-029",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ماذا يفعل raise NewError from None؟",
    "options": [
      "يلغي الخطأ الجديد",
      "يعيد رفع السابق",
      "يحوّل الخطأ إلى None",
      "يكتم عرض سياق الاستثناء السابق في traceback"
    ],
    "answer": 3,
    "explanation": "from None يخفي السلسلة الضمنية عندما لا تهم القارئ."
  },
  {
    "id": "py-12-030",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "في إعادة محاولة اتصال شبكي، ما المعالجة السليمة؟",
    "options": [
      "التقاط أخطاء الاتصال المؤقتة فقط وإعادة المحاولة بعدد محدود",
      "التقاط Exception وإعادة المحاولة بلا نهاية",
      "كتم كل الأخطاء",
      "إعادة المحاولة عند ValueError في الإعدادات"
    ],
    "answer": 0,
    "explanation": "الأخطاء الدائمة لن تنجح بإعادة المحاولة ويجب أن تظهر."
  },
  {
    "id": "py-12-031",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "لماذا logger.exception داخل except أفضل من print(e)؟",
    "options": [
      "يطبع أسرع",
      "يسجل الرسالة مع traceback الكامل في نظام التسجيل",
      "يكتم الاستثناء",
      "يحوّل الخطأ إلى قيمة"
    ],
    "answer": 1,
    "explanation": "التسجيل الكامل يسهّل تشخيص سبب الخطأ لاحقاً."
  },
  {
    "id": "py-12-032",
    "topic": "Exception handling",
    "difficulty": "medium",
    "question": "ما ناتج استثناء داخل except نفسه؟",
    "code": "try:\n    raise ValueError('a')\nexcept ValueError:\n    raise TypeError('b')",
    "options": [
      "يُكتم الاثنان",
      "ينتشر ValueError فقط",
      "ينتشر TypeError وسلسلته تذكر ValueError سياقاً",
      "يعمل except مرة ثانية"
    ],
    "answer": 2,
    "explanation": "الخطأ الجديد ينتشر ويحتفظ بالأصلي في __context__."
  },
  {
    "id": "py-12-033",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "ماذا يفعل return داخل finally عند وجود استثناء معلّق؟",
    "options": [
      "يعيد رفع الاستثناء بعد الإرجاع",
      "يحوّله إلى تحذير",
      "يسبب SyntaxError",
      "يكتم الاستثناء ويعيد القيمة وكأن شيئاً لم يحدث"
    ],
    "answer": 3,
    "explanation": "لهذا يُعد return في finally ممارسة خطيرة تخفي الأخطاء."
  },
  {
    "id": "py-12-034",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "ما الفرق بين __cause__ و__context__؟",
    "options": [
      "الأول سبب صريح بـ from والثاني سياق ضمني عند الرفع أثناء معالجة خطأ آخر",
      "هما اسمان للشيء نفسه دائماً",
      "الأول للرسالة والثاني للنوع",
      "لا يوجد أي منهما في Python 3"
    ],
    "answer": 0,
    "explanation": "Python يميّز السلسلة المقصودة من المصادفة أثناء المعالجة."
  },
  {
    "id": "py-12-035",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "أي هذه الأنواع لا يلتقطها except Exception؟",
    "options": [
      "ValueError وTypeError",
      "KeyboardInterrupt وSystemExit وGeneratorExit",
      "KeyError وIndexError",
      "OSError وفروعها"
    ],
    "answer": 1,
    "explanation": "هذه تنحدر مباشرة من BaseException لأسباب نظامية."
  },
  {
    "id": "py-12-036",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "إذا رفع finally استثناءً جديداً أثناء انتشار خطأ أصلي، ماذا يحدث؟",
    "options": [
      "يختفي الجديد",
      "يُلتقط الاثنان تلقائياً",
      "ينتشر الجديد ويظهر الأصلي سياقاً في سلسلته",
      "تتوقف finally فوراً"
    ],
    "answer": 2,
    "explanation": "استثناء التنظيف يحل محل المعلّق مع حفظه في __context__."
  },
  {
    "id": "py-12-037",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "ماذا يحدث إذا تسرّب StopIteration من داخل generator في Python 3.7+؟",
    "options": [
      "ينهي generator بصمت دائماً",
      "يتحول إلى ValueError",
      "يُكتم",
      "يتحول إلى RuntimeError وفق PEP 479"
    ],
    "answer": 3,
    "explanation": "التحويل يمنع الخلط بين نهاية التكرار وخطأ داخلي."
  },
  {
    "id": "py-12-038",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "كم معالج except يعمل لاستثناء واحد مطابق لعدة أنواع؟",
    "options": [
      "واحد فقط: أول معالج مطابق",
      "كل المعالجات المطابقة",
      "آخر معالج مطابق",
      "لا واحد إن تعددت المطابقة"
    ],
    "answer": 0,
    "explanation": "بعد تنفيذ المعالج الأول يستمر التنفيذ بعد بنية try كلها."
  },
  {
    "id": "py-12-039",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "ما قيمة e.args عند raise ValueError('bad', 42)؟",
    "options": [
      "'bad' فقط",
      "('bad', 42)",
      "42 فقط",
      "قائمة ['bad', 42]"
    ],
    "answer": 1,
    "explanation": "وسائط الاستثناء تُحفظ في args كـ tuple كما مُررت."
  },
  {
    "id": "py-12-040",
    "topic": "Exception handling",
    "difficulty": "hard",
    "question": "ما تصميم معالجة سليم عند تحويل خطأ مكتبة منخفض إلى خطأ نطاق؟",
    "options": [
      "كتمه وإعادة None",
      "رفع Exception عام بلا رسالة",
      "التقاط الخطأ المنخفض ورفع خطأ النطاق منه بـ from للحفاظ على السبب",
      "طباعته والمتابعة بصمت"
    ],
    "answer": 2,
    "explanation": "التغليف مع from يعطي واجهة نظيفة دون فقدان سبب الجذر."
  },
  {
    "id": "py-13-001",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين class وinstance في Python؟",
    "options": [
      "الـclass قالب يعرّف السلوك والبيانات، والـinstance كائن مُنشأ منه",
      "الـclass كائن واحد فقط، والـinstance قالب لإنشاء classes",
      "لا فرق؛ المصطلحان مترادفان تمامًا",
      "الـinstance يُعرّف methods فقط ولا يحمل بيانات"
    ],
    "answer": 0,
    "explanation": "الـclass يصف النوع، وكل instance يمثل كائنًا محددًا من ذلك النوع."
  },
  {
    "id": "py-13-002",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ما دور method المسماة __init__ عند إنشاء كائن؟",
    "options": [
      "حذف الكائن من الذاكرة عند انتهاء البرنامج",
      "تهيئة حالة الـinstance الجديد بعد إنشائه",
      "تحويل الكائن إلى string عند طباعته",
      "منع الوراثة من الـclass"
    ],
    "answer": 1,
    "explanation": "تستدعي Python ‏__init__ تلقائيًا لتعيين القيم الأولية لخصائص الكائن."
  },
  {
    "id": "py-13-003",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ماذا يمثل الوسيط الأول self في instance method؟",
    "options": [
      "الـclass نفسه دائمًا",
      "أول وسيط يمرره المستخدم صراحة في كل استدعاء",
      "الكائن الحالي الذي استُدعيت الـmethod عليه",
      "متغيرًا عامًا مشتركًا بين كل الكائنات"
    ],
    "answer": 2,
    "explanation": "عند كتابة obj.method() تمرر Python الكائن obj تلقائيًا إلى self."
  },
  {
    "id": "py-13-004",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ما ناتج الكود التالي عند قراءة u.name؟",
    "code": "class User:\n    def __init__(self, name):\n        self.name = name\nu = User('Sara')\nprint(u.name)",
    "options": [
      "User",
      "name",
      "None",
      "Sara"
    ],
    "answer": 3,
    "explanation": "يُحفظ الوسيط name في attribute باسم name على الكائن u."
  },
  {
    "id": "py-13-005",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "أين تُخزّن قيمة self.age عادةً؟",
    "options": [
      "في حالة الـinstance نفسه",
      "في كل instances الـclass تلقائيًا",
      "في اسم الـclass فقط",
      "في متغير محلي يختفي بعد __init__"
    ],
    "answer": 0,
    "explanation": "التعيين على self ينشئ instance attribute خاصًا بذلك الكائن."
  },
  {
    "id": "py-13-006",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ما المقصود بـclass attribute؟",
    "options": [
      "قيمة لا يمكن قراءتها إلا داخل __init__",
      "قيمة معرّفة على مستوى الـclass ويشاركها الوصول عبر instances ما لم تُحجب",
      "قيمة تُنسخ تلقائيًا بعمق لكل instance",
      "method خاصة لا تقبل وسائط"
    ],
    "answer": 1,
    "explanation": "يُعرّف class attribute في جسم الـclass، ويُبحث عنه على الـclass عند غيابه عن الـinstance."
  },
  {
    "id": "py-13-007",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "إذا عرّفت def greet(self) داخل class، فكيف تستدعيها على كائن user؟",
    "options": [
      "greet(user) فقط ولا توجد طريقة أخرى",
      "User.greet دون أقواس دائمًا",
      "user.greet()",
      "user.greet[self]"
    ],
    "answer": 2,
    "explanation": "الوصول عبر الكائن يربط الـmethod به ويمرر self تلقائيًا."
  },
  {
    "id": "py-13-008",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ما الصياغة الصحيحة لجعل Dog يرث من Animal؟",
    "options": [
      "class Dog extends Animal:",
      "class Dog -> Animal:",
      "inherit Dog from Animal:",
      "class Dog(Animal):"
    ],
    "answer": 3,
    "explanation": "توضع الـbase classes بين قوسين بعد اسم الـclass في Python."
  },
  {
    "id": "py-13-009",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "إذا عرّف Animal method باسم speak ولم يعرّفها Dog الوارث منه، فماذا يحدث عند dog.speak()؟",
    "options": [
      "تُستخدم نسخة Animal الموروثة",
      "يحدث AttributeError دائمًا",
      "تُنشأ method فارغة تلقائيًا",
      "يُستدعى __init__ بدلًا منها"
    ],
    "answer": 0,
    "explanation": "يبحث Python في سلسلة الوراثة ويجد speak في الـbase class."
  },
  {
    "id": "py-13-010",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ما المقصود بـmethod overriding؟",
    "options": [
      "حذف method من الـbase class نهائيًا",
      "إعادة تعريف subclass لـmethod موروثة بسلوك خاص به",
      "استدعاء الـmethod نفسها مرتين",
      "تحويل الـmethod إلى class attribute"
    ],
    "answer": 1,
    "explanation": "نسخة الـsubclass تحجب نسخة الـbase عند الاستدعاء على كائن من الـsubclass."
  },
  {
    "id": "py-13-011",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ما الفكرة الأساسية في polymorphism؟",
    "options": [
      "إخفاء كل attributes عن المستخدم",
      "إنشاء نسخ متطابقة من الكائن",
      "واجهة موحدة تسمح لكائنات مختلفة بتنفيذ السلوك بطريقتها",
      "منع تغيير حالة الكائن بعد إنشائه"
    ],
    "answer": 2,
    "explanation": "يستدعي الكود العملية نفسها، ويختار كل نوع التنفيذ المناسب له."
  },
  {
    "id": "py-13-012",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ما الهدف الرئيسي من encapsulation؟",
    "options": [
      "تسريع كل العمليات الحسابية تلقائيًا",
      "السماح لأي كود بتعديل أي قيمة دون قيود",
      "إلغاء الحاجة إلى methods",
      "تجميع البيانات والسلوك والتحكم في الوصول إلى الحالة الداخلية"
    ],
    "answer": 3,
    "explanation": "يحمي encapsulation ثوابت الكائن بجعل التعديل يمر عبر واجهة مضبوطة."
  },
  {
    "id": "py-13-013",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ماذا يعني بدء اسم attribute بشرطة سفلية واحدة مثل _balance؟",
    "options": [
      "اتفاق اجتماعي بأنها داخلية ولا ينبغي الاعتماد عليها خارجيًا",
      "Python تمنع الوصول إليها منعًا تامًا",
      "تتحول تلقائيًا إلى class attribute",
      "تصبح ثابتًا لا يتغير"
    ],
    "answer": 0,
    "explanation": "الشرطة الواحدة convention للاستخدام الداخلي، وليست آلية حماية صارمة."
  },
  {
    "id": "py-13-014",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ما ناتج فحص isinstance في الكود التالي؟",
    "code": "class A:\n    pass\nclass B(A):\n    pass\nprint(isinstance(B(), A))",
    "options": [
      "False",
      "True",
      "TypeError",
      "None"
    ],
    "answer": 1,
    "explanation": "كائن B يُعد أيضًا instance من A بسبب علاقة الوراثة."
  },
  {
    "id": "py-13-015",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "متى تكون issubclass(B, A) صحيحة؟",
    "options": [
      "عندما يكون B كائنًا منشأ من A",
      "عندما يشترك B وA في اسم method فقط",
      "عندما يكون B هو A نفسه أو subclass منه",
      "عندما يكون A subclass من B حصرًا"
    ],
    "answer": 2,
    "explanation": "تفحص issubclass علاقة بين classes، وتشمل حالة تطابق الـclassين."
  },
  {
    "id": "py-13-016",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "ما الاستخدام الأساسي لـsuper() داخل subclass؟",
    "options": [
      "إنشاء كائن جديد من الـsubclass",
      "حذف attributes الموروثة",
      "تحويل الـmethod إلى static",
      "الوصول إلى تنفيذ الـclass التالي في MRO، غالبًا الـbase"
    ],
    "answer": 3,
    "explanation": "يسمح super() بإعادة استخدام سلوك الأب دون تكراره."
  },
  {
    "id": "py-13-017",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "كيف تصل إلى attribute باسم title على كائن book؟",
    "options": [
      "book.title",
      "book->title",
      "book[title] دائمًا",
      "title(book) دائمًا"
    ],
    "answer": 0,
    "explanation": "تُستخدم نقطة dot للوصول إلى attributes وmethods الكائن."
  },
  {
    "id": "py-13-018",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "easy",
    "question": "أي عبارة تصف العلاقة الصحيحة في inheritance؟",
    "options": [
      "الـbase class نوع متخصص من كل subclass",
      "الـsubclass نوع متخصص من الـbase class",
      "الوراثة تعني نسخ الكود نصيًا داخل كل subclass",
      "لا يستطيع subclass إضافة سلوك جديد"
    ],
    "answer": 1,
    "explanation": "الوراثة تعبّر عن علاقة is-a وتتيح التخصص بإضافة أو تعديل السلوك."
  },
  {
    "id": "py-13-019",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي عند تعيين a.retries؟",
    "code": "class Config:\n    retries = 3\na = Config(); b = Config()\na.retries = 5\nprint(a.retries, b.retries, Config.retries)",
    "options": [
      "5 5 5",
      "3 3 3",
      "5 3 3",
      "5 5 3"
    ],
    "answer": 2,
    "explanation": "تعيين a.retries ينشئ instance attribute يحجب class attribute دون تعديله."
  },
  {
    "id": "py-13-020",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي عند إضافة عنصر إلى a.members؟",
    "code": "class Team:\n    members = []\na = Team(); b = Team()\na.members.append('Sara')\nprint(b.members)",
    "options": [
      "[]",
      "None",
      "AttributeError",
      "['Sara']"
    ],
    "answer": 3,
    "explanation": "القائمة class attribute واحدة مشتركة، وappend يعدّلها في مكانها دون إنشاء نسخة لكل instance."
  },
  {
    "id": "py-13-021",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما ناتج استدعاء B().who() في الكود التالي؟",
    "code": "class A:\n    def who(self): return 'A'\nclass B(A):\n    def who(self): return super().who() + 'B'\nprint(B().who())",
    "options": [
      "AB",
      "BA",
      "B",
      "A"
    ],
    "answer": 0,
    "explanation": "تنفذ B نسختها، لكن super().who() تستدعي نسخة A أولًا ثم تضاف B."
  },
  {
    "id": "py-13-022",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما ترتيب البحث عن method في MRO للكود التالي عند استدعائها على D؟",
    "code": "class A: pass\nclass B(A): pass\nclass C(A): pass\nclass D(B, C): pass",
    "options": [
      "D ثم C ثم B ثم A ثم object",
      "D ثم B ثم C ثم A ثم object",
      "D ثم B ثم A ثم C ثم object",
      "A ثم B ثم C ثم D ثم object"
    ],
    "answer": 1,
    "explanation": "يحسب C3 linearization ترتيبًا يحترم ترتيب bases وMRO كل منها."
  },
  {
    "id": "py-13-023",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "إذا لم يعرّف subclass أي __init__، فماذا يحدث عند إنشائه؟",
    "options": [
      "يفشل الإنشاء دائمًا",
      "يُنشأ دون أي تهيئة حتى لو عرّف الـbase __init__",
      "يُستخدم __init__ الموروث من الـbase إن وجد",
      "يُستدعى __init__ الخاص بـobject فقط دائمًا"
    ],
    "answer": 2,
    "explanation": "غياب التعريف في الـsubclass يجعل البحث ينتقل إلى الـbase class."
  },
  {
    "id": "py-13-024",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما سبب الخطأ المحتمل في الكود التالي؟",
    "code": "class A:\n    def __init__(self): self.x = 1\nclass B(A):\n    def __init__(self): self.y = 2\nprint(B().x)",
    "options": [
      "TypeError لأن الوراثة تمنع تعريف __init__",
      "SyntaxError لأن self.y غير مسموح",
      "لا خطأ ويطبع 1",
      "AttributeError لأن B.__init__ لم يستدعِ super().__init__()"
    ],
    "answer": 3,
    "explanation": "تعريف B.__init__ يحجب نسخة A، ولا تُهيأ x ما لم يُستدعَ تنفيذ الأب صراحة."
  },
  {
    "id": "py-13-025",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "لماذا يعمل الكود التالي رغم أن الكائنين من نوعين لا يرث أحدهما الآخر؟",
    "code": "class Duck:\n    def sound(self): return 'quack'\nclass Bell:\n    def sound(self): return 'ring'\nfor x in [Duck(), Bell()]: print(x.sound())",
    "options": [
      "بسبب duck typing: يكفي توفر method بالاسم المطلوب",
      "لأن Python تحوّل Bell إلى Duck تلقائيًا",
      "لأن sound أصبحت class attribute عالمية",
      "لأن القائمة توحّد أنواع عناصرها"
    ],
    "answer": 0,
    "explanation": "لا يشترط Python نوعًا مشتركًا؛ يهم سلوك الكائن وقت الاستدعاء."
  },
  {
    "id": "py-13-026",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما نتيجة محاولة إنشاء كائن من abstract class فيه abstractmethod غير منفذة؟",
    "options": [
      "ينشأ الكائن وتعيد الـmethod None",
      "TypeError عند الإنشاء",
      "SyntaxError عند تعريف الـclass",
      "ينشأ الكائن لكن لا يمكن طباعته"
    ],
    "answer": 1,
    "explanation": "تمنع ABC إنشاء كائن ناقص التنفيذ حتى تُنفذ الطرق المجردة في subclass."
  },
  {
    "id": "py-13-027",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "في أي سيناريو تكون composition أنسب من inheritance؟",
    "options": [
      "عندما يكون Dog نوعًا من Animal",
      "عندما نريد إعادة تعريف method موروثة",
      "عندما يحتوي Car على Engine كجزء منه",
      "عندما نشترك في interface واحدة فقط"
    ],
    "answer": 2,
    "explanation": "علاقة has-a تناسب composition، بينما is-a تناسب inheritance."
  },
  {
    "id": "py-13-028",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما الاسم الفعلي الذي يُخزّن به self.__token داخل class Account؟",
    "options": [
      "__token كما هو دون تغيير",
      "Account.token",
      "_token فقط",
      "_Account__token"
    ],
    "answer": 3,
    "explanation": "يطبق Python name mangling على الأسماء ذات الشرطتين في بداية الاسم داخل الـclass."
  },
  {
    "id": "py-13-029",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "لماذا لا يتعارض self.__value في Base مع self.__value في Child غالبًا؟",
    "options": [
      "لأن كلًا منهما يُحوّل باسم الـclass الذي عُرّف فيه",
      "لأن Python تحذف أحدهما تلقائيًا",
      "لأن __value يصبح global variable",
      "لأن Child لا يستطيع تعريف attributes"
    ],
    "answer": 0,
    "explanation": "ينتج _Base__value و_Child__value، وهما اسمان مختلفان."
  },
  {
    "id": "py-13-030",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما الذي يميز classmethod عن instance method عادية؟",
    "options": [
      "لا تستطيع الوصول إلى أي attribute",
      "تستقبل الـclass في cls ويمكن استدعاؤها عبر الـclass أو الكائن",
      "تستقبل الكائن في cls دائمًا",
      "لا يمكن أن تعيد قيمة"
    ],
    "answer": 1,
    "explanation": "يربط classmethod الاستدعاء بالـclass لا بكائن محدد."
  },
  {
    "id": "py-13-031",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "متى تكون staticmethod مناسبة؟",
    "options": [
      "عندما تحتاج تعديل حالة كل instance",
      "عندما نريد منع الوراثة",
      "عندما تكون الدالة مرتبطة منطقيًا بالـclass ولا تحتاج self أو cls",
      "عندما نريد تنفيذها تلقائيًا عند الإنشاء"
    ],
    "answer": 2,
    "explanation": "لا تستقبل staticmethod الكائن أو الـclass تلقائيًا."
  },
  {
    "id": "py-13-032",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما فائدة classmethod يعمل كـalternative constructor؟",
    "options": [
      "منع استدعاء __init__ نهائيًا",
      "تحويل كل attributes إلى class attributes",
      "إلغاء الحاجة إلى تعريف class",
      "إنشاء instance من صيغة إدخال مختلفة مع احترام الـsubclass عبر cls"
    ],
    "answer": 3,
    "explanation": "استخدام cls(...) يجعل المصنع يعمل أيضًا مع subclasses."
  },
  {
    "id": "py-13-033",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما ناتج قراءة C.x في الوراثة المتعددة التالية؟",
    "code": "class A:\n    x = 'A'\nclass B:\n    x = 'B'\nclass C(A, B):\n    pass\nprint(C.x)",
    "options": [
      "A",
      "B",
      "AB",
      "AttributeError"
    ],
    "answer": 0,
    "explanation": "يبحث Python في MRO بدءًا من أول base مذكور، فيجد A.x أولًا."
  },
  {
    "id": "py-13-034",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما ناتج استدعاء D().f() في ترتيب الوراثة التالي؟",
    "code": "class A:\n    def f(self): return 'A'\nclass B(A):\n    def f(self): return 'B'\nclass C(A):\n    def f(self): return 'C'\nclass D(B, C):\n    pass\nprint(D().f())",
    "options": [
      "C",
      "B",
      "A",
      "BC"
    ],
    "answer": 1,
    "explanation": "MRO الخاص بـD يضع B قبل C، فتُختار نسخة B."
  },
  {
    "id": "py-13-035",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "أي عبارة صحيحة عن isinstance وعلاقة الوراثة؟",
    "options": [
      "isinstance(B(), A) تكون False دائمًا",
      "isinstance لا تقبل إلا type واحدًا",
      "isinstance(A(), B) تكون False إذا كان B subclass من A",
      "isinstance تتجاهل الوراثة تمامًا"
    ],
    "answer": 2,
    "explanation": "الكائن من الـbase ليس بالضرورة من الـsubclass الأكثر تخصصًا."
  },
  {
    "id": "py-13-036",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما الفرق العملي بين type(obj) is A وisinstance(obj, A)؟",
    "options": [
      "الأولى تقبل subclasses، والثانية ترفضها",
      "لا فرق في أي حالة",
      "الثانية تعمل مع strings فقط",
      "الأولى ترفض subclasses، والثانية تقبلها"
    ],
    "answer": 3,
    "explanation": "فحص type المباشر صارم، بينما isinstance يراعي التسلسل الوراثي."
  },
  {
    "id": "py-13-037",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما ناتج الكود التالي بعد حذف b.size؟",
    "code": "class Box:\n    size = 10\nb = Box(); b.size = 4\ndel b.size\nprint(b.size)",
    "options": [
      "10",
      "4",
      "AttributeError",
      "None"
    ],
    "answer": 0,
    "explanation": "حذف instance attribute يكشف class attribute الذي كان محجوبًا."
  },
  {
    "id": "py-13-038",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما المقصود بـbound method؟",
    "options": [
      "method لا يمكن استدعاؤها إلا مرة واحدة",
      "method مرتبطة بكائن محدد بحيث يُمرر self تلقائيًا",
      "method محفوظة داخل قائمة",
      "method تمنع الوراثة"
    ],
    "answer": 1,
    "explanation": "الوصول عبر instance ينتج method object يحمل مرجع الكائن."
  },
  {
    "id": "py-13-039",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "أي تصميم يخالف فكرة Liskov Substitution Principle؟",
    "options": [
      "subclass يضيف method جديدة دون كسر السلوك",
      "subclass يعيد تعريف method بنتيجة متوافقة",
      "subclass يرفض مدخلات كان الـbase يقبلها ويغيّر العقد المتوقع",
      "استخدام polymorphism عبر واجهة موحدة"
    ],
    "answer": 2,
    "explanation": "يجب أن يصلح الـsubclass بديلًا عن الـbase دون مفاجأة المستدعي."
  },
  {
    "id": "py-13-040",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "ما دور mixin class عادةً؟",
    "options": [
      "إنشاء كائنات مستقلة دائمًا دون bases",
      "منع استخدام super()",
      "تخزين البيانات فقط دون methods",
      "تقديم سلوك قابل لإعادة الاستخدام يُدمج مع classes أخرى عبر وراثة متعددة"
    ],
    "answer": 3,
    "explanation": "يضيف mixin قدرة محددة مثل التصدير أو التسجيل إلى class مضيف."
  },
  {
    "id": "py-13-041",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "medium",
    "question": "لماذا يُفضّل استدعاء super().__init__() على كتابة Base.__init__(self) في الوراثة المتعددة؟",
    "options": [
      "لأن super() يتبع MRO ويدعم cooperative multiple inheritance",
      "لأن Base.__init__ غير قانوني دائمًا",
      "لأن super() ينشئ نسخة جديدة من الكائن",
      "لأن super() يتجاوز كل الـbases"
    ],
    "answer": 0,
    "explanation": "الاستدعاء المباشر قد يكرر تهيئة أسلاف أو يتجاوز classes وسيطة في MRO."
  },
  {
    "id": "py-13-042",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "لماذا يرفع Python خطأ عند تعريف التسلسل التالي؟",
    "code": "class A: pass\nclass B(A): pass\nclass C(A): pass\nclass D(B, C): pass\nclass E(C, B): pass\nclass F(D, E): pass",
    "options": [
      "لأن الوراثة المتعددة ممنوعة في Python",
      "لأنه لا يوجد MRO متسق يحترم ترتيبي B قبل C وC قبل B معًا",
      "لأن A لا يرث من object صراحة",
      "لأن أسماء الـclasses قصيرة جدًا"
    ],
    "answer": 1,
    "explanation": "يطلب D تقديم B على C ويطلب E العكس، فيفشل C3 linearization."
  },
  {
    "id": "py-13-043",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "ما ناتج سلسلة super() التعاونية في الكود التالي؟",
    "code": "class A:\n    def f(self): return 'A'\nclass B(A):\n    def f(self): return 'B' + super().f()\nclass C(A):\n    def f(self): return 'C' + super().f()\nclass D(B, C):\n    def f(self): return 'D' + super().f()\nprint(D().f())",
    "options": [
      "DBAC",
      "D B A C دون C",
      "DBCA",
      "DCBA"
    ],
    "answer": 2,
    "explanation": "MRO هو D,B,C,A؛ وكل super() ينتقل للتالي في هذا الترتيب لا للأب المباشر فقط."
  },
  {
    "id": "py-13-044",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "ما ناتج B().get() مع name mangling في الكود التالي؟",
    "code": "class A:\n    def __init__(self): self.__x = 1\n    def get(self): return self.__x\nclass B(A):\n    def __init__(self):\n        super().__init__(); self.__x = 2\nprint(B().get())",
    "options": [
      "2",
      "AttributeError",
      "None",
      "1"
    ],
    "answer": 3,
    "explanation": "داخل A يتحول الاسم إلى _A__x، وداخل B إلى _B__x، فلا يطغى الثاني على الأول."
  },
  {
    "id": "py-13-045",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "ما ناتج الكود التالي بعد تعيين B.x؟",
    "code": "class A:\n    x = 1\nclass B(A):\n    pass\nB.x = 2\nprint(A.x, B.x, B().x)",
    "options": [
      "1 2 2",
      "2 2 2",
      "1 1 1",
      "2 1 2"
    ],
    "answer": 0,
    "explanation": "التعيين على B ينشئ أو يعدّل attribute على B نفسه ولا يغيّر A.x."
  },
  {
    "id": "py-13-046",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "إذا ورث subclass من abstract class ونفّذ بعض abstract methods فقط، فما النتيجة؟",
    "options": [
      "يمكن إنشاء كائن وتعمل الطرق الناقصة كـNone",
      "يبقى abstract ولا يمكن إنشاء كائن منه",
      "يتحول تلقائيًا إلى base class عادي",
      "يُحذف من الذاكرة"
    ],
    "answer": 1,
    "explanation": "تظل الطرق المجردة المتبقية في __abstractmethods__ وتمنع الإنشاء."
  },
  {
    "id": "py-13-047",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "ما وظيفة __init_subclass__؟",
    "options": [
      "method تُستدعى عند حذف كل instance",
      "بديل يلغي __init__ للكائنات",
      "hook يُستدعى عند تعريف subclass لتهيئته أو التحقق منه أو تسجيله",
      "دالة لتحويل subclass إلى string"
    ],
    "answer": 2,
    "explanation": "يتيح للـbase ضبط subclasses وقت تعريفها دون metaclass كامل غالبًا."
  },
  {
    "id": "py-13-048",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "ما أثر تعريف __slots__ = ('x',) في class؟",
    "options": [
      "يجعل x ثابتًا لا يتغير",
      "يمنع الوراثة من الـclass",
      "يحوّل x إلى class attribute مشترك",
      "يمنع عادةً إنشاء __dict__ للـinstance ويقصر attributes على x"
    ],
    "answer": 3,
    "explanation": "تخصص slots أماكن ثابتة وتقلل الذاكرة، وتمنع attributes غير معلنة."
  },
  {
    "id": "py-13-049",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "إذا عرّف Base ‏__slots__ فارغة وعرّف Child الوارث منه لا slots، فما الصحيح؟",
    "options": [
      "يحصل Child عادةً على __dict__ ما لم يعرّف __slots__ أيضًا",
      "يبقى Child بلا __dict__ حتمًا",
      "لا يستطيع Child تعريف methods",
      "تصبح كل attributes خاصة"
    ],
    "answer": 0,
    "explanation": "غياب __slots__ في الـsubclass يعيد قاموس الـinstance إليه."
  },
  {
    "id": "py-13-050",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "ماذا يفعل type('Point', (), {'x': 1})؟",
    "options": [
      "ينشئ instance من class اسمه Point موجود مسبقًا",
      "ينشئ class جديدًا اسمه Point وله class attribute x",
      "يحوّل dictionary إلى tuple",
      "يرجع نوع string فقط"
    ],
    "answer": 1,
    "explanation": "استدعاء type بثلاثة وسائط هو آلية إنشاء class ديناميكيًا."
  },
  {
    "id": "py-13-051",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "ما أثر monkey patching لmethod على class بعد إنشاء instances منه؟",
    "options": [
      "لا تتأثر إلا الكائنات المنشأة بعد التعديل",
      "تُنسخ الـmethod القديمة داخل كل instance",
      "ترى instances الحالية الـmethod الجديدة عند الاستدعاء عبر الـclass",
      "يُمنع التعديل وقت التشغيل دائمًا"
    ],
    "answer": 2,
    "explanation": "البحث عن method يحدث وقت الاستدعاء في الـclass، فيظهر التعديل فورًا."
  },
  {
    "id": "py-13-052",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "لماذا لا يُعد name mangling آلية أمان حقيقية؟",
    "options": [
      "لأنه يعمل في strings فقط",
      "لأنه يلغي encapsulation تمامًا",
      "لأنه يخفي الـclass نفسه",
      "لأن الاسم المحوّل معروف ويمكن الوصول إليه مثل _Account__token"
    ],
    "answer": 3,
    "explanation": "الهدف تجنب التصادم في الوراثة، لا فرض صلاحيات وصول."
  },
  {
    "id": "py-13-053",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "كم مرة تُنفذ A.__init__ في الكود التالي إذا استخدم الجميع super() تعاونيًا؟",
    "code": "class A:\n    def __init__(self): print('A')\nclass B(A):\n    def __init__(self): super().__init__(); print('B')\nclass C(A):\n    def __init__(self): super().__init__(); print('C')\nclass D(B, C):\n    def __init__(self): super().__init__(); print('D')\nD()",
    "options": [
      "مرة واحدة، والترتيب A C B D",
      "مرتين، مرة عبر B ومرة عبر C",
      "لا تُنفذ أبدًا",
      "أربع مرات"
    ],
    "answer": 0,
    "explanation": "يمر MRO ‏D,B,C,A بكل class مرة واحدة، وتطبع الرسائل أثناء فك الاستدعاءات."
  },
  {
    "id": "py-13-054",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "ما ناتج D().f() عندما لا تعرّف B الدالة f؟",
    "code": "class A:\n    def f(self): return 'A'\nclass B(A): pass\nclass C(A):\n    def f(self): return 'C'\nclass D(B, C): pass\nprint(D().f())",
    "options": [
      "A",
      "C",
      "B",
      "AttributeError"
    ],
    "answer": 1,
    "explanation": "رغم أن B قبل C، لا تعرّف B ‏f، فيكمل البحث إلى C قبل A وفق MRO."
  },
  {
    "id": "py-13-055",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "لماذا قد يكسر subclass يستبدل method تقبل أي عدد وسائط بنسخة أضيق عقدَ polymorphism؟",
    "options": [
      "لأن Python تمنع تغيير توقيع أي method",
      "لأن الوسائط تتحول إلى class attributes",
      "لأن كودًا يعتمد على واجهة الـbase قد يمرر وسائط لا تقبلها نسخة الـsubclass",
      "لأن super() يتوقف عن العمل"
    ],
    "answer": 2,
    "explanation": "توافق الواجهة شرط لاستبدال الأنواع دون كسر المستدعين."
  },
  {
    "id": "py-13-056",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "ما ناتج الكود التالي عند تعديل B.x بـappend؟",
    "code": "class A:\n    x = []\nclass B(A): pass\nB.x.append(1)\nprint(A.x, B.x)",
    "options": [
      "[] [1]",
      "[1] []",
      "AttributeError",
      "[1] [1]"
    ],
    "answer": 3,
    "explanation": "B.x يصل إلى القائمة نفسها المعرّفة في A، وappend يعدّلها لا يعيد ربط B.x."
  },
  {
    "id": "py-13-057",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "في metaclass، ما العلاقة الأدق بين class وكائناته؟",
    "options": [
      "الـclass نفسه كائن من metaclass، وinstances الـclass ليست instances من metaclass مباشرة",
      "كل instance هو metaclass",
      "الـmetaclass ترث دائمًا من كل class تنشئه",
      "لا توجد كائنات classes في Python"
    ],
    "answer": 0,
    "explanation": "type هو metaclass افتراضي؛ العلاقة بين class وmetaclass تشبه علاقة instance بنوعه."
  },
  {
    "id": "py-13-058",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "لماذا قد يكون الاعتماد على type(obj) is Base بدل isinstance تصميمًا هشًا في مكتبة قابلة للتمديد؟",
    "options": [
      "لأنه أبطأ دائمًا بدرجة كبيرة",
      "لأنه يرفض subclasses مشروعة كان ينبغي قبولها",
      "لأنه لا يعمل مع object",
      "لأنه يحوّل الكائن إلى base تلقائيًا"
    ],
    "answer": 1,
    "explanation": "الفحص الصارم يكسر قابلية الاستبدال والتوسع عبر الوراثة."
  },
  {
    "id": "py-13-059",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "ما ناتج الكود التالي عند استدعاء super().__init__() بعد تعيين self.x؟",
    "code": "class A:\n    def __init__(self): self.x = 1\nclass B(A):\n    def __init__(self):\n        self.x = 2\n        super().__init__()\nprint(B().x)",
    "options": [
      "2",
      "AttributeError",
      "1",
      "None"
    ],
    "answer": 2,
    "explanation": "يُعاد تعيين x داخل A.__init__ بعد تعيين B، فتكون القيمة الأخيرة 1."
  },
  {
    "id": "py-13-060",
    "topic": "OOP: classes, inheritance, polymorphism and encapsulation",
    "difficulty": "hard",
    "question": "أي سيناريو يوضح أن encapsulation في Python يعتمد على الواجهة لا المنع المطلق؟",
    "options": [
      "استحالة قراءة أي attribute من خارج الـclass",
      "تحويل كل القيم إلى constants",
      "منع تعريف subclasses",
      "وجود _balance قابل للوصول تقنيًا مع توفير deposit() للتحقق من العملية"
    ],
    "answer": 3,
    "explanation": "توجّه Python المبرمج لاستخدام الواجهة العامة دون فرض private صارم."
  },
  {
    "id": "py-14-001",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "ما المقصود بـdunder method؟",
    "options": [
      "method خاصة يحيط باسمها شرطتان سفليتان من كل جهة مثل __len__",
      "method تبدأ بشرطة واحدة فقط",
      "method لا تقبل self",
      "method محفوظة داخل module خارجي"
    ],
    "answer": 0,
    "explanation": "تستدعي Python هذه الطرق ضمنيًا لتنفيذ عمليات اللغة."
  },
  {
    "id": "py-14-002",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "ما دور __str__؟",
    "options": [
      "حساب طول الكائن",
      "تقديم تمثيل نصي مقروء للمستخدم عند str() أو print()",
      "مقارنة كائنين للمساواة",
      "جعل الكائن قابلًا للاستدعاء"
    ],
    "answer": 1,
    "explanation": "يُستخدم __str__ للعرض الودود، وينبغي أن يعيد string."
  },
  {
    "id": "py-14-003",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "ما الدور الأساسي لـ__repr__؟",
    "options": [
      "حذف الكائن من الذاكرة",
      "تحويل الكائن إلى قائمة",
      "تقديم تمثيل نصي دقيق موجه للمطور والتصحيح",
      "منع تعديل attributes"
    ],
    "answer": 2,
    "explanation": "يُفضّل أن يكون repr واضحًا وغير غامض قدر الإمكان."
  },
  {
    "id": "py-14-004",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "أي method تجعل len(obj) يعمل لكائن مخصص؟",
    "options": [
      "__size__",
      "__count__",
      "__bool__ فقط",
      "__len__"
    ],
    "answer": 3,
    "explanation": "تستدعي len() ‏__len__ وتتوقع عددًا صحيحًا غير سالب."
  },
  {
    "id": "py-14-005",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "ما السلوك الافتراضي لـ__eq__ إذا لم تعرّفه في class عادي؟",
    "options": [
      "مقارنة الهوية؛ الكائنان المختلفان غير متساويين حتى لو تشابهت بياناتهما",
      "مقارنة كل attributes تلقائيًا",
      "مقارنة أسماء الـclasses فقط",
      "رفع TypeError دائمًا"
    ],
    "answer": 0,
    "explanation": "الافتراضي من object يعتمد على identity ما لم يُعاد تعريفه."
  },
  {
    "id": "py-14-006",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "ماذا يولّد @dataclass افتراضيًا اعتمادًا على الحقول المعلنة؟",
    "options": [
      "قاعدة بيانات كاملة",
      "__init__ و__repr__ و__eq__",
      "واجهة رسومية",
      "methods للشبكة"
    ],
    "answer": 1,
    "explanation": "يختصر dataclass كتابة boilerplate للـclasses الحاملة للبيانات."
  },
  {
    "id": "py-14-007",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "ما ناتج إنشاء Point(3) في dataclass التالي؟",
    "code": "from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\n    y: int = 0\nprint(Point(3))",
    "options": [
      "Point(3)",
      "(3, 0)",
      "Point(x=3, y=0)",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "القيمة الافتراضية y=0 تُستخدم، و__repr__ المولّد يعرض الحقول."
  },
  {
    "id": "py-14-008",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "ما دور @property دون setter؟",
    "options": [
      "جعل القيمة class attribute مشتركة",
      "حذف القيمة بعد أول قراءة",
      "تحويل الـmethod إلى staticmethod",
      "إتاحة قراءة محسوبة أو مضبوطة بصيغة attribute"
    ],
    "answer": 3,
    "explanation": "يستدعي الوصول obj.name دالة getter دون أقواس."
  },
  {
    "id": "py-14-009",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "كيف تعرّف setter لخاصية name؟",
    "options": [
      "@name.setter فوق دالة تستقبل القيمة الجديدة",
      "@setter(name) فقط",
      "def set name(self, value)",
      "name = property(write=True) حصرًا"
    ],
    "answer": 0,
    "explanation": "يربط decorator ‏name.setter دالة الكتابة بالـproperty نفسها."
  },
  {
    "id": "py-14-010",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "إذا لم تعرّف __bool__ وعرّفت __len__، فكيف تُحسب حقيقة الكائن؟",
    "options": [
      "يكون True دائمًا",
      "يكون False إذا كان len يساوي 0، وTrue otherwise",
      "يكون False دائمًا",
      "يرفع TypeError"
    ],
    "answer": 1,
    "explanation": "عند غياب __bool__ تلجأ Python إلى __len__."
  },
  {
    "id": "py-14-011",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "أي method تدعم صيغة obj[key] للقراءة؟",
    "options": [
      "__getattr__ فقط",
      "__call__",
      "__getitem__",
      "__contains__"
    ],
    "answer": 2,
    "explanation": "تُترجم عملية الفهرسة إلى استدعاء __getitem__."
  },
  {
    "id": "py-14-012",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "أي method تُستدعى عادةً لتنفيذ value in obj؟",
    "options": [
      "__len__ حتمًا",
      "__repr__",
      "__hash__",
      "__contains__ إن عُرّفت"
    ],
    "answer": 3,
    "explanation": "تفضّل Python ‏__contains__ لفحص العضوية."
  },
  {
    "id": "py-14-013",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "ماذا يتيح تعريف __call__ في class؟",
    "options": [
      "استدعاء instances كأنها دوال بصيغة obj()",
      "إنشاء class جديد عند كل قراءة",
      "جعل الكائن قابلًا للفهرسة",
      "منع إنشاء instances"
    ],
    "answer": 0,
    "explanation": "وجود __call__ يجعل الكائن callable."
  },
  {
    "id": "py-14-014",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "easy",
    "question": "ما أثر @dataclass(frozen=True)؟",
    "code": "from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Point:\n    x: int\np = Point(1)\np.x = 2",
    "options": [
      "تجعل كل الحقول قوائم فارغة",
      "منع إعادة تعيين الحقول بعد الإنشاء عبر الواجهة العادية",
      "تمنع قراءة الحقول",
      "تلغي __eq__"
    ],
    "answer": 1,
    "explanation": "يرفع التعيين على frozen dataclass خطأ FrozenInstanceError."
  },
  {
    "id": "py-14-015",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "إذا عرّفت __repr__ فقط ولم تعرّف __str__، فماذا يحدث عند print(obj)؟",
    "options": [
      "يطبع None دائمًا",
      "يرفع TypeError",
      "يُستخدم __repr__ كبديل",
      "يطبع اسم الـclass فقط دون بيانات"
    ],
    "answer": 2,
    "explanation": "التنفيذ الافتراضي لـ__str__ يفوّض إلى __repr__."
  },
  {
    "id": "py-14-016",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "ما ناتج مقارنة P(1) بنفسه قيميًا وهويةً في الكود التالي؟",
    "code": "from dataclasses import dataclass\n@dataclass\nclass P:\n    x: int\nprint(P(1) == P(1), P(1) is P(1))",
    "options": [
      "False False",
      "True True",
      "False True",
      "True False"
    ],
    "answer": 3,
    "explanation": "يقارن eq المولّد قيم الحقول، بينما is تقارن الهوية."
  },
  {
    "id": "py-14-017",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "ماذا يضيف @dataclass(order=True)؟",
    "code": "from dataclasses import dataclass\n@dataclass(order=True)\nclass Score:\n    value: int",
    "options": [
      "methods مقارنة ترتيبية تعتمد على ترتيب الحقول كـtuple",
      "ترتيب الحقول أبجديًا في الذاكرة",
      "فرز instances تلقائيًا عند الإنشاء",
      "منع المقارنة بالمساواة"
    ],
    "answer": 0,
    "explanation": "تُولّد عمليات < و<= و> و>= بناءً على tuple الحقول."
  },
  {
    "id": "py-14-018",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "لماذا نستخدم field(default_factory=list) بدل list كقيمة افتراضية في dataclass؟",
    "code": "from dataclasses import dataclass, field\n@dataclass\nclass Cart:\n    items: list = field(default_factory=list)",
    "options": [
      "لأن list لا يمكن تخزينها في dataclass",
      "لإنشاء قائمة جديدة لكل instance وتجنب مشاركة mutable default",
      "لتحويل القائمة إلى tuple",
      "لمنع قراءة الحقل"
    ],
    "answer": 1,
    "explanation": "يستدعي default_factory عند كل إنشاء يحتاج القيمة الافتراضية."
  },
  {
    "id": "py-14-019",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "ما أثر field(repr=False) على حقل؟",
    "options": [
      "يُحذف الحقل من الكائن",
      "يُمنع تمريره إلى __init__",
      "يُستبعد الحقل من __repr__ المولّد",
      "يصبح الحقل خاصًا تمامًا"
    ],
    "answer": 2,
    "explanation": "يتحكم repr في الظهور النصي فقط."
  },
  {
    "id": "py-14-020",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "متى يُستدعى __post_init__ في dataclass؟",
    "options": [
      "قبل تعريف الـclass",
      "عند حذف الكائن",
      "عند كل قراءة لحقل",
      "بعد تنفيذ __init__ المولّد لاستكمال التهيئة أو التحقق"
    ],
    "answer": 3,
    "explanation": "يسمح __post_init__ بمعالجة قيم مشتقة أو validation بعد تعيين الحقول."
  },
  {
    "id": "py-14-021",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "ما دور deleter في property؟",
    "options": [
      "تنفيذ منطق مخصص عند del obj.attr",
      "حذف الـclass من الذاكرة",
      "منع قراءة الخاصية",
      "تحويل الخاصية إلى method"
    ],
    "answer": 0,
    "explanation": "يرتبط @name.deleter بعملية حذف attribute."
  },
  {
    "id": "py-14-022",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "أي تصميم صحيح لخاصية age مع تحقق من عدم السلبية؟",
    "options": [
      "التعيين إلى self.age داخل setter نفسه دون حقل خلفي",
      "تخزين القيمة في _age والتحقق داخل setter قبل التعيين",
      "جعل age class attribute مشتركة",
      "استخدام __repr__ للتحقق"
    ],
    "answer": 1,
    "explanation": "الحقل الخلفي _age يمنع recursion، والـsetter يفرض القاعدة."
  },
  {
    "id": "py-14-023",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "لماذا قد تكون property بلا حقل تخزين مناسبة لمساحة مستطيل؟",
    "options": [
      "لأنها تخزن نسخة مستقلة قديمة",
      "لأنها تمنع تغيير width",
      "لأنها تحسب القيمة من width وheight عند كل وصول فتبقى متسقة",
      "لأنها تعمل مرة واحدة فقط"
    ],
    "answer": 2,
    "explanation": "القيمة المشتقة المحسوبة لا تحتاج مزامنة يدوية."
  },
  {
    "id": "py-14-024",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "ماذا يحدث لـ__hash__ عند تعريف __eq__ في class عادي دون تعريف __hash__؟",
    "code": "class User:\n    def __eq__(self, other):\n        return isinstance(other, User)",
    "options": [
      "يبقى hash الهوية كما هو دائمًا",
      "يُحذف __eq__ تلقائيًا",
      "يصبح hash صفرًا لكل الكائنات",
      "يُضبط إلى None فيصبح الكائن unhashable"
    ],
    "answer": 3,
    "explanation": "تتجنب Python كسر عقد hash/eq بجعل النوع غير قابل للـhash افتراضيًا."
  },
  {
    "id": "py-14-025",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "ما علاقة dataclass العادي بـhash افتراضيًا؟",
    "code": "from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\nhash(Point(1))",
    "options": [
      "مع eq=True وfrozen=False يكون unhashable",
      "يكون hashable دائمًا بقيم الحقول",
      "يكون hashable بالهوية فقط",
      "يرفع خطأ عند تعريفه"
    ],
    "answer": 0,
    "explanation": "يولّد eq ويضبط __hash__ إلى None ما لم يكن frozen أو يُضبط صراحة."
  },
  {
    "id": "py-14-026",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "لماذا يجعل frozen=True في dataclass توليد hash ممكنًا؟",
    "options": [
      "لأن frozen يحوّل الحقول إلى strings",
      "لأن الحقول لا يُعاد تعيينها عادةً، فيبقى hash ثابتًا",
      "لأنه يلغي eq",
      "لأنه يخزن الكائن في set تلقائيًا"
    ],
    "answer": 1,
    "explanation": "ثبات القيم يحافظ على اتساق hash مع المساواة."
  },
  {
    "id": "py-14-027",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "ما فائدة @total_ordering مع تعريف __eq__ و__lt__؟",
    "options": [
      "إنشاء __init__ تلقائيًا",
      "جعل الكائن hashable دائمًا",
      "اشتقاق بقية عمليات الترتيب من العمليتين المعرفتين",
      "منع المقارنات غير المتوافقة كلها"
    ],
    "answer": 2,
    "explanation": "يملأ total_ordering الطرق الناقصة اعتمادًا على المقارنات الأساسية."
  },
  {
    "id": "py-14-028",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "لماذا يعيد __add__ القيمة NotImplemented عند نوع غير مدعوم بدل رفع TypeError مباشرة؟",
    "options": [
      "لتحويل النتيجة إلى None",
      "لتجاهل العملية بصمت",
      "لإنشاء كائن جديد فارغ",
      "لإعطاء النوع الآخر فرصة تنفيذ العملية المعكوسة مثل __radd__"
    ],
    "answer": 3,
    "explanation": "تجرّب Python العملية المنعكسة قبل إعلان عدم الدعم."
  },
  {
    "id": "py-14-029",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "كيف يدعم __getitem__ التقطيع slicing في class مخصص؟",
    "options": [
      "يستقبل slice object عند كتابة obj[1:3] ويعالجه",
      "يستقبل ثلاثة وسائط منفصلة دائمًا",
      "لا يمكنه دعم slicing أبدًا",
      "يحوّل slice إلى string تلقائيًا"
    ],
    "answer": 0,
    "explanation": "تمرر Python كائن slice كوسيط واحد إلى __getitem__."
  },
  {
    "id": "py-14-030",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "ما الفرق بين __iter__ و__getitem__ في قابلية التكرار؟",
    "options": [
      "لا يمكن استخدام أي منهما في for",
      "__iter__ يعيد iterator صراحة، بينما قد تستخدم Python فهرسة متسلسلة قديمة عبر __getitem__",
      "__getitem__ يعيد iterator دائمًا",
      "__iter__ مخصص للفهرسة فقط"
    ],
    "answer": 1,
    "explanation": "البروتوكول الحديث يفضّل __iter__، والفهرسة من 0 آلية احتياطية تاريخية."
  },
  {
    "id": "py-14-031",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "ما تسلسل استدعاءات context manager في with؟",
    "options": [
      "__exit__ أولًا ثم __enter__",
      "__call__ فقط عند الخروج",
      "__enter__ عند الدخول و__exit__ عند الخروج حتى مع حدوث استثناء",
      "لا يُستدعى __exit__ إذا حدث استثناء"
    ],
    "answer": 2,
    "explanation": "يضمن with تنفيذ التنظيف في __exit__ مهما كانت طريقة الخروج."
  },
  {
    "id": "py-14-032",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "medium",
    "question": "ما الفرق بين __getattr__ و__getattribute__؟",
    "options": [
      "__getattr__ يُستدعى لكل وصول ناجح",
      "لا فرق بينهما",
      "__getattribute__ مخصص للكتابة فقط",
      "__getattribute__ يُستدعى لكل وصول، و__getattr__ عند فشل البحث العادي فقط"
    ],
    "answer": 3,
    "explanation": "هذا الفرق يجعل __getattr__ مناسبًا للقيم الاحتياطية أو التفويض."
  },
  {
    "id": "py-14-033",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "لماذا يرفع تعريف dataclass التالي TypeError؟",
    "code": "from dataclasses import dataclass\n@dataclass\nclass A:\n    x: int = 1\n    y: int",
    "options": [
      "لأن حقلًا بلا قيمة افتراضية لا يتبع حقلًا له قيمة افتراضية في __init__ المولّد",
      "لأن int لا يصلح حقلًا",
      "لأن dataclass يمنع القيم الافتراضية",
      "لأن x وy اسمان قصيران"
    ],
    "answer": 0,
    "explanation": "ترتيب وسائط __init__ يخضع لقاعدة Python: غير الافتراضي قبل الافتراضي."
  },
  {
    "id": "py-14-034",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "ما أثر kw_only=True على حقل في dataclass؟",
    "code": "from dataclasses import dataclass, field\n@dataclass\nclass User:\n    name: str\n    role: str = field(kw_only=True)",
    "options": [
      "يصبح الحقل غير قابل للقراءة",
      "يجب تمريره بالاسم لا بالموضع في __init__",
      "يُستبعد من eq وrepr حتمًا",
      "يتحول إلى ClassVar"
    ],
    "answer": 1,
    "explanation": "تفرض kw_only تمرير الوسيط كـkeyword argument."
  },
  {
    "id": "py-14-035",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "ما أثر @dataclass(slots=True)؟",
    "options": [
      "جعل الحقول ثابتة لا تتغير",
      "إلغاء __init__",
      "إنشاء class بـ__slots__ لتقليل الذاكرة ومنع attributes غير معلنة عادةً",
      "تحويل الحقول إلى properties"
    ],
    "answer": 2,
    "explanation": "يجمع slots بين توليد dataclass وبنية slots."
  },
  {
    "id": "py-14-036",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "ما أثر field(compare=False)؟",
    "options": [
      "استبعاده من __init__ فقط",
      "منع تعيينه بعد الإنشاء",
      "إخفاؤه من repr حتمًا",
      "استبعاد الحقل من eq وعمليات الترتيب المولّدة"
    ],
    "answer": 3,
    "explanation": "يتحكم compare في مشاركة الحقل بالمقارنات."
  },
  {
    "id": "py-14-037",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "لماذا لا يُعامل ClassVar كحقل instance في dataclass؟",
    "code": "from dataclasses import dataclass\nfrom typing import ClassVar\n@dataclass\nclass User:\n    name: str\n    kind: ClassVar[str] = 'user'",
    "options": [
      "لأنه يعلن متغيرًا على مستوى الـclass لا جزءًا من بيانات كل instance",
      "لأنه اسم محجوز لا يمكن قراءته",
      "لأنه يتحول إلى method",
      "لأنه يمنع إنشاء الكائن"
    ],
    "answer": 0,
    "explanation": "يتجاهل dataclass تعليقات ClassVar عند توليد __init__ والحقول."
  },
  {
    "id": "py-14-038",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "ما مصير InitVar في dataclass؟",
    "code": "from dataclasses import dataclass, InitVar\n@dataclass\nclass User:\n    name: str\n    password: InitVar[str]",
    "options": [
      "يُخزّن دائمًا ويظهر في repr",
      "يُمرر إلى __init__ و__post_init__ ولا يُخزّن كحقل instance عادي",
      "يتحول إلى class attribute مشترك",
      "يُحذف قبل __post_init__"
    ],
    "answer": 1,
    "explanation": "يُستخدم InitVar لمدخلات تهيئة مؤقتة لا تمثل حالة دائمة."
  },
  {
    "id": "py-14-039",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "لماذا تتغلب property المعرفة في الـclass على قيمة بنفس الاسم في instance __dict__ عند القراءة؟",
    "options": [
      "لأن __dict__ يُحذف عند تعريف property",
      "لأن القراءة تبحث في object أولًا",
      "لأن property data descriptor له أولوية على instance dictionary",
      "لأن property قيمة ثابتة"
    ],
    "answer": 2,
    "explanation": "تُفحص data descriptors في النوع قبل قاموس الـinstance."
  },
  {
    "id": "py-14-040",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "ما خطر تنفيذ __getattribute__ باستدعاء self.x داخله دون حذر؟",
    "options": [
      "يجعل الكائن unhashable",
      "يحذف x تلقائيًا",
      "يحوّل x إلى property",
      "قد يسبب recursion لا نهائيًا لأن الوصول نفسه يعيد استدعاء __getattribute__"
    ],
    "answer": 3,
    "explanation": "ينبغي استخدام object.__getattribute__ للوصول الأساسي داخل التنفيذ."
  },
  {
    "id": "py-14-041",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "كيف يفرض frozen dataclass منع التعيين؟",
    "options": [
      "يعيد تعريف __setattr__ ليرفع FrozenInstanceError عند محاولة التعديل",
      "يحذف __dict__ من كل كائن",
      "يجعل الحقول descriptors للقراءة فقط فيزيائيًا",
      "يمنع Python من رؤية attributes"
    ],
    "answer": 0,
    "explanation": "المنع يتم عبر __setattr__، ويمكن تجاوزه تقنيًا بـobject.__setattr__."
  },
  {
    "id": "py-14-042",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "إذا أعاد __eq__ القيمة NotImplemented لنوع آخر، فماذا تفعل Python؟",
    "options": [
      "تعيد True فورًا",
      "تجرّب __eq__ المنعكسة للنوع الآخر ثم تلجأ لمقارنة الهوية عند الحاجة",
      "ترفع TypeError فورًا دائمًا",
      "تعتبر الكائنين متساويين إذا تشابه الاسم"
    ],
    "answer": 1,
    "explanation": "NotImplemented إشارة لعدم معرفة المقارنة لا نتيجة False نهائية."
  },
  {
    "id": "py-14-043",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "ما عقد العلاقة بين __eq__ و__hash__؟",
    "options": [
      "الكائنات ذات hash نفسه يجب أن تكون متساوية حتمًا",
      "لا علاقة بينهما في dict وset",
      "الكائنات المتساوية يجب أن يكون لها hash نفسه إن كانت hashable",
      "يجب أن يتغير hash عند كل قراءة"
    ],
    "answer": 2,
    "explanation": "تعتمد البنى المعتمدة على hash على ثبات هذا العقد للبحث الصحيح."
  },
  {
    "id": "py-14-044",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "إذا عرّف class كلًا من __bool__ و__len__، فأيهما يحدد bool(obj)؟",
    "options": [
      "__len__ له الأولوية دائمًا",
      "يُجمع ناتجاهما",
      "يُختار الأقصر تعريفًا",
      "__bool__ له الأولوية"
    ],
    "answer": 3,
    "explanation": "لا تلجأ Python إلى __len__ إلا عند غياب __bool__."
  },
  {
    "id": "py-14-045",
    "topic": "Dunder methods, dataclasses and properties",
    "difficulty": "hard",
    "question": "لماذا يرفع dataclass خطأ عند استخدام [] مباشرة كقيمة افتراضية لحقل؟",
    "code": "from dataclasses import dataclass\n@dataclass\nclass Cart:\n    items: list = []",
    "options": [
      "لمنع مشاركة mutable default بين instances ودفعك لاستخدام default_factory",
      "لأن القوائم ممنوعة في dataclass",
      "لأن [] ليست قيمة Python صالحة",
      "لأن الحقل يجب أن يكون int"
    ],
    "answer": 0,
    "explanation": "يكشف dataclass هذا النمط الخطر ويرفضه صراحة."
  },
  {
    "id": "py-15-001",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "ما الفرق بين iterable وiterator؟",
    "options": [
      "الـiterator هو قائمة دائمًا",
      "الـiterable يمكن الحصول منه على iterator، والـiterator ينتج القيم تباعًا عبر next",
      "الـiterable ينتج قيمة واحدة فقط",
      "لا فرق بينهما"
    ],
    "answer": 1,
    "explanation": "القائمة iterable، بينما الكائن العائد من iter(list) هو iterator."
  },
  {
    "id": "py-15-002",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "ماذا تعيد iter([10, 20])؟",
    "options": [
      "العنصر 10 مباشرة",
      "نسخة جديدة من القائمة",
      "iterator يبدأ قبل العنصر الأول",
      "القيمة True"
    ],
    "answer": 2,
    "explanation": "لا تُستهلك العناصر عند إنشاء iterator؛ يبدأ الاستهلاك مع next."
  },
  {
    "id": "py-15-003",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج استدعاء next مرتين على iterator القائمة؟",
    "code": "it = iter([1, 2])\nprint(next(it), next(it))",
    "options": [
      "2 1",
      "1 1",
      "[1, 2] [1, 2]",
      "1 2"
    ],
    "answer": 3,
    "explanation": "كل next يتقدم بالـiterator إلى العنصر التالي."
  },
  {
    "id": "py-15-004",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "ما الاستثناء الذي يرفعه next على iterator مستنفد دون قيمة افتراضية؟",
    "options": [
      "StopIteration",
      "IndexError",
      "KeyError",
      "ValueError"
    ],
    "answer": 0,
    "explanation": "يعلن StopIteration انتهاء التسلسل لبروتوكول التكرار."
  },
  {
    "id": "py-15-005",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "كيف تنفذ حلقة for التكرار داخليًا من حيث البروتوكول؟",
    "options": [
      "تستخدم الفهرسة الرقمية دائمًا",
      "تستدعي iter على الكائن ثم next متكررًا حتى StopIteration",
      "تنسخ الكائن إلى list دائمًا",
      "تستدعي len في كل دورة حتمًا"
    ],
    "answer": 1,
    "explanation": "تعتمد for على iterator protocol لا على نوع محدد."
  },
  {
    "id": "py-15-006",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج تحويل iterator نفسه إلى list مرتين؟",
    "code": "it = iter([1])\nprint(list(it), list(it))",
    "options": [
      "[] [1]",
      "[1] [1]",
      "[1] []",
      "StopIteration"
    ],
    "answer": 2,
    "explanation": "بعد استنفاد iterator لا يعيد البدء من تلقاء نفسه."
  },
  {
    "id": "py-15-007",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "ما الذي يجعل الدالة generator function؟",
    "options": [
      "إعادتها list دائمًا",
      "استخدامها return فقط",
      "تسميتها تبدأ بـgen",
      "احتواؤها على yield في جسمها"
    ],
    "answer": 3,
    "explanation": "وجود yield يحوّل استدعاء الدالة إلى إنشاء generator object."
  },
  {
    "id": "py-15-008",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "ماذا يحدث عند استدعاء generator function؟",
    "options": [
      "يُنشأ generator دون تنفيذ جسم الدالة فورًا",
      "يُنفذ الجسم كاملًا وتُعاد كل القيم",
      "يُرفع StopIteration فورًا",
      "تُحوّل النتيجة إلى list"
    ],
    "answer": 0,
    "explanation": "التنفيذ lazy ويبدأ عند أول next."
  },
  {
    "id": "py-15-009",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج استدعاء next مرتين على generator التالي؟",
    "code": "def g():\n    yield 1\n    yield 2\nx = g()\nprint(next(x), next(x))",
    "options": [
      "2 1",
      "1 2",
      "1 1",
      "[1, 2] None"
    ],
    "answer": 1,
    "explanation": "يتوقف التنفيذ عند كل yield ويستأنف من النقطة نفسها."
  },
  {
    "id": "py-15-010",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "ماذا يحدث لحالة المتغيرات المحلية بين yield وnext التالية؟",
    "options": [
      "تُصفّر كل المتغيرات",
      "يُعاد تنفيذ الدالة من البداية",
      "تُحفظ حالة التنفيذ والمتغيرات المحلية",
      "تتحول إلى global variables"
    ],
    "answer": 2,
    "explanation": "يحتفظ generator بإطار التنفيذ المعلّق."
  },
  {
    "id": "py-15-011",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "هل range(3) iterator أم iterable؟",
    "options": [
      "iterator مستنفد بعد أول for",
      "list من الأعداد",
      "generator function",
      "iterable يعيد iterator جديدًا عند iter()، وليس iterator نفسه"
    ],
    "answer": 3,
    "explanation": "يمكن تكرار range مرات متعددة لأن كل iter ينشئ مؤشرًا مستقلًا."
  },
  {
    "id": "py-15-012",
    "topic": "Iterators and generators",
    "difficulty": "easy",
    "question": "ما ناتج أول next على iterator السلسلة 'ab'؟",
    "code": "print(next(iter('ab')))",
    "options": [
      "a",
      "ab",
      "b",
      "StopIteration"
    ],
    "answer": 0,
    "explanation": "iter على string يعيد iterator لأحرفها، وأول next يعيد الحرف الأول."
  },
  {
    "id": "py-15-013",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "ما الشرطان الأساسيان لتعريف custom iterator؟",
    "options": [
      "__len__ و__getitem__ فقط",
      "__iter__ يعيد self عادةً و__next__ يعيد القيمة التالية أو يرفع StopIteration",
      "__call__ و__repr__",
      "__init__ و__str__ فقط"
    ],
    "answer": 1,
    "explanation": "هذا هو iterator protocol الذي تعتمد عليه for وnext."
  },
  {
    "id": "py-15-014",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "لماذا تكون الحلقة الثانية على generator نفسه فارغة غالبًا؟",
    "options": [
      "لأن for تحذف generator function",
      "لأن yield يعمل مرة واحدة في البرنامج كله",
      "لأنه iterator ذو حالة وقد استُنفد في الحلقة الأولى",
      "لأن القيم تتحول إلى None"
    ],
    "answer": 2,
    "explanation": "لإعادة التكرار يجب إنشاء generator جديد باستدعاء الدالة مجددًا."
  },
  {
    "id": "py-15-015",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "ما الفرق بين generator expression وlist comprehension من حيث التنفيذ؟",
    "options": [
      "الأول يبني قائمة أكبر دائمًا",
      "الثانية لا تنفذ التعبير أبدًا",
      "لا فرق إلا في الأقواس",
      "الأول lazy ينتج عند الطلب، والثانية تبني القائمة فورًا"
    ],
    "answer": 3,
    "explanation": "يؤثر laziness في الذاكرة وتوقيت الآثار الجانبية."
  },
  {
    "id": "py-15-016",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "ما وظيفة yield from في generator؟",
    "options": [
      "تفويض إنتاج القيم إلى sub-iterator أو subgenerator",
      "إنهاء generator فورًا",
      "تحويل القيم إلى list",
      "تجاهل كل قيم التسلسل الفرعي"
    ],
    "answer": 0,
    "explanation": "يمرر yield from القيم والعمليات بين المستدعي والـsubgenerator."
  },
  {
    "id": "py-15-017",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "لماذا يجب أن تكون أول قيمة تُرسل بـsend إلى generator جديد هي None عادةً؟",
    "options": [
      "لأن send لا يقبل إلا None دائمًا",
      "لأنه لم يتوقف بعد عند yield لاستقبال قيمة، فيحتاج priming",
      "لأن generator يحوّل كل القيم إلى None",
      "لأن أول yield لا يعيد قيمة"
    ],
    "answer": 1,
    "explanation": "يمكن استخدام next أو send(None) لبدء التنفيذ حتى أول yield."
  },
  {
    "id": "py-15-018",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "ماذا يفعل generator.close()؟",
    "options": [
      "يحذف الدالة من module",
      "يعيد تشغيل generator من البداية",
      "يرفع GeneratorExit عند نقطة yield المعلّقة لإنهاء generator وتنظيفه",
      "يحوّله إلى list"
    ],
    "answer": 2,
    "explanation": "يتيح close تنفيذ finally وكتل التنظيف عند الإغلاق المبكر."
  },
  {
    "id": "py-15-019",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "لماذا تُعد enumerate وzip كائنات lazy؟",
    "options": [
      "لا تنتجان أي قيمة حتى تحويلهما إلى string",
      "تخزنان نسختين من المدخلات دائمًا",
      "تعملان مع lists فقط",
      "تنتجان الأزواج عند الطلب بدل بناء قائمة كاملة فورًا"
    ],
    "answer": 3,
    "explanation": "كلاهما يعيد iterator يستهلك مدخلاته تدريجيًا."
  },
  {
    "id": "py-15-020",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج استهلاك map في الكود التالي؟",
    "code": "print(list(map(lambda x: x*x, [1,2,3])))",
    "options": [
      "[1, 4, 9]",
      "[1, 2, 3]",
      "14",
      "<map object>"
    ],
    "answer": 0,
    "explanation": "يطبق map الدالة على كل عنصر عند استهلاك iterator."
  },
  {
    "id": "py-15-021",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "كيف تقرأ أول 3 قيم من itertools.count() دون حلقة لا نهائية؟",
    "options": [
      "بتحويل count() كاملًا إلى list",
      "باستخدام islice(count(), 3) أو كسر الحلقة بعد 3",
      "باستدعاء len(count())",
      "بفرز count()"
    ],
    "answer": 1,
    "explanation": "count لا نهائي، لذا يجب تقييد الاستهلاك."
  },
  {
    "id": "py-15-022",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "ما فائدة itertools.chain؟",
    "options": [
      "تكرار كل عنصر مرتين",
      "فرز كل iterables معًا",
      "معاملة عدة iterables كتسلسل واحد متتابع دون دمجها في قائمة أولًا",
      "تحويل iterables إلى dictionary"
    ],
    "answer": 2,
    "explanation": "ينتقل chain من تسلسل إلى التالي عند استنفاد السابق."
  },
  {
    "id": "py-15-023",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "أين تظهر قيمة return داخل generator عند استنفاده؟",
    "options": [
      "كآخر قيمة تنتجها for عادةً",
      "في اسم generator",
      "لا يمكن للـgenerator استخدام return بقيمة",
      "في خاصية value للاستثناء StopIteration"
    ],
    "answer": 3,
    "explanation": "تلتقط yield from أو معالجة StopIteration قيمة الإرجاع."
  },
  {
    "id": "py-15-024",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "هل تطبع for قيمة return الخاصة بـgenerator؟",
    "options": [
      "لا؛ تتوقف عند StopIteration ولا تعرض قيمته",
      "نعم؛ تطبعها كعنصر أخير دائمًا",
      "نعم؛ إذا كانت رقمًا فقط",
      "تطبعها قبل أول yield"
    ],
    "answer": 0,
    "explanation": "قيمة return ليست قيمة مُنتجة بـyield."
  },
  {
    "id": "py-15-025",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "لماذا يمكن استخدام generator لا نهائي بأمان في بعض البرامج؟",
    "options": [
      "لأن Python يحوّله تلقائيًا إلى قائمة منتهية",
      "لأن القيم تُنتج عند الطلب ويمكن إيقاف الاستهلاك بشرط أو islice",
      "لأنه يتوقف بعد 100 قيمة دائمًا",
      "لأنه لا يستهلك ذاكرة أو وقتًا أبدًا"
    ],
    "answer": 1,
    "explanation": "اللانهاية في التعريف لا تعني استهلاكًا لا نهائيًا إذا قُيّد الطلب."
  },
  {
    "id": "py-15-026",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج ثلاث قيم متتالية من generator العدّاد التالي؟",
    "code": "def g():\n    x = 0\n    while True:\n        x += 1\n        yield x\nit = g()\nprint(next(it), next(it), next(it))",
    "options": [
      "1 1 1",
      "0 1 2",
      "1 2 3",
      "3 3 3"
    ],
    "answer": 2,
    "explanation": "تُحفظ x بين الاستئنافات وتزداد في كل دورة."
  },
  {
    "id": "py-15-027",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "ما ناتج list(g()) مع yield from في الكود التالي؟",
    "code": "def g():\n    yield from [1, 2]\n    yield 3\nprint(list(g()))",
    "options": [
      "[[1, 2], 3]",
      "[3, 1, 2]",
      "StopIteration",
      "[1, 2, 3]"
    ],
    "answer": 3,
    "explanation": "ينتج yield from عناصر القائمة واحدًا واحدًا قبل yield 3."
  },
  {
    "id": "py-15-028",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "ما فائدة تمرير قيمة افتراضية إلى next(it, default)؟",
    "options": [
      "تجنب StopIteration عند استنفاد iterator وإعادة default بدلًا منه",
      "إعادة تشغيل iterator",
      "تخطي العنصر الأول",
      "تحويل iterator إلى list"
    ],
    "answer": 0,
    "explanation": "الصيغة ذات الوسيطين مناسبة عند توقع الانتهاء."
  },
  {
    "id": "py-15-029",
    "topic": "Iterators and generators",
    "difficulty": "medium",
    "question": "ماذا يفعل iter(callable, sentinel)؟",
    "options": [
      "يحوّل callable إلى list",
      "يستدعي callable بلا وسائط متكررًا حتى يعيد sentinel",
      "يستدعي callable مرة واحدة فقط",
      "يفرز نتائج callable"
    ],
    "answer": 1,
    "explanation": "هذه صيغة خاصة لبناء iterator من دالة وقيمة إيقاف."
  },
  {
    "id": "py-15-030",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج next ثم send(21) في الكود التالي؟",
    "code": "def g():\n    x = yield 'ready'\n    yield x * 2\nit = g()\nprint(next(it), it.send(21))",
    "options": [
      "ready None",
      "21 42",
      "ready 42",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "تصبح القيمة المرسلة بـsend هي قيمة تعبير yield المعلّق."
  },
  {
    "id": "py-15-031",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "لماذا يرفع it.send(5) خطأ إذا كان generator لم يبدأ بعد؟",
    "options": [
      "لأن send يقبل strings فقط",
      "لأن generator يجب تحويله إلى list أولًا",
      "لأن 5 قيمة سالبة ضمنيًا",
      "لأنه لا توجد نقطة yield معلّقة تستقبل 5"
    ],
    "answer": 3,
    "explanation": "يحتاج generator إلى priming بـnext أو send(None)."
  },
  {
    "id": "py-15-032",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "ماذا يحدث داخل generator عند close() إذا كان معلّقًا عند yield؟",
    "options": [
      "يُرفع GeneratorExit عند تلك النقطة، ويجب ألا ينتج قيمة أخرى",
      "يُستأنف كأن next استُدعي",
      "يُعاد من البداية",
      "يُرفع StopIteration داخل جسمه حتمًا"
    ],
    "answer": 0,
    "explanation": "إنتاج قيمة بعد GeneratorExit يسبب RuntimeError."
  },
  {
    "id": "py-15-033",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "لماذا توضع عمليات تنظيف الموارد داخل finally في generator؟",
    "options": [
      "لأن finally يمنع الاستنفاد",
      "لأن finally يُنفذ عند الانتهاء الطبيعي أو close أو انتشار استثناء",
      "لأن finally يحوّل generator إلى iterator قابل لإعادة البدء",
      "لأنه يُنفذ قبل أول yield دائمًا"
    ],
    "answer": 1,
    "explanation": "يضمن finally التنظيف رغم توقف التنفيذ عند yield."
  },
  {
    "id": "py-15-034",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "ماذا يفعل generator.throw(ValueError)؟",
    "options": [
      "يرمي generator نفسه في القمامة",
      "يعيد ValueError كقيمة عادية دائمًا",
      "يرفع الاستثناء عند نقطة yield المعلّقة داخل generator",
      "يغلق البرنامج فورًا حتمًا"
    ],
    "answer": 2,
    "explanation": "يمكن للـgenerator التقاط الاستثناء وإنتاج قيمة بديلة أو إنهاء نفسه."
  },
  {
    "id": "py-15-035",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "ما الذي يفوّضه yield from إضافة إلى القيم؟",
    "options": [
      "أسماء المتغيرات المحلية فقط",
      "تعريف الدالة الخارجية",
      "كل الاستثناءات دون مرورها بالـsubgenerator",
      "عمليات send وthrow وclose وقيمة return من subgenerator"
    ],
    "answer": 3,
    "explanation": "التفويض الكامل يجعل subgenerator يتصرف كامتداد للـgenerator الخارجي."
  },
  {
    "id": "py-15-036",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج list(outer()) عندما يعيد inner قيمة بـreturn؟",
    "code": "def inner():\n    yield 1\n    return 9\ndef outer():\n    result = yield from inner()\n    yield result\nprint(list(outer()))",
    "options": [
      "[1, 9]",
      "[1, None]",
      "[9]",
      "StopIteration"
    ],
    "answer": 0,
    "explanation": "قيمة return من inner تصبح قيمة تعبير yield from في outer."
  },
  {
    "id": "py-15-037",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "لماذا قد يكون تصميم iterable يعيد self من __iter__ مشكلة عند الحلقات المتداخلة؟",
    "options": [
      "لأن __iter__ يجب أن يعيد list",
      "لأن كل الحلقات تتشارك حالة iterator نفسها وتستهلك بعضها بعضًا",
      "لأن self لا يمكن تكراره",
      "لأن الحلقات المتداخلة ممنوعة مع iterators"
    ],
    "answer": 1,
    "explanation": "الأفضل أن يعيد iterable iterator مستقلًا لكل عملية تكرار."
  },
  {
    "id": "py-15-038",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "ما تكلفة itertools.tee المحتملة عند تباعد المستهلكين؟",
    "options": [
      "تحذف العناصر الأصلية",
      "تحوّل التسلسل إلى set",
      "قد تخزن عناصر كثيرة في الذاكرة حتى يلحق المستهلك الأبطأ",
      "تمنع استخدام next"
    ],
    "answer": 2,
    "explanation": "يحتاج tee إلى caching للعناصر التي قرأها فرع ولم يقرأها الآخر."
  },
  {
    "id": "py-15-039",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "لماذا قد يعطي itertools.groupby نتائج غير متوقعة على بيانات غير مرتبة؟",
    "options": [
      "لأنه يفرز البيانات تلقائيًا دائمًا",
      "لأنه يعمل مع strings فقط",
      "لأنه يحذف المفاتيح المكررة",
      "لأنه يجمع العناصر المتتالية ذات المفتاح نفسه فقط، لا كل العناصر عالميًا"
    ],
    "answer": 3,
    "explanation": "ينبغي فرز البيانات بالمفتاح قبل groupby إذا أردت تجميعًا شاملًا."
  },
  {
    "id": "py-15-040",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "متى يظهر الأثر الجانبي داخل generator expression؟",
    "options": [
      "عند استهلاك العنصر الذي ينفذ التعبير، لا عند إنشاء generator",
      "عند تعريف التعبير فورًا لكل العناصر",
      "عند حذف generator فقط",
      "لا يظهر أبدًا"
    ],
    "answer": 0,
    "explanation": "التقييم lazy يؤجل تنفيذ التعبير وآثاره الجانبية."
  },
  {
    "id": "py-15-041",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج استدعاء lambdas المنشأة داخل الحلقة التالية؟",
    "code": "gens = [(lambda: i) for i in range(3)]\nprint([g() for g in gens])",
    "options": [
      "[0, 1, 2]",
      "[2, 2, 2]",
      "[0, 0, 0]",
      "TypeError"
    ],
    "answer": 1,
    "explanation": "تلتقط lambdas المتغير i نفسه بالمرجع، وبعد الحلقة تكون قيمته الأخيرة 2."
  },
  {
    "id": "py-15-042",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "ماذا يحدث إذا تسرّب StopIteration من داخل جسم generator في Python 3 الحديث؟",
    "options": [
      "ينهي generator بصمت دائمًا",
      "يتحول إلى قيمة None",
      "يتحول إلى RuntimeError وفق PEP 479",
      "يُتجاهل ويستمر التنفيذ"
    ],
    "answer": 2,
    "explanation": "يمنع هذا التحويل الخلط بين انتهاء داخلي وانتهاء generator نفسه."
  },
  {
    "id": "py-15-043",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "ما الفرق الأساسي بين generator عادي وasync generator؟",
    "options": [
      "الثاني يعيد list دائمًا",
      "الأول يعمل في threads فقط",
      "لا فرق في طريقة الاستهلاك",
      "الثاني يُستهلك بـasync for وanext ويُعرّف بـasync def مع yield"
    ],
    "answer": 3,
    "explanation": "يتكامل async generator مع await وبيئة asynchronous."
  },
  {
    "id": "py-15-044",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "ما ناتج list(accumulate(...)) في الكود التالي؟",
    "code": "from itertools import accumulate\nprint(list(accumulate([1,2,3,4])))",
    "options": [
      "[1, 3, 6, 10]",
      "[1, 2, 3, 4]",
      "[10, 9, 7, 4]",
      "[1, 3, 5, 7]"
    ],
    "answer": 0,
    "explanation": "ينتج accumulate مجاميع تراكمية متتابعة."
  },
  {
    "id": "py-15-045",
    "topic": "Iterators and generators",
    "difficulty": "hard",
    "question": "لماذا لا يمكن استئناف generator بعد أن يرفع استثناءً غير ملتقط داخله؟",
    "options": [
      "لأن الاستثناء يحذف الدالة الأصلية",
      "لأن إطار تنفيذه يُغلق ويصبح مستنفدًا",
      "لأن next يتحول إلى send",
      "لأنه يعود تلقائيًا إلى أول yield"
    ],
    "answer": 1,
    "explanation": "بعد خروج استثناء من generator لا يمكن متابعة حالته المعلّقة."
  },
  {
    "id": "py-16-001",
    "topic": "Decorators",
    "difficulty": "easy",
    "question": "ما المقصود بـdecorator في Python؟",
    "options": [
      "تعليق يبدأ بـ# فوق الدالة",
      "نوع خاص من القوائم",
      "دالة تستقبل callable وتعيد callable يضيف سلوكًا أو يعدّله",
      "أمر لحذف الدالة بعد تنفيذها"
    ],
    "answer": 2,
    "explanation": "يعتمد decorator على أن الدوال كائنات يمكن تمريرها وإعادتها."
  },
  {
    "id": "py-16-002",
    "topic": "Decorators",
    "difficulty": "easy",
    "question": "ما المكافئ الدقيق لكتابة @dec فوق def f(): ...؟",
    "code": "@dec\ndef f():\n    pass",
    "options": [
      "dec = f(dec)",
      "f() = dec",
      "استدعاء f فورًا عند التعريف",
      "f = dec(f) بعد تعريف f"
    ],
    "answer": 3,
    "explanation": "تُطبق صيغة @ عند تعريف الدالة وتربط الاسم بالناتج."
  },
  {
    "id": "py-16-003",
    "topic": "Decorators",
    "difficulty": "easy",
    "question": "ما دور wrapper داخل decorator؟",
    "options": [
      "الدالة الداخلية التي تنفذ السلوك الإضافي وتستدعي الدالة الأصلية",
      "اسم آخر للـmodule",
      "قائمة وسائط الدالة",
      "نوع الاستثناء عند الفشل"
    ],
    "answer": 0,
    "explanation": "يعيد decorator غالبًا wrapper ليحل محل الدالة الأصلية."
  },
  {
    "id": "py-16-004",
    "topic": "Decorators",
    "difficulty": "easy",
    "question": "لماذا تصلح الدوال في Python أساسًا لبناء decorators؟",
    "options": [
      "لأنها لا تقبل وسائط",
      "لأنها first-class objects يمكن تمريرها وتخزينها وإعادتها",
      "لأنها تُنفذ تلقائيًا عند تعريفها",
      "لأن أسماءها ثابتة لا تتغير"
    ],
    "answer": 1,
    "explanation": "معاملة الدوال كقيم تتيح تغليفها بسلوك جديد."
  },
  {
    "id": "py-16-005",
    "topic": "Decorators",
    "difficulty": "easy",
    "question": "ماذا يجب أن يعيد decorator بسيط عادةً؟",
    "options": [
      "قيمة None دائمًا",
      "اسم الدالة كـstring فقط",
      "callable سيُربط باسم الدالة المزخرفة",
      "قائمة بكل الاستدعاءات"
    ],
    "answer": 2,
    "explanation": "إذا أعاد None أصبح اسم الدالة غير قابل للاستدعاء."
  },
  {
    "id": "py-16-006",
    "topic": "Decorators",
    "difficulty": "easy",
    "question": "متى يُطبق decorator على الدالة؟",
    "options": [
      "عند أول استدعاء فقط دائمًا",
      "عند انتهاء البرنامج",
      "عند استيراد أي module آخر",
      "عند تنفيذ تعريف الدالة، لا عند كل استدعاء لها لاحقًا"
    ],
    "answer": 3,
    "explanation": "يحدث التغليف وقت تعريف الدالة، بينما يعمل wrapper عند الاستدعاء."
  },
  {
    "id": "py-16-007",
    "topic": "Decorators",
    "difficulty": "easy",
    "question": "لماذا يستخدم wrapper غالبًا *args و**kwargs؟",
    "options": [
      "لتمرير أي وسائط موضعية ومسماة إلى الدالة الأصلية",
      "لمنع الدالة من قبول وسائط",
      "لتحويل كل الوسائط إلى strings",
      "لحذف الوسائط المكررة"
    ],
    "answer": 0,
    "explanation": "يجعل التوقيع المرن decorator قابلًا للاستخدام مع دوال مختلفة."
  },
  {
    "id": "py-16-008",
    "topic": "Decorators",
    "difficulty": "easy",
    "question": "لماذا يجب أن يعيد wrapper نتيجة الدالة الأصلية غالبًا؟",
    "options": [
      "لأن Python تفرض return في كل wrapper",
      "حتى لا يفقد المستدعي قيمة الإرجاع المتوقعة",
      "لتحويل النتيجة إلى None",
      "لمنع تنفيذ الدالة الأصلية"
    ],
    "answer": 1,
    "explanation": "إغفال return يجعل الدالة المزخرفة تعيد None ضمنيًا."
  },
  {
    "id": "py-16-009",
    "topic": "Decorators",
    "difficulty": "easy",
    "question": "ما الغرض الأساسي من functools.wraps؟",
    "options": [
      "تسريع الدالة تلقائيًا",
      "منع استدعاء الدالة أكثر من مرة",
      "نسخ بيانات الدالة الأصلية مثل __name__ و__doc__ إلى wrapper",
      "تحويل الدالة إلى class"
    ],
    "answer": 2,
    "explanation": "يحافظ wraps على هوية الدالة الظاهرة لأدوات الفحص والتوثيق."
  },
  {
    "id": "py-16-010",
    "topic": "Decorators",
    "difficulty": "easy",
    "question": "ماذا يحدث إذا كتبت @dec() بينما dec decorator عادي يستقبل دالة؟",
    "code": "def dec(fn):\n    return fn\n@dec()\ndef f():\n    pass",
    "options": [
      "يعمل دائمًا بالطريقة نفسها",
      "يُتجاهل القوسان",
      "تتحول الدالة إلى generator",
      "يُستدعى dec() أولًا وقد يفشل أو يعيد شيئًا غير مناسب كـdecorator"
    ],
    "answer": 3,
    "explanation": "الأقواس تعني استدعاء factory، بينما decorator العادي يُستخدم دون أقواس."
  },
  {
    "id": "py-16-011",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "ما ناتج inc(2) بعد تزيينها بـtwice؟",
    "code": "def twice(fn):\n    def wrapper(x):\n        return fn(x) + fn(x)\n    return wrapper\n@twice\ndef inc(x): return x + 1\nprint(inc(2))",
    "options": [
      "6",
      "3",
      "4",
      "5"
    ],
    "answer": 0,
    "explanation": "يستدعي wrapper الدالة مرتين: 3 + 3."
  },
  {
    "id": "py-16-012",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "كيف يحتفظ decorator بعدّاد لعدد استدعاءات الدالة بين الاستدعاءات؟",
    "options": [
      "بمتغير محلي داخل wrapper يُنشأ من جديد كل مرة",
      "بمتغير في closure يحيط بـwrapper ويُعدّل مع nonlocal عند الحاجة",
      "باسم الدالة الأصلية",
      "بقيمة return وحدها"
    ],
    "answer": 1,
    "explanation": "يبقى متغير الـclosure حيًا ما دام wrapper موجودًا، فيصلح لحفظ حالة decorator."
  },
  {
    "id": "py-16-013",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "في أي ترتيب تُطبق decorators المكدسة التالية؟",
    "code": "def a(fn): return fn\ndef b(fn): return fn\n@a\n@b\ndef f(): pass",
    "options": [
      "يُطبق a أولًا ثم b",
      "يُطبقان في الوقت نفسه دون ترتيب",
      "يُطبق b أولًا ثم a، فيصبح f = a(b(f))",
      "يُطبق الأقرب لاسم f أخيرًا"
    ],
    "answer": 2,
    "explanation": "الأقرب إلى تعريف الدالة هو أول ما يغلفها."
  },
  {
    "id": "py-16-014",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "ما ترتيب بدء التنفيذ عند استدعاء f في المثال التالي؟",
    "code": "def a(fn):\n    def w(): print('a'); return fn()\n    return w\ndef b(fn):\n    def w(): print('b'); return fn()\n    return w\n@a\n@b\ndef f(): print('f')\nf()",
    "options": [
      "b ثم a ثم f",
      "f ثم b ثم a",
      "a ثم f ثم b",
      "a ثم b ثم f"
    ],
    "answer": 3,
    "explanation": "الغلاف الخارجي a يبدأ أولًا، ثم b، ثم الدالة الأصلية."
  },
  {
    "id": "py-16-015",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "ما بنية decorator factory مثل @repeat(3)؟",
    "code": "@repeat(3)\ndef greet():\n    print('hi')",
    "options": [
      "دالة تستقبل إعدادات وتعيد decorator يستقبل الدالة ويعيد wrapper",
      "دالة تستقبل الدالة الأصلية مباشرة فقط",
      "class لا يمكن استدعاؤه",
      "wrapper بلا دالة أصلية"
    ],
    "answer": 0,
    "explanation": "توجد ثلاث طبقات: factory ثم decorator ثم wrapper."
  },
  {
    "id": "py-16-016",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "كيف يعمل class-based decorator عند تعريف __init__ و__call__؟",
    "options": [
      "يُنفذ __call__ عند تعريف الـclass فقط",
      "يحفظ __init__ الدالة، ويُنفذ __call__ عند استدعاء الكائن المزخرف",
      "يحوّل الدالة إلى instance attribute",
      "يمنع تمرير الوسائط"
    ],
    "answer": 1,
    "explanation": "يصبح كائن الـdecorator هو البديل القابل للاستدعاء."
  },
  {
    "id": "py-16-017",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "عند تزيين method داخل class، ما الذي يستقبله wrapper كأول وسيط عند obj.method()؟",
    "options": [
      "الـclass دائمًا بدل الكائن",
      "اسم الـmethod",
      "الكائن obj في موضع self ضمن args",
      "لا يستقبل شيئًا"
    ],
    "answer": 2,
    "explanation": "تبقى آلية ربط method كما هي إذا مرر wrapper الوسائط."
  },
  {
    "id": "py-16-018",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "لماذا يساعد wraps أدوات مثل inspect.signature؟",
    "options": [
      "لأنه يحوّل التوقيع إلى string ثابت",
      "لأنه يلغي وسائط الدالة",
      "لأنه يمنع الفحص",
      "لأنه يضبط __wrapped__ فيتبع inspect الدالة الأصلية لاستنتاج التوقيع"
    ],
    "answer": 3,
    "explanation": "يتيح __wrapped__ تتبع سلسلة التغليف إلى الأصل."
  },
  {
    "id": "py-16-019",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "أي استخدام مناسب لـdecorator قياس الزمن؟",
    "options": [
      "تغليف دوال متعددة لقياس مدة تنفيذها دون تكرار كود القياس داخلها",
      "تغيير أسماء المتغيرات المحلية",
      "إنشاء قاعدة بيانات",
      "منع الدوال من إعادة قيم"
    ],
    "answer": 0,
    "explanation": "يفصل decorator اهتمامًا جانبيًا عن منطق الدالة الأساسي."
  },
  {
    "id": "py-16-020",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "ما الفكرة في retry decorator؟",
    "options": [
      "تنفيذ الدالة مرة واحدة دائمًا",
      "إعادة استدعاء الدالة عند استثناءات محددة حتى حد معين",
      "تجاهل كل الأخطاء نهائيًا",
      "تحويل الاستثناء إلى قيمة ناجحة دائمًا"
    ],
    "answer": 1,
    "explanation": "يعالج retry الفشل المؤقت مع حد وسياسة واضحة."
  },
  {
    "id": "py-16-021",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "ماذا يفعل functools.lru_cache؟",
    "code": "from functools import lru_cache\n@lru_cache\ndef square(x):\n    return x * x",
    "options": [
      "يحذف الدالة بعد أول استدعاء",
      "يفرز وسائط الدالة",
      "يحفظ نتائج الاستدعاءات السابقة ليعيدها عند تكرار الوسائط نفسها",
      "يحوّل الدالة إلى generator"
    ],
    "answer": 2,
    "explanation": "التخزين المؤقت يفيد الدوال النقية المكلفة ذات المدخلات المتكررة."
  },
  {
    "id": "py-16-022",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "كيف يمكن لـdecorator تعديل مدخلات الدالة قبل تنفيذها؟",
    "options": [
      "يغيّر كود الدالة الأصلية نصيًا",
      "يعدّل أسماء المتغيرات المحلية مباشرة",
      "لا يمكنه إلا تعديل النتيجة",
      "يعالج args أو kwargs داخل wrapper ثم يمرر القيم المعدلة إلى fn"
    ],
    "answer": 3,
    "explanation": "يتحكم wrapper في الاستدعاء الفعلي للدالة الأصلية."
  },
  {
    "id": "py-16-023",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "في decorator تحقق من الصلاحية، ما السلوك الصحيح عند رفض الوصول؟",
    "options": [
      "رفع استثناء مناسب أو إعادة رد رفض دون تنفيذ الدالة المحمية",
      "تنفيذ الدالة ثم إخفاء نتيجتها فقط",
      "حذف الدالة من الـmodule",
      "تحويل المستخدم إلى admin"
    ],
    "answer": 0,
    "explanation": "يجب أن يمنع الحارس تنفيذ العملية غير المصرح بها."
  },
  {
    "id": "py-16-024",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "ما الفرق بين functools.partial وdecorator؟",
    "options": [
      "partial يضيف __name__ فقط",
      "partial يثبّت بعض وسائط callable، بينما decorator يغلف callable بسلوك جديد",
      "decorator لا يستطيع إعادة callable",
      "لا فرق بينهما"
    ],
    "answer": 1,
    "explanation": "قد يتشابهان في إنتاج callable جديد لكن الغرض والآلية مختلفان."
  },
  {
    "id": "py-16-025",
    "topic": "Decorators",
    "difficulty": "medium",
    "question": "لماذا يفيد lru_cache في دالة Fibonacci تكرارية؟",
    "options": [
      "لأنه يحوّل recursion إلى loop تلقائيًا",
      "لأنه يلغي الحاجة إلى حالة أساسية",
      "لأنه يعيد استخدام نتائج subproblems المحسوبة بدل إعادة حسابها أسيًا",
      "لأنه يخزن كود الدالة فقط"
    ],
    "answer": 2,
    "explanation": "تتداخل المسائل الفرعية، فيختصر cache العمل المكرر."
  },
  {
    "id": "py-16-026",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "لماذا يسبب استخدام decorator factory دون أقواس خطأ أو سلوكًا غير مقصود؟",
    "code": "def repeat(times):\n    def dec(fn):\n        return fn\n    return dec\n@repeat\ndef greet():\n    pass",
    "options": [
      "لأن Python تمنع factories",
      "لأن wrapper يُنفذ فورًا دائمًا",
      "لأن الاسم يتحول إلى None حتمًا",
      "لأن الدالة الأصلية تُمرر كوسيط إعداد بدل أن يستقبلها decorator العائد"
    ],
    "answer": 3,
    "explanation": "@factory تعني factory(f)، بينما @factory() تعني factory()(f)."
  },
  {
    "id": "py-16-027",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "ما الذي ينسخه functools.wraps إضافة إلى __name__ و__doc__؟",
    "options": [
      "سمات مثل __module__ و__qualname__ و__annotations__ ويحدّث __dict__ ويضبط __wrapped__",
      "المتغيرات المحلية للدالة",
      "قيم وسائط الاستدعاءات السابقة",
      "كود الدالة كـbytecode جديد"
    ],
    "answer": 0,
    "explanation": "ينقل wraps metadata المهمة من الأصل إلى wrapper."
  },
  {
    "id": "py-16-028",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "ماذا يحدث عند تطبيق decorator على class؟",
    "options": [
      "يُطبق تلقائيًا على كل method فقط",
      "يستقبل decorator الـclass ويعيد class أو بديلًا يرتبط به الاسم",
      "يُمنع ذلك في Python",
      "يتحول الـclass إلى دالة عادية دائمًا"
    ],
    "answer": 1,
    "explanation": "الـclasses كائنات قابلة للتمرير والتغليف مثل الدوال."
  },
  {
    "id": "py-16-029",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "لماذا قد يفشل class-based decorator بسيط عند تزيين method إذا لم ينفذ __get__؟",
    "options": [
      "لأن methods لا تقبل decorators",
      "لأن __call__ لا يعمل داخل class",
      "لأن كائن الـdecorator لا يتصرف كـdescriptor لربط self تلقائيًا مثل function",
      "لأن self يتحول إلى string"
    ],
    "answer": 2,
    "explanation": "الدوال descriptors؛ البديل غير الدالي يحتاج __get__ ليحاكي الربط."
  },
  {
    "id": "py-16-030",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "ما أثر lru_cache(maxsize=None)؟",
    "options": [
      "تعطيل cache تمامًا",
      "حفظ نتيجة واحدة فقط",
      "حذف النتائج بعد كل استدعاء",
      "cache غير محدود قد ينمو باستمرار مع تنوع الوسائط"
    ],
    "answer": 3,
    "explanation": "غياب الحد قد يسبب استهلاك ذاكرة متزايدًا."
  },
  {
    "id": "py-16-031",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "متى تكون وسائط دالة مزخرفة بـlru_cache غير صالحة؟",
    "code": "from functools import lru_cache\n@lru_cache\ndef total(values):\n    return sum(values)\ntotal([1, 2])",
    "options": [
      "إذا كانت unhashable مثل list",
      "إذا كانت أعدادًا صحيحة",
      "إذا كانت strings قصيرة",
      "إذا زاد عددها عن واحد دائمًا"
    ],
    "answer": 0,
    "explanation": "يستخدم cache الوسائط كمفاتيح، فيحتاج إلى hash."
  },
  {
    "id": "py-16-032",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "في @a(1) فوق @b(2)، ما ترتيب تقييم a(1) وb(2) وترتيب التطبيق؟",
    "options": [
      "تُقيّم وتُطبق كلها من الأسفل فقط",
      "تُقيّم تعبيرات decorators من الأعلى إلى الأسفل، ثم تُطبق من الأسفل إلى الأعلى",
      "تُطبق a قبل تقييم b(2)",
      "لا تُقيّم إلا عند استدعاء الدالة"
    ],
    "answer": 1,
    "explanation": "يفصل Python تقييم تعبيرات decorator عن تطبيقها على الدالة."
  },
  {
    "id": "py-16-033",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "كيف تتجنب late binding عند إنشاء decorators داخل loop تعتمد على متغير الحلقة؟",
    "options": [
      "استخدام global دائمًا",
      "حذف المتغير بعد كل دورة",
      "ربط القيمة الحالية كوسيط افتراضي أو تمريرها إلى factory تنشئ closure مستقلًا",
      "تحويل decorator إلى list"
    ],
    "answer": 2,
    "explanation": "تلتقط closures المتغير بالمرجع، فيلزم تثبيت القيمة لكل نسخة."
  },
  {
    "id": "py-16-034",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "لماذا يحتاج decorator لدالة async غالبًا إلى async def wrapper؟",
    "code": "def dec(fn):\n    async def wrapper(*args, **kwargs):\n        return await fn(*args, **kwargs)\n    return wrapper",
    "options": [
      "لأن async def لا تقبل decorators",
      "لتحويل النتيجة إلى list",
      "لمنع تنفيذ الدالة",
      "ليتمكن من await الدالة الأصلية والحفاظ على سلوك coroutine"
    ],
    "answer": 3,
    "explanation": "wrapper العادي قد يعيد coroutine دون انتظار اكتمال المنطق المحيط."
  },
  {
    "id": "py-16-035",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "ما الفرق بين wrapper يعيد fn(...) وwrapper يستخدم yield from fn(...) عند تزيين generator؟",
    "options": [
      "الثاني يجعل wrapper نفسه generator ويفوّض القيم وعمليات التحكم",
      "الأول يلغي generator دائمًا",
      "الثاني يبني list فورًا",
      "لا فرق في أي حالة"
    ],
    "answer": 0,
    "explanation": "اختيار الصيغة يحدد طبيعة الكائن العائد وسلوك التفويض."
  },
  {
    "id": "py-16-036",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "ما وظيفة functools.singledispatch؟",
    "options": [
      "تنفيذ الدالة مرة واحدة فقط في البرنامج",
      "اختيار تنفيذ دالة بحسب نوع الوسيط الأول مع تنفيذ افتراضي",
      "فرز الدوال بحسب الاسم",
      "منع تعدد الأنواع"
    ],
    "answer": 1,
    "explanation": "يوفر singledispatch آلية generic function قائمة على النوع."
  },
  {
    "id": "py-16-037",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "ماذا تعيد inspect.unwrap لدالة مزخرفة بـwraps؟",
    "options": [
      "اسم wrapper فقط",
      "قائمة الوسائط",
      "الدالة الأصلية في نهاية سلسلة __wrapped__",
      "نسخة جديدة من الدالة"
    ],
    "answer": 2,
    "explanation": "يتبع unwrap روابط __wrapped__ حتى الأصل."
  },
  {
    "id": "py-16-038",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "عند تزيين دالة recursive، لماذا تمر الاستدعاءات الداخلية عبر wrapper عادةً؟",
    "code": "from functools import cache\n@cache\ndef fib(n):\n    return n if n < 2 else fib(n-1) + fib(n-2)",
    "options": [
      "لأن Python تستبدل bytecode الدالة",
      "لأن recursion ممنوع دون decorator",
      "لأن wrapper ينسخ نفسه داخل كل استدعاء",
      "لأن الاسم العام للدالة أصبح مرتبطًا بـwrapper الذي تستدعيه الدالة باسمها"
    ],
    "answer": 3,
    "explanation": "الاستدعاء الذاتي بالاسم يصل إلى الكائن المزخرف لا الأصل مباشرة."
  },
  {
    "id": "py-16-039",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "ما المقصود بأن يكون decorator شفافًا تجاه الاستثناءات؟",
    "options": [
      "ألا يبتلع استثناءات الدالة الأصلية أو يحوّلها دون قصد، مع الحفاظ على traceback مفيد",
      "أن يحوّل كل استثناء إلى None",
      "أن يمنع الدالة من رفع أي خطأ",
      "أن يعيد تنفيذ الدالة حتى تنجح دائمًا"
    ],
    "answer": 0,
    "explanation": "الشفافية تعني ألا يغيّر التغليف عقد الأخطاء الذي يعتمد عليه المستدعي إلا بسياسة معلنة."
  },
  {
    "id": "py-16-040",
    "topic": "Decorators",
    "difficulty": "hard",
    "question": "ما ناتج f() مع decorator factory مكدس في الكود التالي؟",
    "code": "def tag(text):\n    def dec(fn):\n        def wrapper(): return text + fn()\n        return wrapper\n    return dec\n@tag('A')\n@tag('B')\ndef f(): return 'C'\nprint(f())",
    "options": [
      "BAC",
      "ABC",
      "CBA",
      "ACB"
    ],
    "answer": 1,
    "explanation": "يغلف B الدالة أولًا ثم A، فيبدأ wrapper الخارجي A ثم B ثم C."
  },
  {
    "id": "py-17-001",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "ما الغرض الأساسي من Type Hints في Python؟",
    "options": [
      "توثيق الأنواع المتوقعة ومساعدة أدوات التحليل والمحررات على اكتشاف الأخطاء",
      "فرض الأنواع إجبارياً وقت التشغيل وتحويل القيم تلقائياً",
      "تسريع تنفيذ كل دالة تلقائياً",
      "استبدال اختبارات الوحدة بالكامل"
    ],
    "answer": 0,
    "explanation": "Type Hints لا تُنفّذ كفحص إجباري افتراضياً؛ فائدتها للقراءة والتحليل الساكن مثل mypy."
  },
  {
    "id": "py-17-002",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "ما نوع القيمة المرجعة المعلن في الدالة التالية؟",
    "code": "def greet(name: str) -> str:\n    return 'Hello ' + name",
    "options": [
      "None",
      "list[str]",
      "str",
      "Any"
    ],
    "answer": 2,
    "explanation": "ما يأتي بعد السهم -> هو Annotation لنوع الإرجاع، وهو هنا str."
  },
  {
    "id": "py-17-003",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "ماذا تعني كتابة x: int = 5؟",
    "options": [
      "تحويل أي قيمة لاحقة إلى int قسراً",
      "إعلان أن x متوقع أن يكون int مع إسناد 5 إليه",
      "جعل x ثابتاً لا يتغير",
      "حذف x بعد أول استخدام"
    ],
    "answer": 1,
    "explanation": "Annotation المتغير يصف النوع المتوقع ولا يحوّل القيم ولا يجعل المتغير ثابتاً."
  },
  {
    "id": "py-17-004",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "أي Annotation يصف قائمة عناصرها أعداد صحيحة في Python الحديثة؟",
    "options": [
      "list(int)",
      "int[list]",
      "list->int",
      "list[int]"
    ],
    "answer": 3,
    "explanation": "منذ Python 3.9 يمكن استخدام list[int] مباشرة كـ Generic Alias."
  },
  {
    "id": "py-17-005",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "أي Annotation يصف قاموساً مفاتيحه str وقيمه float؟",
    "options": [
      "dict[str, float]",
      "dict(float, str)",
      "str[dict, float]",
      "dict[str:float]"
    ],
    "answer": 0,
    "explanation": "في dict[K, V] الأول نوع المفتاح والثاني نوع القيمة."
  },
  {
    "id": "py-17-006",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "ماذا يعني Optional[str]؟",
    "options": [
      "str فقط لكنه اختياري الحضور في الاستدعاء دائماً",
      "قائمة اختيارية من str",
      "str أو None",
      "str لا يمكن أن يكون فارغاً"
    ],
    "answer": 2,
    "explanation": "Optional[X] اختصار لـ X | None، ولا يعني وحده وجود قيمة افتراضية."
  },
  {
    "id": "py-17-007",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "ماذا تعني كتابة int | str في Annotation؟",
    "options": [
      "جمع int مع str وقت التشغيل",
      "القيمة قد تكون int أو str",
      "القيمة int وstr في الوقت نفسه",
      "تحويل str إلى int تلقائياً"
    ],
    "answer": 1,
    "explanation": "عامل | في سياق الأنواع يعني Union منذ Python 3.10."
  },
  {
    "id": "py-17-008",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "ماذا يعني -> None في تعريف دالة؟",
    "options": [
      "الدالة لا يمكن استدعاؤها",
      "الدالة ترجع قائمة فارغة",
      "الدالة تحذف وسائطها",
      "الدالة لا ترجع قيمة ذات معنى، وإرجاعها الضمني None"
    ],
    "answer": 3,
    "explanation": "الدوال بلا return ترجع None، وإعلان -> None يوضح ذلك."
  },
  {
    "id": "py-17-009",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "أي Annotation يصف Tuple ثابتاً عنصراه int ثم str؟",
    "options": [
      "tuple[int, str]",
      "tuple[int, ...]",
      "tuple[str, int]",
      "list[int, str]"
    ],
    "answer": 0,
    "explanation": "ترتيب الأنواع داخل tuple[...] يقابل ترتيب العناصر وعددها الثابت."
  },
  {
    "id": "py-17-010",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "ماذا يعني tuple[int, ...]؟",
    "options": [
      "Tuple من عنصرين فقط: int ونقاط",
      "Tuple فارغ دائماً",
      "Tuple بأي عدد من عناصر int",
      "قائمة int قابلة للتعديل"
    ],
    "answer": 2,
    "explanation": "النقاط ... تعني عدداً متغيراً من العناصر من النوع نفسه."
  },
  {
    "id": "py-17-011",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "أي Annotation يصف مجموعة نصوص؟",
    "options": [
      "set(str)",
      "set[str]",
      "str[set]",
      "dict[str]"
    ],
    "answer": 1,
    "explanation": "set[T] يصف مجموعة عناصرها من النوع T."
  },
  {
    "id": "py-17-012",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "ماذا يعني النوع Any من typing؟",
    "options": [
      "نوع لا يقبل أي قيمة",
      "نوع خاص بالأرقام فقط",
      "قيمة فارغة مثل None",
      "أي نوع مقبول، ويتوقف التحليل الساكن تقريباً عن فحصه"
    ],
    "answer": 3,
    "explanation": "Any يسمح بأي عملية من منظور المدقق، لذا يضعف أمان الأنواع إن أُفرط فيه."
  },
  {
    "id": "py-17-013",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "من أين تُستورد Optional وCallable عادة؟",
    "options": [
      "from typing import Optional, Callable",
      "from types import Optional, Callable",
      "import annotations",
      "from collections import Optional, Callable"
    ],
    "answer": 0,
    "explanation": "وحدة typing توفر أدوات الأنواع المتقدمة، بينما list[int] مدمج حديثاً."
  },
  {
    "id": "py-17-014",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "كيف تصل إلى Annotations دالة f وقت التشغيل؟",
    "options": [
      "f.annotations()",
      "type(f).hints",
      "f.__annotations__",
      "f.__types__"
    ],
    "answer": 2,
    "explanation": "تُحفظ Annotations في __annotations__ ما لم تُؤجّل بتوجيه future."
  },
  {
    "id": "py-17-015",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "ما ناتج الاستدعاء رغم Annotation؟",
    "code": "def f(x: int):\n    return x\nprint(f('a'))",
    "options": [
      "TypeError دائماً",
      "a",
      "0",
      "None"
    ],
    "answer": 1,
    "explanation": "Python لا يفرض Annotation وقت التشغيل، فيمرر str كما هو."
  },
  {
    "id": "py-17-016",
    "topic": "Type hints",
    "difficulty": "easy",
    "question": "ماذا يعني Literal['red', 'green']؟",
    "options": [
      "قائمة لونين قابلة للتوسع",
      "أي str يحتوي red",
      "نوع لون جديد وقت التشغيل",
      "القيمة يجب أن تكون إحدى هاتين القيمتين حرفياً"
    ],
    "answer": 3,
    "explanation": "Literal يقيّد القيم المسموحة بقيم محددة يفحصها المحلل الساكن."
  },
  {
    "id": "py-17-017",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "ماذا يصف Callable[[int, str], bool]؟",
    "options": [
      "دالة تأخذ int وstr وترجع bool",
      "قائمة فيها int وstr وbool",
      "دالة ترجع int وstr",
      "كلاس يرث bool"
    ],
    "answer": 0,
    "explanation": "في Callable[[Args], Return] القائمة للوسائط والأخير للإرجاع."
  },
  {
    "id": "py-17-018",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "لماذا يُفضّل Iterable[int] على list[int] لوسيط يُقرأ مرة واحدة فقط؟",
    "options": [
      "يجعل الوسيط قابلاً للتعديل دائماً",
      "يفرض أن يكون الوسيط list تحديداً",
      "يقبل list وtuple وgenerator وغيرها ممن يمكن تكراره",
      "يحوّل الوسيط إلى list تلقائياً"
    ],
    "answer": 2,
    "explanation": "استخدام أعم واجهة كافية يوسع القبول ويقلل الارتباط بنوع محدد."
  },
  {
    "id": "py-17-019",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "متى يكون Mapping[str, int] أنسب من dict[str, int] لوسيط؟",
    "options": [
      "عند الحاجة لإضافة مفاتيح",
      "عند الحاجة للقراءة فقط دون تعديل القاموس",
      "عندما تكون القيم نصوصاً",
      "عندما نريد ترتيباً عكسياً"
    ],
    "answer": 1,
    "explanation": "Mapping واجهة قراءة، بينما dict يوحي بإمكان التعديل."
  },
  {
    "id": "py-17-020",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "ما فائدة TypeVar في دالة ترجع عنصراً من قائمة؟",
    "code": "from typing import TypeVar\nT = TypeVar('T')\ndef first(xs: list[T]) -> T: ...",
    "options": [
      "تحويل كل العناصر إلى str",
      "جعل القائمة ثابتة الطول",
      "منع القائمة الفارغة وقت التشغيل",
      "ربط نوع العنصر بنوع الإرجاع نفسه"
    ],
    "answer": 3,
    "explanation": "T متغير نوعي يجعل first(list[int]) ترجع int وfirst(list[str]) ترجع str."
  },
  {
    "id": "py-17-021",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "كيف تجعل كلاس Box عاماً على نوع محتواه؟",
    "options": [
      "class Box(Generic[T]): ... مع تعريف T بـ TypeVar",
      "class Box(T): ... دون أي تعريف",
      "class Box[object]: ... فقط",
      "باستخدام Any في كل مكان حتماً"
    ],
    "answer": 0,
    "explanation": "الوراثة من Generic[T] تسمح بكتابة Box[int] وربط الأنواع داخلياً."
  },
  {
    "id": "py-17-022",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "ما فكرة Protocol في typing؟",
    "options": [
      "بروتوكول شبكة لنقل الأنواع",
      "كلاس لا يمكن إنشاء نسخ منه أبداً",
      "وصف واجهة بنيوية: يكفي أن يملك الكائن الطرق المطلوبة دون وراثة صريحة",
      "بديل عن الاستثناءات"
    ],
    "answer": 2,
    "explanation": "Protocol يحقق Structural Typing، فالتوافق بالشكل لا بالوراثة."
  },
  {
    "id": "py-17-023",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "ماذا يعني Final في x: Final = 10؟",
    "options": [
      "x يُحذف بعد القراءة",
      "لا ينبغي إعادة إسناد x، ويحذر المحلل الساكن عند مخالفة ذلك",
      "x يصبح خاصاً تماماً وقت التشغيل",
      "قيمة x تُجمّد بعمق إن كانت قائمة"
    ],
    "answer": 1,
    "explanation": "Final إشارة للمدقق الساكن، ولا يجعل الكائن نفسه غير قابل للتعديل بعمق."
  },
  {
    "id": "py-17-024",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "متى تستخدم ClassVar داخل كلاس؟",
    "options": [
      "لجعل المتغير خاصاً",
      "لتحويل المتغير إلى دالة",
      "لمنع الوراثة",
      "لتمييز متغير يخص الكلاس نفسه لا كل نسخة، خاصة مع dataclass"
    ],
    "answer": 3,
    "explanation": "ClassVar يوضح أن الحقل ليس حقل نسخة، فتتجاهله dataclass كحقل عادي."
  },
  {
    "id": "py-17-025",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "ما فائدة TypedDict؟",
    "options": [
      "وصف قاموس بمفاتيح معروفة وأنواع قيم محددة لكل مفتاح",
      "تحويل القاموس إلى كلاس وقت التشغيل",
      "فرض ترتيب المفاتيح أبجدياً",
      "منع إضافة أي مفتاح وقت التشغيل فعلياً"
    ],
    "answer": 0,
    "explanation": "TypedDict يفيد مع بيانات JSON ذات بنية معروفة دون إنشاء كلاس."
  },
  {
    "id": "py-17-026",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "ما ميزة NamedTuple المُنمّطة؟",
    "options": [
      "قاموس قابل للتعديل",
      "قائمة ثابتة الطول فقط",
      "Tuple بأسماء حقول وأنواع معلنة وإمكان الوصول بالاسم أو الفهرس",
      "كلاس بلا __init__"
    ],
    "answer": 2,
    "explanation": "class Point(NamedTuple): x: int; y: int يعطي حقولاً مسماة مع سلوك tuple."
  },
  {
    "id": "py-17-027",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "ما الغرض من @overload؟",
    "options": [
      "تنفيذ الدالة عدة مرات",
      "وصف توقيعات متعددة مقبولة لدالة واحدة للمحلل الساكن",
      "استبدال الوراثة المتعددة",
      "تسريع الاستدعاء"
    ],
    "answer": 1,
    "explanation": "تُكتب توقيعات overload للمدقق، ثم تنفيذ واحد فعلي يعالج الحالات."
  },
  {
    "id": "py-17-028",
    "topic": "Type hints",
    "difficulty": "medium",
    "question": "ماذا تفعل cast(int, value)؟",
    "options": [
      "تحوّل value إلى int فعلياً",
      "تتحقق وترمي خطأ عند المخالفة",
      "تحذف value",
      "تخبر المحلل الساكن أن يعامل value كـ int دون تحويل وقت التشغيل"
    ],
    "answer": 3,
    "explanation": "cast لا يغير القيمة؛ هو تأكيد للمحلل ويجب أن يكون مبرراً."
  },
  {
    "id": "py-17-029",
    "topic": "Type hints",
    "difficulty": "hard",
    "question": "ما فائدة ParamSpec في Decorator؟",
    "options": [
      "الحفاظ على توقيع وسائط الدالة المزخرفة عند إعلان نوع الـ wrapper",
      "تحديد عدد مرات التنفيذ",
      "تحويل الوسائط إلى قاموس",
      "منع استخدام kwargs"
    ],
    "answer": 0,
    "explanation": "ParamSpec يلتقط قائمة الوسائط كاملة فيبقى التوقيع دقيقاً للمدقق."
  },
  {
    "id": "py-17-030",
    "topic": "Type hints",
    "difficulty": "hard",
    "question": "متى يكون Self أنسب من اسم الكلاس كنوع إرجاع لطريقة Builder؟",
    "options": [
      "عندما ترجع الطريقة None",
      "عندما تكون الطريقة staticmethod فقط",
      "عندما ترجع الطريقة نسخة من الكلاس نفسه وتريد الحفاظ على نوع الكلاس الفرعي",
      "عندما لا توجد وراثة إطلاقاً ولا إرجاع"
    ],
    "answer": 2,
    "explanation": "Self من typing يعبّر عن نوع النسخة الحالية بدقة مع الوراثة."
  },
  {
    "id": "py-17-031",
    "topic": "Type hints",
    "difficulty": "hard",
    "question": "ما فائدة TypeGuard في دالة فحص؟",
    "options": [
      "منع تنفيذ الدالة",
      "إخبار المحلل أن نجاح الفحص يضيّق نوع القيمة في الفرع التالي",
      "تحويل القيمة تلقائياً",
      "جعل الفحص أسرع دائماً"
    ],
    "answer": 1,
    "explanation": "دالة ترجع TypeGuard[X] تساعد المدقق على Narrowing بعد شرط if."
  },
  {
    "id": "py-17-032",
    "topic": "Type hints",
    "difficulty": "hard",
    "question": "ما الفرق الدقيق بين Never وNoReturn؟",
    "options": [
      "هما اسمان لقائمة فارغة",
      "Never يعني None وNoReturn يعني int",
      "NoReturn يمنع الاستدعاء أصلاً",
      "Never نوع لا قيمة له ويصلح لمواضع الأنواع، وNoReturn يصف دالة لا ترجع طبيعياً"
    ],
    "answer": 3,
    "explanation": "حديثاً يُفضّل Never عموماً، وNoReturn تاريخي لإرجاع الدوال التي ترمي أو تنهي."
  },
  {
    "id": "py-17-033",
    "topic": "Type hints",
    "difficulty": "hard",
    "question": "ماذا يفعل Annotated[int, 'positive'] وحده؟",
    "options": [
      "يرفق Metadata بالنوع دون فرض أن العدد موجب وقت التشغيل أو ساكناً تلقائياً",
      "يرفض الأعداد السالبة تلقائياً",
      "يحوّل السالب إلى موجب",
      "يحذف Annotation"
    ],
    "answer": 0,
    "explanation": "Annotated يحمل معلومات إضافية قد تستخدمها مكتبات تحقق، لكنه لا يتحقق بنفسه."
  },
  {
    "id": "py-17-034",
    "topic": "Type hints",
    "difficulty": "hard",
    "question": "ما أثر from __future__ import annotations؟",
    "options": [
      "فرض الأنواع وقت التشغيل",
      "حذف كل Annotations",
      "تأجيل تقييم Annotations فتُحفظ كنصوص وتسهّل Forward References",
      "تحويل الأنواع إلى JSON"
    ],
    "answer": 2,
    "explanation": "مع التأجيل لا تُقيّم التعبيرات فوراً، فيمكن الإشارة لكلاس لم يُعرّف بعد."
  },
  {
    "id": "py-17-035",
    "topic": "Type hints",
    "difficulty": "hard",
    "question": "لماذا list[int] ليست بديلاً آمناً عن list[object] رغم أن int فرع من object؟",
    "options": [
      "لأن int ليس object",
      "لأن list قابلة للتعديل فهي Invariant؛ وإلا أمكن إدخال str في قائمة int",
      "لأن القوائم لا تقبل Annotations",
      "لأن object لا يوجد في Python"
    ],
    "answer": 1,
    "explanation": "التعديل يجعل التباين غير آمن، بينما Sequence للقراءة Covariant."
  },
  {
    "id": "py-18-001",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ما الفرق بين re.match وre.search؟",
    "options": [
      "match أسرع دائماً وsearch للملفات فقط",
      "search يطابق النص كاملاً حتماً",
      "لا فرق بينهما",
      "match يبحث من بداية النص فقط، وsearch يبحث في أي موضع"
    ],
    "answer": 3,
    "explanation": "re.match يثبّت المحاولة عند البداية، بينما search يمسح المواضع."
  },
  {
    "id": "py-18-002",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا ترجع re.findall(r'\\d+', 'a12 b3')؟",
    "options": [
      "['12', '3']",
      "['1', '2', '3']",
      "[12, 3]",
      "'123'"
    ],
    "answer": 0,
    "explanation": "findall ترجع كل المطابقات غير المتداخلة كنصوص، و\\d+ يجمع الأرقام المتتالية."
  },
  {
    "id": "py-18-003",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا تطابق النقطة . افتراضياً في Regex؟",
    "options": [
      "أي رقم فقط",
      "نقطة حرفية فقط",
      "أي حرف عدا سطر جديد \\n",
      "بداية النص"
    ],
    "answer": 2,
    "explanation": "النقطة Wildcard، ويشملها DOTALL لتشمل \\n أيضاً."
  },
  {
    "id": "py-18-004",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يعني \\d؟",
    "options": [
      "حرف أبجدي فقط",
      "حرف رقمي",
      "مسافة",
      "حد كلمة"
    ],
    "answer": 1,
    "explanation": "\\d اختصار لفئة الأرقام، ويشمل أرقام Unicode ما لم يُستخدم ASCII."
  },
  {
    "id": "py-18-005",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يشمل \\w افتراضياً؟",
    "options": [
      "مسافات فقط",
      "علامات ترقيم فقط",
      "أرقاماً فقط",
      "حروفاً وأرقاماً وشرطة سفلية _"
    ],
    "answer": 3,
    "explanation": "\\w يعني Word Character، ويشمل حروف Unicode في النصوص."
  },
  {
    "id": "py-18-006",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يعني النمط ^abc$ افتراضياً؟",
    "options": [
      "النص كله abc من البداية للنهاية",
      "abc في أي موضع",
      "abc مكررة",
      "abc دون حروف كبيرة"
    ],
    "answer": 0,
    "explanation": "^ و$ مرساة بداية ونهاية، دون MULTILINE تعنيان النص كله تقريباً."
  },
  {
    "id": "py-18-007",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ما الفرق بين * و+ بعد حرف؟",
    "options": [
      "* واحد فقط، و+ صفر فقط",
      "كلاهما يعني حرفاً اختيارياً واحداً",
      "* صفر أو أكثر، و+ واحد أو أكثر",
      "* للنهاية و+ للبداية"
    ],
    "answer": 2,
    "explanation": "Quantifiers تحدد عدد التكرار المسموح للعنصر السابق."
  },
  {
    "id": "py-18-008",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يعني a{2,4}؟",
    "options": [
      "a ثم الرقم 24",
      "تكرار a من مرتين إلى أربع مرات",
      "أربع a حتماً",
      "a اختيارية مرة واحدة"
    ],
    "answer": 1,
    "explanation": "{m,n} يحدد حدين أدنى وأعلى للتكرار."
  },
  {
    "id": "py-18-009",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا تطابق [a-z]؟",
    "options": [
      "النص a-z كاملاً",
      "أي عدد من الحروف",
      "حرفاً كبيراً",
      "حرفاً صغيراً واحداً من a إلى z"
    ],
    "answer": 3,
    "explanation": "Character Class يطابق حرفاً واحداً من المجموعة أو المدى."
  },
  {
    "id": "py-18-010",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا يعني [^0-9]؟",
    "options": [
      "حرفاً واحداً ليس رقماً",
      "بداية رقم",
      "رقماً سالباً",
      "نهاية النص"
    ],
    "answer": 0,
    "explanation": "^ داخل [] في البداية تعني النفي."
  },
  {
    "id": "py-18-011",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "في مطابقة re.search(r'(\\d+)-(\\d+)', '12-34') ما group(2)؟",
    "options": [
      "'12'",
      "'12-34'",
      "'34'",
      "None"
    ],
    "answer": 2,
    "explanation": "الأقواس تلتقط مجموعات مرقمة من اليسار، والثانية بعد الشرطة."
  },
  {
    "id": "py-18-012",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "لماذا تُكتب الأنماط غالباً Raw String مثل r'\\d+'؟",
    "options": [
      "لجعل النمط أسرع دائماً",
      "لتجنب تفسير Python للشرطة الخلفية قبل وصولها لمحرك Regex",
      "لمنع المطابقة المتعددة",
      "لتحويل النمط إلى bytes"
    ],
    "answer": 1,
    "explanation": "Raw String يبقي \\d كما هي ويقلل الحاجة لمضاعفة الشرطات."
  },
  {
    "id": "py-18-013",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "كيف تطابق نقطة حرفية في اسم ملف؟",
    "options": [
      "باستخدام . وحدها",
      "باستخدام [.] فقط حتماً دون بديل",
      "لا يمكن مطابقة النقطة",
      "باستخدام \\. في النمط"
    ],
    "answer": 3,
    "explanation": "الهروب \\. يجعل النقطة حرفية بدل Wildcard، و[.] بديل صحيح أيضاً."
  },
  {
    "id": "py-18-014",
    "topic": "Regular expressions",
    "difficulty": "easy",
    "question": "ماذا تفعل re.sub(r'\\s+', ' ', text)؟",
    "options": [
      "تستبدل كل تتابع مسافات بمسافة واحدة",
      "تحذف كل النص",
      "تقسم النص إلى قائمة",
      "تعد المسافات فقط"
    ],
    "answer": 0,
    "explanation": "sub تستبدل المطابقات، و\\s+ يلتقط تتابعات الفراغات."
  },
  {
    "id": "py-18-015",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "متى تستخدم re.fullmatch بدل search؟",
    "options": [
      "عند البحث عن أول مطابقة فقط",
      "عند استبدال النص",
      "عند اشتراط مطابقة النص بأكمله للنمط",
      "عند تجاهل حالة الأحرف"
    ],
    "answer": 2,
    "explanation": "fullmatch يمنع قبول نص يحتوي جزءاً صالحاً وزيادة غير صالحة."
  },
  {
    "id": "py-18-016",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ما ميزة re.finditer على findall؟",
    "options": [
      "يرجع أعداداً صحيحة",
      "يرجع Match Objects فيها الموضع والمجموعات، لا النصوص فقط",
      "يطابق النص كاملاً دائماً",
      "لا يدعم المجموعات"
    ],
    "answer": 1,
    "explanation": "finditer مفيد عند الحاجة إلى span() وgroup() لكل مطابقة."
  },
  {
    "id": "py-18-017",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ماذا يعني (?:abc)+؟",
    "options": [
      "مجموعة اختيارية لا تتكرر",
      "تعليق داخل النمط",
      "مطابقة abc مرة واحدة فقط",
      "تجميع abc للتكرار دون التقاط مجموعة مرقمة"
    ],
    "answer": 3,
    "explanation": "(?:...) Non-capturing Group ينظم النمط دون إنشاء Capture."
  },
  {
    "id": "py-18-018",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "كيف تصل لمجموعة مسماة في (?P<year>\\d{4})؟",
    "options": [
      "match.group('year')",
      "match.year() حتماً",
      "match[year] دون علامات",
      "re.year(match)"
    ],
    "answer": 0,
    "explanation": "Named Group تُقرأ باسمها عبر group('year') أو groupdict()."
  },
  {
    "id": "py-18-019",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "أي نمط يعبّر عن بديلين كاملين: cat أو dog؟",
    "options": [
      "r'ca(t|d)og'",
      "r'catdog'",
      "r'cat|dog'",
      "r'[cat|dog]'"
    ],
    "answer": 2,
    "explanation": "البديل | يفصل نمطين كاملين، بينما [cat|dog] فئة حرف واحد."
  },
  {
    "id": "py-18-020",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ما الفرق بين <.*> و<.*?> على '<a><b>'؟",
    "options": [
      "كلاهما يلتقط '<a>'",
      "الأول Greedy يلتقط '<a><b>' والثاني Lazy يلتقط '<a>'",
      "الأول لا يطابق شيئاً",
      "الثاني يلتقط النص كله"
    ],
    "answer": 1,
    "explanation": "* جشعة تأخذ أكبر قدر، و*? كسولة تأخذ أقل قدر يسمح بالمطابقة."
  },
  {
    "id": "py-18-021",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "لماذا يفيد \\b في r'\\bcat\\b'؟",
    "options": [
      "لمطابقة بداية الملف فقط",
      "لتجاهل حالة الأحرف",
      "لمطابقة مسافة حرفية",
      "لمطابقة cat كلمة مستقلة لا داخل scatter"
    ],
    "answer": 3,
    "explanation": "\\b حد بين حرف كلمة وغيره، فيمنع المطابقة الجزئية داخل كلمة."
  },
  {
    "id": "py-18-022",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ماذا يفعل Lookahead مثل \\d+(?= dollars)؟",
    "options": [
      "يطابق أرقاماً يتبعها ' dollars' دون استهلاك التابع في المطابقة",
      "يطابق dollars فقط",
      "يحذف dollars من النص",
      "يجعل الأرقام اختيارية"
    ],
    "answer": 0,
    "explanation": "(?=...) شرط نظر للأمام لا يستهلك حروفاً."
  },
  {
    "id": "py-18-023",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ماذا يفعل Lookbehind مثل (?<=\\$)\\d+؟",
    "options": [
      "يطابق $ والأرقام معاً",
      "يطابق أرقاماً يتبعها $",
      "يطابق أرقاماً مسبوقة بـ $ دون إدخال $ في المطابقة",
      "ينفي وجود $"
    ],
    "answer": 2,
    "explanation": "(?<=...) يتحقق مما قبل الموضع دون استهلاكه، ويشترط طولاً ثابتاً في Python."
  },
  {
    "id": "py-18-024",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "كيف تجمع أعلام تجاهل الحالة وتعدد الأسطر؟",
    "options": [
      "re.IGNORECASE + 'MULTILINE'",
      "re.IGNORECASE | re.MULTILINE",
      "re.flags('im') فقط دون بديل",
      "لا يمكن جمع علمين"
    ],
    "answer": 1,
    "explanation": "الأعلام قيم بتية تُجمع بعامل |."
  },
  {
    "id": "py-18-025",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ماذا ترجع re.split(r'(,)', 'a,b')؟",
    "options": [
      "['a', 'b']",
      "['a,b']",
      "[',']",
      "['a', ',', 'b']"
    ],
    "answer": 3,
    "explanation": "وجود Capture Group في فاصل split يُبقي الفواصل في النتيجة."
  },
  {
    "id": "py-18-026",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ماذا يطابق النمط r'\\b(\\w+) \\1\\b'؟",
    "options": [
      "كلمة مكررة متتالية مثل 'the the'",
      "أي كلمتين مختلفتين",
      "رقماً مكرراً فقط",
      "كلمة ومسافة"
    ],
    "answer": 0,
    "explanation": "\\1 Backreference يعيد نص المجموعة الأولى نفسه."
  },
  {
    "id": "py-18-027",
    "topic": "Regular expressions",
    "difficulty": "medium",
    "question": "ما فائدة re.compile؟",
    "options": [
      "تحويل Regex إلى كود آلة دائماً",
      "منع الأخطاء النحوية كلها",
      "إنشاء Pattern Object قابل لإعادة الاستخدام بطرق search وfindall وغيرها",
      "جعل النمط يطابق Unicode فقط"
    ],
    "answer": 2,
    "explanation": "Compile يوضح النية ويفيد عند تكرار استخدام النمط نفسه."
  },
  {
    "id": "py-18-028",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "ماذا يفعل Atomic Grouping مثل (?>a+) في Python 3.11+؟",
    "options": [
      "يجعل المجموعة اختيارية",
      "يثبّت ما التقطه داخل المجموعة ويمنع التراجع إليه لتقليل Backtracking",
      "يلتقط مجموعة مسماة",
      "يطابق a مرة واحدة فقط"
    ],
    "answer": 1,
    "explanation": "المجموعة الذرية تمنع المحرك من إعادة تجربة تقسيمات داخلية بعد نجاحها."
  },
  {
    "id": "py-18-029",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "لماذا قد يسبب (a+)+$ بطئاً شديداً على نص قريب من المطابقة؟",
    "options": [
      "لأنه يستهلك ذاكرة القرص",
      "لأنه يطابق Unicode فقط",
      "لأن $ تعني نهاية ملف",
      "Backtracking كارثي بسبب تداخل المكررات وتعدد طرق التقسيم"
    ],
    "answer": 3,
    "explanation": "الأنماط المتداخلة الغامضة تفتح احتمالات أسية عند الفشل، وهي خطر ReDoS."
  },
  {
    "id": "py-18-030",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "أي نمط يتحقق أن النص لا يحتوي 'admin' في أي موضع باستخدام Negative Lookahead؟",
    "options": [
      "r'^(?!.*admin).*$' مع مراعاة الأسطر حسب الحاجة",
      "r'admin(?!)'",
      "r'[^admin]'",
      "r'^(admin)$'"
    ],
    "answer": 0,
    "explanation": "(?!.*admin) عند البداية ينفي وجود admin لاحقاً، بينما [^admin] فئة حروف."
  },
  {
    "id": "py-18-031",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "ماذا يعني (?(1)yes|no) في Regex؟",
    "options": [
      "تكرار المجموعة 1",
      "تعليق شرطي لا يؤثر",
      "اختيار yes إن شاركت المجموعة 1 في المطابقة وإلا no",
      "مطابقة الرقم 1 حرفياً"
    ],
    "answer": 2,
    "explanation": "Conditional Pattern يعتمد على نجاح مجموعة سابقة."
  },
  {
    "id": "py-18-032",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "ما أثر re.VERBOSE على النمط؟",
    "options": [
      "جعل المطابقة أسرع حتماً",
      "تجاهل معظم المسافات والسماح بتعليقات # لتوضيح نمط طويل",
      "طباعة كل مطابقة",
      "تجاهل حالة الأحرف"
    ],
    "answer": 1,
    "explanation": "VERBOSE يحسن قراءة الأنماط المعقدة، ويجب هروب المسافات المقصودة."
  },
  {
    "id": "py-18-033",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "كيف تقصر \\w على ASCII بدل حروف Unicode؟",
    "options": [
      "باستخدام re.DOTALL",
      "باستخدام re.MULTILINE",
      "لا يمكن ذلك في Python",
      "باستخدام re.ASCII"
    ],
    "answer": 3,
    "explanation": "re.ASCII يجعل \\w و\\d و\\s و\\b تقتصر على ASCII."
  },
  {
    "id": "py-18-034",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "لماذا لا ترجع findall كل المطابقات المتداخلة لـ 'ana' في 'banana'؟",
    "options": [
      "لأنها تستهلك كل مطابقة وتكمل بعدها، والحل Lookahead لالتقاط التداخل",
      "لأن ana ليست في banana",
      "لأن findall ترجع أول مطابقة فقط",
      "لأن الحروف مكررة"
    ],
    "answer": 0,
    "explanation": "المطابقات العادية غير متداخلة؛ (?=(ana)) يسمح بالتقدم حرفاً واحداً."
  },
  {
    "id": "py-18-035",
    "topic": "Regular expressions",
    "difficulty": "hard",
    "question": "لماذا لا يكفي Regex معقد وحده للتحقق الكامل من بريد إلكتروني؟",
    "options": [
      "لأن Regex لا يطابق @",
      "لأن البريد لا يحتوي نقاطاً",
      "لأن قواعد العناوين معقدة، والأفضل تحقق بنيوي معقول ثم تأكيد فعلي بالرسالة",
      "لأن Python يمنع @ في الأنماط"
    ],
    "answer": 2,
    "explanation": "Regex صارم قد يرفض عناوين صالحة أو يقبل غير القابلة للتسليم؛ التأكيد هو الحسم."
  },
  {
    "id": "py-19-001",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ما قيمة math.floor(-1.2)؟",
    "options": [
      "-1",
      "-2",
      "1",
      "-1.2"
    ],
    "answer": 1,
    "explanation": "floor ينزل لأقرب عدد صحيح أصغر أو مساوٍ، فيختلف عن int في السالب."
  },
  {
    "id": "py-19-002",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ماذا يميز random.randint(1, 6)؟",
    "options": [
      "6 غير مشمول",
      "يرجع float دائماً",
      "يرجع قائمة من ستة أعداد",
      "الحدان 1 و6 مشمولان في الاحتمالات"
    ],
    "answer": 3,
    "explanation": "randint شامل للطرفين، بخلاف range وrandrange."
  },
  {
    "id": "py-19-003",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "كيف تحصل على تاريخ اليوم ككائن date؟",
    "options": [
      "date.today() من datetime",
      "datetime.date.now() فقط",
      "time.today()",
      "calendar.today()"
    ],
    "answer": 0,
    "explanation": "date.today() يرجع تاريخاً محلياً دون وقت."
  },
  {
    "id": "py-19-004",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ماذا يفعل timedelta(days=7) عند إضافته لتاريخ؟",
    "options": [
      "يحوّله إلى نص",
      "يضيف سبع ساعات فقط",
      "يقدّم التاريخ سبعة أيام",
      "يحذف الأسبوع"
    ],
    "answer": 2,
    "explanation": "timedelta يمثل مدة ويمكن جمعها مع date أو datetime."
  },
  {
    "id": "py-19-005",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ما الفرق بين json.dumps وjson.loads؟",
    "options": [
      "كلاهما يقرأ ملفاً",
      "dumps يحوّل كائن Python إلى نص JSON، وloads يحوّل نص JSON إلى كائن",
      "dumps للملفات وloads للنصوص فقط حتماً",
      "loads يطبع JSON"
    ],
    "answer": 1,
    "explanation": "حرف s يعني String؛ وللملفات توجد dump وload."
  },
  {
    "id": "py-19-006",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ما الطريقة الحديثة لبناء مسار من أجزاء؟",
    "options": [
      "'data' + 'file.txt' دائماً",
      "os.join_path('data','file.txt')",
      "Path.join('data','file.txt') كدالة كلاس",
      "Path('data') / 'file.txt' من pathlib"
    ],
    "answer": 3,
    "explanation": "عامل / في pathlib يضم أجزاء المسار بطريقة مناسبة للنظام."
  },
  {
    "id": "py-19-007",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ماذا يفعل Counter('banana')؟",
    "options": [
      "يعد تكرار كل حرف في بنية تشبه القاموس",
      "يرتب الحروف أبجدياً فقط",
      "يحذف الحروف المكررة",
      "يرجع أطول حرف"
    ],
    "answer": 0,
    "explanation": "Counter من collections مخصص لعدّ العناصر."
  },
  {
    "id": "py-19-008",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ما فائدة defaultdict(list)؟",
    "options": [
      "منع المفاتيح الجديدة",
      "جعل كل القيم list واحدة مشتركة",
      "إنشاء list فارغة تلقائياً عند أول وصول لمفتاح جديد",
      "ترتيب المفاتيح"
    ],
    "answer": 2,
    "explanation": "المصنع list يُستدعى للمفتاح المفقود فيسهّل التجميع."
  },
  {
    "id": "py-19-009",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "لماذا deque أنسب من list لطابور يُحذف من بدايته كثيراً؟",
    "options": [
      "لأن deque مرتب دائماً",
      "popleft عملية سريعة O(1) تقريباً بينما حذف بداية list يزحزح العناصر",
      "لأن list لا تدعم الحذف",
      "لأن deque يمنع التكرار"
    ],
    "answer": 1,
    "explanation": "deque مصمم للإضافة والحذف من الطرفين بكفاءة."
  },
  {
    "id": "py-19-010",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ماذا تفعل itertools.chain(a, b)؟",
    "options": [
      "تدمج القائمتين وتعدّلهما",
      "ترتب العناصر",
      "تحذف المكرر",
      "تكرر عناصر a ثم b كتسلسل واحد دون دمجهما في قائمة جديدة فوراً"
    ],
    "answer": 3,
    "explanation": "chain يربط Iterables بتكاسل عند التكرار."
  },
  {
    "id": "py-19-011",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ما عمل functools.lru_cache؟",
    "options": [
      "حفظ نتائج دالة لوسائط سابقة وإعادتها دون إعادة حساب",
      "حذف الدالة بعد أول استدعاء",
      "تحويل الدالة إلى Thread",
      "ترتيب وسائط الدالة"
    ],
    "answer": 0,
    "explanation": "التخزين المؤقت يفيد الدوال النقية المكلفة ذات الوسائط القابلة للتجزئة."
  },
  {
    "id": "py-19-012",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ما الفرق بين statistics.mean وstatistics.median؟",
    "options": [
      "كلاهما أكبر قيمة",
      "median مجموع القيم",
      "mean المتوسط الحسابي، وmedian القيمة الوسطى بعد الترتيب",
      "mean لا يتأثر بالقيم الشاذة أبداً"
    ],
    "answer": 2,
    "explanation": "الوسيط أقل تأثراً بالقيم المتطرفة من المتوسط غالباً."
  },
  {
    "id": "py-19-013",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ما وحدة قراءة ملفات CSV في المكتبة القياسية؟",
    "options": [
      "json",
      "csv",
      "sqlite3",
      "configparser"
    ],
    "answer": 1,
    "explanation": "وحدة csv تتعامل مع الفواصل والاقتباس وفق قواعد CSV."
  },
  {
    "id": "py-19-014",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "كيف تقرأ نص ملف كاملاً بـ pathlib؟",
    "options": [
      "Path.read('a.txt')",
      "open_text(Path('a.txt'))",
      "Path('a.txt').text()",
      "Path('a.txt').read_text(encoding='utf-8')"
    ],
    "answer": 3,
    "explanation": "read_text يفتح ويقرأ ويغلق، وتحديد encoding يمنع اعتماد ترميز النظام."
  },
  {
    "id": "py-19-015",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ماذا يحتوي sys.argv[0] عادة؟",
    "options": [
      "اسم السكربت أو طريقة استدعائه، والوسائط بعده",
      "أول وسيط للمستخدم دائماً",
      "عدد الوسائط",
      "مسار Python فقط حتماً"
    ],
    "answer": 0,
    "explanation": "argv[0] للبرنامج، وargv[1:] لوسائط سطر الأوامر."
  },
  {
    "id": "py-19-016",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "لماذا يُفضّل time.perf_counter لقياس مدة عملية؟",
    "options": [
      "يعرض التاريخ الحالي",
      "يوقف البرنامج",
      "ساعة رتيبة عالية الدقة لا تتأثر بتعديل ساعة النظام",
      "يقيس وقت CPU فقط دائماً"
    ],
    "answer": 2,
    "explanation": "perf_counter مناسب للفواصل الزمنية القصيرة وقياس الأداء."
  },
  {
    "id": "py-19-017",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ماذا ينتج hashlib.sha256(data).hexdigest()؟",
    "options": [
      "تشفيراً قابلاً لفك التشفير بالمفتاح نفسه",
      "بصمة سداسية عشرية بطول 64 حرفاً لبيانات bytes",
      "كلمة مرور آمنة جاهزة",
      "ضغطاً للبيانات"
    ],
    "answer": 1,
    "explanation": "SHA-256 دالة تجزئة أحادية الاتجاه، وليست تشفيراً ولا تخزين كلمات مرور وحده."
  },
  {
    "id": "py-19-018",
    "topic": "Standard library essentials",
    "difficulty": "easy",
    "question": "ما فائدة os.environ؟",
    "options": [
      "قراءة ملفات القرص",
      "إنشاء Threads",
      "تعديل كود Python",
      "الوصول لمتغيرات بيئة العملية كقاموس"
    ],
    "answer": 3,
    "explanation": "environ يعكس بيئة التشغيل، وتفيد للإعدادات دون تضمينها في الكود."
  },
  {
    "id": "py-19-019",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "ماذا يحدث عند json.dumps({'x': {1, 2}}) افتراضياً؟",
    "options": [
      "TypeError لأن set ليست قابلة لتسلسل JSON افتراضياً",
      "يحوّل set إلى قائمة تلقائياً",
      "يحذف المفتاح",
      "يرجع نصاً فارغاً"
    ],
    "answer": 0,
    "explanation": "JSON يدعم أنواعاً محدودة؛ يلزم تحويل set أو تمرير default مناسب."
  },
  {
    "id": "py-19-020",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "لماذا يرمي طرح datetime واعٍ بالمنطقة من آخر ساذج خطأ؟",
    "options": [
      "لأن datetime لا يدعم الطرح",
      "لأن النتيجة timedelta دائماً ممنوعة",
      "لأن مقارنة لحظة بمنطقة زمنية مع وقت بلا منطقة غير معرفة",
      "لأن المناطق الزمنية نصوص فقط"
    ],
    "answer": 2,
    "explanation": "Aware وNaive لا يختلطان في العمليات والمقارنات."
  },
  {
    "id": "py-19-021",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "ما وحدة المناطق الزمنية الحديثة في المكتبة القياسية؟",
    "options": [
      "tzdata فقط كواجهة برمجية",
      "zoneinfo مع ZoneInfo('Asia/Damascus')",
      "datetime.timezone بأسماء المدن دائماً",
      "calendar.zone"
    ],
    "answer": 1,
    "explanation": "ZoneInfo يستخدم قاعدة IANA ويتعامل مع التوقيت الصيفي تاريخياً."
  },
  {
    "id": "py-19-022",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "ما ميزة csv.DictReader؟",
    "options": [
      "قراءة CSV كقاموس واحد لكل الملف",
      "تحويل الأرقام تلقائياً",
      "تجاهل العناوين دائماً",
      "إرجاع كل صف قاموساً بمفاتيح من سطر العناوين"
    ],
    "answer": 3,
    "explanation": "DictReader يجعل الوصول بالاسم أوضح من الفهارس، والقيم نصوص افتراضياً."
  },
  {
    "id": "py-19-023",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "ما فائدة argparse بدل تحليل sys.argv يدوياً؟",
    "options": [
      "تعريف الوسائط والأنواع والمساعدة والأخطاء بصورة منظمة",
      "تشغيل السكربت أسرع",
      "إخفاء الوسائط عن النظام",
      "تحويل البرنامج إلى واجهة رسومية"
    ],
    "answer": 0,
    "explanation": "argparse يولّد --help ويتحقق من الوسائط المطلوبة والاختيارية."
  },
  {
    "id": "py-19-024",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "لماذا logging أنسب من print في تطبيق كبير؟",
    "options": [
      "لأنه يطبع أسرع دائماً",
      "لأنه يمنع الأخطاء",
      "مستويات خطورة ووجهات وتنسيق يمكن ضبطها دون تعديل كل موضع",
      "لأنه يحفظ في قاعدة بيانات تلقائياً"
    ],
    "answer": 2,
    "explanation": "logging يفصل رسائل التشخيص عن مخرجات المستخدم ويسمح بالتصفية."
  },
  {
    "id": "py-19-025",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "لماذا تستخدم field(default_factory=list) في dataclass؟",
    "options": [
      "لجعل القائمة ثابتة",
      "لإنشاء قائمة جديدة لكل نسخة بدل مشاركة قائمة واحدة",
      "لمنع إنشاء نسخ",
      "لتحويل القائمة إلى tuple"
    ],
    "answer": 1,
    "explanation": "default_factory يستدعى عند إنشاء كل نسخة فيتجنب Mutable Default المشترك."
  },
  {
    "id": "py-19-026",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "ما فائدة Enum؟",
    "options": [
      "إنشاء قائمة قابلة للتعديل",
      "تسريع الحلقات",
      "استبدال الكلاسات كلها",
      "تمثيل مجموعة قيم ثابتة مسماة بأمان ووضوح بدل أرقام أو نصوص مبعثرة"
    ],
    "answer": 3,
    "explanation": "Enum يجعل الحالات محدودة وقابلة للقراءة والمقارنة بالهوية."
  },
  {
    "id": "py-19-027",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "كيف يحافظ heapq على أصغر عنصر متاحاً بسرعة؟",
    "options": [
      "heap[0] هو الأصغر، وheappush وheappop يحافظان على خاصية Heap",
      "يرتب القائمة كاملة بعد كل إضافة",
      "يحذف كل العناصر الكبيرة",
      "يستخدم قاموساً مرتباً"
    ],
    "answer": 0,
    "explanation": "Heap بنية جزئية الترتيب تكفي لاستخراج الأصغر بكفاءة."
  },
  {
    "id": "py-19-028",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "ما الفرق بين bisect_left وbisect_right مع قيم مكررة؟",
    "options": [
      "left للبحث العكسي وright للأمام",
      "كلاهما يرتب القائمة",
      "left يعطي موضع قبل المكررات، وright بعدها في قائمة مرتبة",
      "right يرجع العنصر نفسه دائماً"
    ],
    "answer": 2,
    "explanation": "الفرق مهم لإيجاد نطاق القيم المتساوية أو موضع إدراج محدد."
  },
  {
    "id": "py-19-029",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "ما شرط عمل itertools.groupby كما هو متوقع لتجميع كل القيم المتساوية؟",
    "options": [
      "أن تكون البيانات قاموساً",
      "أن تكون البيانات مرتبة بالمفتاح نفسه لأنها تجمع المتتاليات فقط",
      "أن تكون القيم أرقاماً فقط",
      "أن تُستدعى مرتين"
    ],
    "answer": 1,
    "explanation": "groupby لا يجمع المجموعات المنفصلة؛ الترتيب المسبق ضروري عادة."
  },
  {
    "id": "py-19-030",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "ماذا تفعل functools.partial؟",
    "options": [
      "تنفذ نصف الدالة",
      "تقسم الدالة على Threads",
      "تحذف وسائط افتراضية",
      "تنشئ دالة جديدة بتثبيت بعض وسائط دالة أصلية"
    ],
    "answer": 3,
    "explanation": "partial يفيد تخصيص دالة عامة دون كتابة wrapper يدوي."
  },
  {
    "id": "py-19-031",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "ماذا يفعل contextlib.suppress(FileNotFoundError)؟",
    "options": [
      "يتجاهل هذا الاستثناء داخل كتلة with ويكمل بعدها",
      "يحذف الملف",
      "يمنع كل الاستثناءات",
      "يحوّل الخطأ إلى None دائماً خارج الكتلة"
    ],
    "answer": 0,
    "explanation": "suppress يختصر try/except عندما يكون التجاهل مقصوداً ومحدداً."
  },
  {
    "id": "py-19-032",
    "topic": "Standard library essentials",
    "difficulty": "medium",
    "question": "ما فائدة tempfile.TemporaryDirectory؟",
    "options": [
      "حفظ الملفات دائماً",
      "تشفير الملفات المؤقتة",
      "إنشاء مجلد مؤقت وحذفه ومحتوياته عند الخروج من with",
      "مشاركة المجلد بين الأجهزة"
    ],
    "answer": 2,
    "explanation": "إدارة السياق تضمن التنظيف حتى عند حدوث استثناء."
  },
  {
    "id": "py-19-033",
    "topic": "Standard library essentials",
    "difficulty": "hard",
    "question": "لماذا Decimal أنسب من float لحسابات المال؟",
    "options": [
      "لأنه أسرع دائماً",
      "تمثيل عشري دقيق مع قواعد تقريب مضبوطة مثل quantize",
      "لأنه يمنع الأعداد السالبة",
      "لأنه يخزن نصاً فقط"
    ],
    "answer": 1,
    "explanation": "float ثنائي قد يمثل 0.1 تقريبياً، بينما Decimal يضبط الدقة والتقريب."
  },
  {
    "id": "py-19-034",
    "topic": "Standard library essentials",
    "difficulty": "hard",
    "question": "ماذا تعطي Fraction(1,3) + Fraction(1,6)؟",
    "options": [
      "0.4999999999",
      "Fraction(2, 9)",
      "خطأ لأن المقامات مختلفة",
      "Fraction(1, 2)"
    ],
    "answer": 3,
    "explanation": "fractions يحسب كسوراً عقلانية بدقة ويختصر النتيجة."
  },
  {
    "id": "py-19-035",
    "topic": "Standard library essentials",
    "difficulty": "hard",
    "question": "ماذا يحدث عند استدعاء دالة مزخرفة بـ lru_cache بقائمة وسيطاً؟",
    "options": [
      "TypeError لأن list غير قابلة للتجزئة ولا تصلح مفتاح تخزين",
      "تُحوّل القائمة إلى tuple تلقائياً",
      "تُتجاهل الوسائط",
      "يُحذف التخزين كله"
    ],
    "answer": 0,
    "explanation": "مفاتيح Cache تحتاج Hash، والقائمة القابلة للتعديل Unhashable."
  },
  {
    "id": "py-19-036",
    "topic": "Standard library essentials",
    "difficulty": "hard",
    "question": "ما الفرق بين Path.glob('*.py') وPath.rglob('*.py')؟",
    "options": [
      "rglob للملفات المخفية فقط",
      "glob يحذف المطابقات",
      "glob في المجلد الحالي، وrglob يبحث تكرارياً في المجلدات الفرعية",
      "لا فرق"
    ],
    "answer": 2,
    "explanation": "حرف r في rglob يعني Recursive Search."
  },
  {
    "id": "py-19-037",
    "topic": "Standard library essentials",
    "difficulty": "hard",
    "question": "ما الفرق بين shutil.copy وshutil.move؟",
    "options": [
      "move ينسخ دائماً ويبقي الأصل",
      "copy ينسخ ويبقي الأصل، وmove ينقل أو يعيد التسمية",
      "copy يعمل للمجلدات فقط",
      "كلاهما يحذف الأصل"
    ],
    "answer": 1,
    "explanation": "اختيار الدالة يحدد بقاء الملف الأصلي، وcopytree للمجلدات."
  },
  {
    "id": "py-19-038",
    "topic": "Standard library essentials",
    "difficulty": "hard",
    "question": "كيف تُرمّز قيمة فيها مسافات ورموز لاستخدامها في Query String بأمان؟",
    "options": [
      "استبدال المسافات يدوياً فقط",
      "json.dumps",
      "base64 دائماً",
      "urllib.parse.urlencode أو quote_plus حسب السياق"
    ],
    "answer": 3,
    "explanation": "urlencode يرمّز الرموز الخاصة حتى لا تكسر بنية الرابط."
  },
  {
    "id": "py-19-039",
    "topic": "Standard library essentials",
    "difficulty": "hard",
    "question": "ما فائدة struct.pack('>I', 1)؟",
    "options": [
      "تحويل عدد إلى bytes بصيغة محددة: Big-endian وعدد صحيح غير موقّع 4 بايت",
      "تشفير العدد",
      "تحويله إلى نص JSON",
      "ضغطه بلا فقد"
    ],
    "answer": 0,
    "explanation": "struct يضبط التخطيط الثنائي للملفات والشبكات، و> تعني Big-endian."
  },
  {
    "id": "py-19-040",
    "topic": "Standard library essentials",
    "difficulty": "hard",
    "question": "لماذا uuid4 مفضل غالباً على uuid1 لمعرفات عامة؟",
    "options": [
      "لأنه أقصر دائماً",
      "لأنه متسلسل وقابل للترتيب الزمني",
      "لأنه عشوائي ولا يكشف وقت الإنشاء وعنوان MAC كـ uuid1",
      "لأنه يضمن عدم التصادم مطلقاً رياضياً"
    ],
    "answer": 2,
    "explanation": "uuid1 قد يسرب معلومات الجهاز والوقت، بينما uuid4 يعتمد العشوائية."
  },
  {
    "id": "py-20-001",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "ماذا يحدث عند استدعاء دالة async def دون await؟",
    "options": [
      "تُنفّذ فوراً في Thread جديد",
      "يرجع Coroutine Object ولا يُنفّذ جسمها بعد",
      "تُنفّذ حتى أول return حتماً",
      "يرمي خطأ دائماً"
    ],
    "answer": 1,
    "explanation": "استدعاء async function ينشئ Coroutine تحتاج await أو جدولة."
  },
  {
    "id": "py-20-002",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "ماذا يفعل await داخل Coroutine؟",
    "options": [
      "يوقف العملية كلها دائماً",
      "ينشئ Process جديداً",
      "يلغي المهمة",
      "ينتظر نتيجة قابلة للانتظار ويسمح لحلقة الأحداث بتشغيل مهام أخرى أثناء الانتظار"
    ],
    "answer": 3,
    "explanation": "await نقطة تعليق تعاونية لا تحجب Event Loop إن كانت العملية Async."
  },
  {
    "id": "py-20-003",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "ما الطريقة القياسية لتشغيل Coroutine رئيسية من كود عادي؟",
    "options": [
      "asyncio.run(main())",
      "main().run()",
      "await main() خارج async دائماً",
      "threading.run(main())"
    ],
    "answer": 0,
    "explanation": "asyncio.run ينشئ Event Loop ويشغل Coroutine ثم يغلقه."
  },
  {
    "id": "py-20-004",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "ما فائدة asyncio.create_task؟",
    "options": [
      "تنفيذها في Process منفصل",
      "حذفها بعد إنشائها",
      "جدولة Coroutine كمهمة تعمل بالتزامن مع بقية المهام",
      "تحويلها إلى دالة عادية"
    ],
    "answer": 2,
    "explanation": "create_task يبدأ الجدولة دون انتظار فوري، ويمكن await لاحقاً."
  },
  {
    "id": "py-20-005",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "ما الفرق بين thread.start() وthread.run()؟",
    "options": [
      "run ينشئ خيطين",
      "start يشغّل run في Thread جديد، واستدعاء run مباشرة ينفذه في الخيط الحالي",
      "start ينفذ في الخيط الحالي فقط",
      "لا فرق"
    ],
    "answer": 1,
    "explanation": "start هو ما يطلب من النظام خيطاً جديداً."
  },
  {
    "id": "py-20-006",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "ماذا يفعل thread.join()؟",
    "options": [
      "يوقف الخيط قسراً",
      "يدمج ذاكرة الخيوط",
      "يبدأ الخيط",
      "ينتظر انتهاء الخيط قبل المتابعة"
    ],
    "answer": 3,
    "explanation": "join مزامنة انتظار، ويمكن تمرير timeout له."
  },
  {
    "id": "py-20-007",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "ما الغرض من threading.Lock؟",
    "options": [
      "منع أكثر من خيط من دخول قسم حرج في الوقت نفسه",
      "تسريع كل الخيوط",
      "مشاركة متغير بين العمليات",
      "إيقاف GIL"
    ],
    "answer": 0,
    "explanation": "Lock يحمي البيانات المشتركة من Race Conditions."
  },
  {
    "id": "py-20-008",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "كيف تختلف ذاكرة multiprocessing.Process عن Thread؟",
    "options": [
      "تشارك كل المتغيرات تلقائياً",
      "لا تستطيع تنفيذ كود Python",
      "للعملية ذاكرة منفصلة غالباً، ولا تشارك المتغيرات تلقائياً كالخيوط",
      "تعمل داخل Event Loop فقط"
    ],
    "answer": 2,
    "explanation": "انفصال الذاكرة يتجاوز GIL لكنه يتطلب تمرير البيانات بين العمليات."
  },
  {
    "id": "py-20-009",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "ما أثر GIL على Threads في حسابات CPU مكثفة بـ Python؟",
    "options": [
      "يمنع استخدام Threads نهائياً",
      "يحدّ من التوازي الحقيقي لتنفيذ Bytecode في عملية واحدة",
      "يجعل Threads أسرع دائماً من العمليات",
      "يلغي الحاجة للأقفال في كل الحالات"
    ],
    "answer": 1,
    "explanation": "GIL يسمح لخيط واحد بتنفيذ Bytecode غالباً، فتفيد الخيوط أكثر في I/O."
  },
  {
    "id": "py-20-010",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "لماذا eval لمدخل مستخدم خطر؟",
    "options": [
      "لأنه بطيء فقط",
      "لأنه يحوّل النص إلى رقم دائماً",
      "لأنه لا يعمل مع الأقواس",
      "لأنه ينفّذ تعبيرات Python قد تصل لتنفيذ أوامر وسرقة بيانات"
    ],
    "answer": 3,
    "explanation": "eval تنفيذ كود، والبديل الآمن لتحليل حرفيات هو ast.literal_eval."
  },
  {
    "id": "py-20-011",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "لماذا لا يُحمّل pickle من مصدر غير موثوق؟",
    "options": [
      "لأن فك التسلسل قد ينفّذ كوداً عشوائياً أثناء التحميل",
      "لأنه يضغط البيانات فقط",
      "لأنه لا يدعم القوائم",
      "لأنه يحوّل البيانات إلى JSON"
    ],
    "answer": 0,
    "explanation": "pickle ليس صيغة بيانات آمنة؛ استخدم JSON أو صيغة مقيدة للبيانات الخارجية."
  },
  {
    "id": "py-20-012",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "ما خطر subprocess مع shell=True ومدخل مستخدم داخل النص؟",
    "options": [
      "بطء بسيط فقط",
      "تغيير ترميز النص",
      "Command Injection عبر رموز مثل ; أو &&",
      "منع تنفيذ الأمر دائماً"
    ],
    "answer": 2,
    "explanation": "الصدفة تفسر الرموز الخاصة، فيُفضّل تمرير قائمة وسائط مع shell=False."
  },
  {
    "id": "py-20-013",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "لماذا secrets أنسب من random لرموز الجلسات؟",
    "options": [
      "لأنه أسرع دائماً",
      "لأنه مولّد آمن تشفيرياً غير قابل للتنبؤ عملياً",
      "لأنه ينتج أرقاماً أصغر",
      "لأنه يعيد التسلسل نفسه عند البذرة"
    ],
    "answer": 1,
    "explanation": "random للنمذجة والمحاكاة، وsecrets للرموز وكلمات المرور المؤقتة."
  },
  {
    "id": "py-20-014",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "easy",
    "question": "لماذا فحص العضوية في set أسرع عادة من list كبيرة؟",
    "options": [
      "set مرتب دائماً",
      "list لا يدعم in",
      "set يخزن نسخاً مكررة أقل فقط",
      "set يستخدم Hashing بمتوسط O(1)، بينما list يمسح خطياً O(n)"
    ],
    "answer": 3,
    "explanation": "اختيار بنية البيانات حسب العملية يغير التعقيد جذرياً."
  },
  {
    "id": "py-20-015",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "بأي ترتيب ترجع asyncio.gather نتائجها؟",
    "options": [
      "بترتيب Coroutines الممررة لا بترتيب انتهائها",
      "بترتيب الانتهاء دائماً",
      "عشوائياً",
      "مرتبة حسب القيمة"
    ],
    "answer": 0,
    "explanation": "gather يحفظ مواضع النتائج مقابل المدخلات رغم التزامن."
  },
  {
    "id": "py-20-016",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "ماذا يفعل return_exceptions=True في asyncio.gather؟",
    "options": [
      "يتجاهل كل الأخطاء ويحذفها",
      "يعيد تشغيل المهام الفاشلة",
      "يضع الاستثناءات ضمن النتائج بدل رفع أولها وإلغاء الانتظار بالطريقة الافتراضية",
      "يحوّل الاستثناءات إلى None"
    ],
    "answer": 2,
    "explanation": "بهذا الخيار تفحص كل نتيجة وتميز النجاح من الفشل."
  },
  {
    "id": "py-20-017",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "كيف تضع مهلة لعملية Async؟",
    "options": [
      "time.sleep داخل Coroutine",
      "asyncio.timeout أو wait_for بحيث تُلغى المهمة عند تجاوز المهلة",
      "thread.join بلا وسيط",
      "زيادة GIL"
    ],
    "answer": 1,
    "explanation": "المهلة تسبب Cancellation يجب أن تنظف الموارد في finally."
  },
  {
    "id": "py-20-018",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "ما استخدام asyncio.Semaphore؟",
    "options": [
      "إنشاء عمليات جديدة",
      "ترتيب النتائج",
      "منع الاستثناءات",
      "تحديد عدد المهام التي تدخل قسماً أو تستخدم مورداً في وقت واحد"
    ],
    "answer": 3,
    "explanation": "Semaphore يحد التزامن، مثلاً لعدد طلبات شبكة متزامنة."
  },
  {
    "id": "py-20-019",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "لماذا queue.Queue مناسبة لتواصل الخيوط؟",
    "options": [
      "آمنة للخيوط وتدعم الانتظار عند الفراغ أو الامتلاء",
      "تشارك الذاكرة بين العمليات تلقائياً",
      "تلغي الحاجة لأي مزامنة في كل البرنامج",
      "ترتب العناصر حسب الأولوية دائماً"
    ],
    "answer": 0,
    "explanation": "Queue تتولى القفل والإشارات داخلياً لنمط منتج ومستهلك."
  },
  {
    "id": "py-20-020",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "ما الفرق بين threading.Event وLock؟",
    "options": [
      "Event قفل أسرع دائماً",
      "Lock إشارة بلا مالك",
      "Event إشارة حالة ينتظرها خيوط، وLock ملكية حصرية لقسم حرج",
      "لا فرق عملياً"
    ],
    "answer": 2,
    "explanation": "Event للتنبيه بحدوث أمر، وLock للاستبعاد المتبادل."
  },
  {
    "id": "py-20-021",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "متى يظهر استثناء مهمة ThreadPoolExecutor؟",
    "options": [
      "عند إنشاء Executor فقط",
      "عند استدعاء future.result() غالباً، لا عند submit وحده",
      "لا يظهر أبداً",
      "عند إغلاق البرنامج فقط"
    ],
    "answer": 1,
    "explanation": "submit يرجع Future يحمل النتيجة أو الاستثناء لاسترجاعه لاحقاً."
  },
  {
    "id": "py-20-022",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "لماذا تحتاج حماية if __name__ == '__main__' مع multiprocessing على Windows؟",
    "options": [
      "لأن Python لا يعمل دونها أصلاً",
      "لمنع Threads",
      "لتشفير بيانات العملية",
      "لأن spawn يعيد استيراد الوحدة، وبدون الحماية قد تُنشأ عمليات متكررة"
    ],
    "answer": 3,
    "explanation": "نقطة الدخول المحمية تمنع تنفيذ كود إنشاء العمليات عند الاستيراد."
  },
  {
    "id": "py-20-023",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "ما مشكلة استدعاء time.sleep طويل داخل Coroutine؟",
    "options": [
      "يحجب Event Loop فيمنع مهام Async أخرى من التقدم",
      "يحوّل Coroutine إلى Process",
      "يلغي كل المهام تلقائياً",
      "لا مشكلة لأنه await ضمني"
    ],
    "answer": 0,
    "explanation": "الكود الحاجب يجب استبداله بـ asyncio.sleep أو نقله إلى Thread."
  },
  {
    "id": "py-20-024",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "لماذا counter += 1 من خيوط متعددة قد يفقد زيادات؟",
    "options": [
      "لأن int لا يتغير في Python",
      "لأن GIL يمنع الجمع",
      "لأنها قراءة وتعديل وكتابة وليست عملية ذرية واحدة",
      "لأن الخيوط لا ترى المتغير"
    ],
    "answer": 2,
    "explanation": "تداخل الخطوات يسبب Race Condition ويحتاج Lock أو بنية آمنة."
  },
  {
    "id": "py-20-025",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "كيف تقلل خطر Deadlock عند استخدام قفلين؟",
    "options": [
      "اكتسابهما بترتيب عشوائي",
      "اكتسابهما دائماً بترتيب ثابت عالمي في كل المواضع",
      "استخدام sleep طويل",
      "حذف الأقفال كلها"
    ],
    "answer": 1,
    "explanation": "الترتيب الثابت يمنع الانتظار الدائري بين الخيوط."
  },
  {
    "id": "py-20-026",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "كيف تُخزّن كلمات المرور بأمان؟",
    "options": [
      "بـ SHA-256 وحده دون Salt",
      "بتشفير قابل للفك بمفتاح في الكود",
      "بنص صريح داخل قاعدة البيانات",
      "بخوارزمية بطيئة مخصصة مع Salt فريد مثل Argon2id أو bcrypt أو PBKDF2 مضبوط"
    ],
    "answer": 3,
    "explanation": "البطء والملح يقاومان التخمين وجداول Rainbow، والتجزئة السريعة وحدها لا تكفي."
  },
  {
    "id": "py-20-027",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "لماذا hmac.compare_digest أنسب لمقارنة رموز سرية من ==؟",
    "options": [
      "لأنه مصمم لمقارنة ثابتة الزمن تقريباً فلا يسرّب موضع الاختلاف بالتوقيت",
      "لأنه يحوّل الرمز إلى نص",
      "لأنه يتجاهل حالة الأحرف",
      "لأنه أسرع دائماً"
    ],
    "answer": 0,
    "explanation": "المقارنة العادية قد تتوقف مبكراً وتفتح Timing Attack."
  },
  {
    "id": "py-20-028",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "medium",
    "question": "كيف تمنع Path Traversal عند فتح ملف باسم من المستخدم؟",
    "options": [
      "حذف النقاط فقط من الاسم",
      "استخدام shell=True",
      "حلّ المسار النهائي والتحقق أنه داخل المجلد المسموح قبل الفتح",
      "إضافة .txt دائماً"
    ],
    "answer": 2,
    "explanation": "../ قد يخرج من المجلد؛ التحقق بعد resolve يضمن الاحتواء."
  },
  {
    "id": "py-20-029",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "كيف تتعامل Coroutine مع الإلغاء بصورة صحيحة؟",
    "options": [
      "تتجاهل CancelledError وتكمل دائماً",
      "تنظّف في finally ثم تعيد رفع CancelledError غالباً بدل ابتلاعه",
      "تحوّل الإلغاء إلى نجاح",
      "توقف Event Loop كله"
    ],
    "answer": 1,
    "explanation": "ابتلاع الإلغاء يكسر المهلات وإغلاق المهام المنظم."
  },
  {
    "id": "py-20-030",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "ما فائدة asyncio.TaskGroup في Python 3.11+؟",
    "options": [
      "تشغيل المهام في عمليات منفصلة",
      "استبدال await نهائياً",
      "منع أي استثناء",
      "إدارة مهام فرعية كوحدة منظمة وانتظارها ومعالجة استثناءاتها مجمعة"
    ],
    "answer": 3,
    "explanation": "Structured Concurrency يضمن ألا تتسرب مهام بعد خروج الكتلة."
  },
  {
    "id": "py-20-031",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "ما كلفة تمرير بيانات كبيرة إلى ProcessPoolExecutor؟",
    "options": [
      "تسلسلها بـ pickle ونسخها بين العمليات قد يلغي مكسب التوازي",
      "لا كلفة لأن الذاكرة مشتركة دائماً",
      "تحويلها إلى JSON حتماً",
      "حذفها بعد أول مهمة"
    ],
    "answer": 0,
    "explanation": "انفصال الذاكرة يعني IPC ونسخاً، فيجب موازنة حجم البيانات بالحساب."
  },
  {
    "id": "py-20-032",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "أي اختيار أنسب: آلاف اتصالات شبكة تنتظر ردوداً، وحساب صور مكثف؟",
    "options": [
      "Threads لحساب الصور فقط وAsync للصور",
      "عملية واحدة لكل اتصال شبكة دائماً",
      "Async أو Threads للشبكة، وMultiprocessing لحساب الصور",
      "eval لتسريع الاثنين"
    ],
    "answer": 2,
    "explanation": "I/O يستفيد من التزامن الخفيف، وCPU يحتاج عمليات لتجاوز GIL."
  },
  {
    "id": "py-20-033",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "ما الخطوة الصحيحة قبل تحسين أداء كود بطيء؟",
    "options": [
      "إعادة كتابته كله بلغة أخرى فوراً",
      "قياسه بـ cProfile أو perf_counter لتحديد عنق الزجاجة فعلياً",
      "إضافة Threads عشوائياً",
      "حذف الاختبارات"
    ],
    "answer": 1,
    "explanation": "التحسين بلا قياس قد يعالج جزءاً غير مؤثر ويعقد الكود."
  },
  {
    "id": "py-20-034",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "متى تفيد __slots__ في كلاس تُنشأ منه نسخ كثيرة؟",
    "options": [
      "تسريع الشبكة",
      "منع الوراثة دائماً",
      "جعل النسخ ثابتة",
      "تقليل ذاكرة كل نسخة بتجنب __dict__ غالباً مقابل مرونة أقل"
    ],
    "answer": 3,
    "explanation": "Slots تحدد الحقول مسبقاً وتوفر ذاكرة عند أعداد كبيرة."
  },
  {
    "id": "py-20-035",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "لماذا Generator أنسب من list لمعالجة ملف ضخم سطراً سطراً؟",
    "options": [
      "يولّد العناصر عند الطلب بذاكرة شبه ثابتة بدل تحميل الكل",
      "لأنه يرتب الأسطر",
      "لأنه يقرأ الملف أسرع دائماً في كل الحالات",
      "لأنه يمنع الأخطاء"
    ],
    "answer": 0,
    "explanation": "التكاسل يقلل الذاكرة، لكنه تسلسل يستهلك مرة واحدة غالباً."
  },
  {
    "id": "py-20-036",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "ما ممارسة آمنة لتشغيل أمر خارجي بوسائط مستخدم؟",
    "options": [
      "دمج الوسائط في نص وshell=True",
      "استخدام eval على الأمر",
      "قائمة وسائط وshell=False مع timeout والتحقق من الوسائط المسموحة",
      "منح الأمر صلاحيات واسعة دائماً"
    ],
    "answer": 2,
    "explanation": "فصل الوسائط يمنع تفسير الصدفة، والمهلة والتحقق يحدان الضرر."
  },
  {
    "id": "py-20-037",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "ما البديل الآمن لتبادل بيانات مع خدمة خارجية بدل pickle؟",
    "options": [
      "pickle مضغوط",
      "JSON مع التحقق من البنية والأنواع والحدود قبل الاستخدام",
      "eval لنص الخدمة",
      "YAML غير الآمن بتحميل كامل"
    ],
    "answer": 1,
    "explanation": "JSON بيانات فقط لا تنفذ كوداً، لكن يلزم Validation لأن الثقة غير مفترضة."
  },
  {
    "id": "py-20-038",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "كيف تحمي جالب روابط من المستخدم من SSRF؟",
    "options": [
      "قبول أي رابط يبدأ بـ http",
      "استخدام shell لتنفيذ curl",
      "إخفاء الرابط في سجل فقط",
      "قائمة سماح للمضيفين وحظر العناوين الخاصة بعد حل DNS وفحص إعادة التوجيه"
    ],
    "answer": 3,
    "explanation": "SSRF قد يصل لخدمات داخلية؛ التحقق من الوجهة النهائية أساسي."
  },
  {
    "id": "py-20-039",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "ما دفاع عملي ضد إغراق خدمة بطلبات ضخمة؟",
    "options": [
      "حدود لحجم الحمولة ومهلات وRate Limiting وPagination للنتائج",
      "قبول كل شيء وتكبير الذاكرة فقط",
      "استخدام eval أسرع",
      "إلغاء تسجيل الأخطاء"
    ],
    "answer": 0,
    "explanation": "الحدود المبكرة تمنع استنزاف الذاكرة والمعالج قبل المعالجة المكلفة."
  },
  {
    "id": "py-20-040",
    "topic": "Async, threading, multiprocessing, security and performance",
    "difficulty": "hard",
    "question": "ما خطر TOCTOU عند فحص وجود ملف ثم فتحه لاحقاً؟",
    "options": [
      "الملف يصبح أسرع",
      "الفحص يلغي الحاجة للصلاحيات",
      "قد يتغير الملف أو الرابط بين الفحص والفتح، والحل عملية ذرية مثل O_EXCL عند الإنشاء",
      "لا خطر في أي نظام"
    ],
    "answer": 2,
    "explanation": "الفجوة الزمنية بين Check وUse تسمح بتبديل الهدف، فتُفضّل العمليات الذرية."
  }
];
