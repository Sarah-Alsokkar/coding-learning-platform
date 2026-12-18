// بنك أسئلة PHP — بيانات فقط، منفصلة عن واجهة الاختبار.
// كل سؤال بهدف تعليمي فريد، والإجابة الصحيحة فهرسها في answer قبل أي خلط في الواجهة.

export type PhpDifficulty = "easy" | "medium" | "hard";

export type PhpQuestion = {
  id: string;
  topic: string;
  difficulty: PhpDifficulty;
  question: string;
  code?: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
};

export const phpQuestions: PhpQuestion[] = [
  {
    "id": "php-01-001",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "ما وسم فتح كود PHP القياسي الذي يُنصح باستخدامه دائماً؟",
    "options": [
      "<?",
      "<%",
      "<?php",
      "<php>"
    ],
    "answer": 2,
    "explanation": "الوسم القياسي هو <?php، أما <? فهو short tag وقد يعتمد على إعدادات الخادم."
  },
  {
    "id": "php-01-002",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "في ملف يحتوي كود PHP فقط، لماذا يُفضّل حذف وسم الإغلاق ?> في النهاية؟",
    "options": [
      "لأن PHP لا يقبل وسم الإغلاق أصلاً",
      "لتحويل الملف إلى HTML",
      "لمنع إخراج مسافات أو أسطر زائدة غير مقصودة",
      "لإلغاء الحاجة إلى الفواصل المنقوطة"
    ],
    "answer": 2,
    "explanation": "أي حرف بعد ?> يُرسل كمخرجات، وقد يسبب مشكلات مثل تعذّر إرسال headers لاحقاً."
  },
  {
    "id": "php-01-003",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "ما وظيفة الوسم المختصر <?= ؟",
    "options": [
      "تعريف متغير جديد",
      "بدء تعليق",
      "استيراد ملف آخر",
      "إخراج قيمة تعبير مباشرة كما يفعل echo"
    ],
    "answer": 3,
    "explanation": "الوسم <?= $x ?> مكافئ عملياً لكتابة echo داخل وسم PHP."
  },
  {
    "id": "php-01-004",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود؟",
    "code": "<?php echo \"A\", \"B\", 3;",
    "options": [
      "A B 3",
      "A",
      "خطأ لأن echo يقبل وسيطاً واحداً فقط",
      "AB3"
    ],
    "answer": 3,
    "explanation": "يقبل echo عدة وسائط مفصولة بفواصل ويخرجها متتالية دون فواصل."
  },
  {
    "id": "php-01-005",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "ما القيمة التي يعيدها print عند نجاحه؟",
    "options": [
      "true",
      "0",
      "null",
      "1"
    ],
    "answer": 3,
    "explanation": "print بنية لغوية تعيد دائماً 1، بخلاف echo الذي لا يعيد قيمة."
  },
  {
    "id": "php-01-006",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "أي صيغة تمثل تعليقاً متعدد الأسطر في PHP؟",
    "options": [
      "<!-- تعليق -->",
      "/* تعليق */",
      "** تعليق **",
      "## تعليق ##"
    ],
    "answer": 1,
    "explanation": "يبدأ التعليق متعدد الأسطر بـ /* وينتهي بـ */."
  },
  {
    "id": "php-01-007",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "أي علامتين تبدآن تعليقاً حتى نهاية السطر في PHP؟",
    "options": [
      "// و --",
      "# و /*",
      "// و #",
      "% و //"
    ],
    "answer": 2,
    "explanation": "كل من // و # يبدأ تعليقاً أحادي السطر."
  },
  {
    "id": "php-01-008",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "كيف يتعامل PHP مع حالة أحرف الكلمات المفتاحية مثل echo و ECHO؟",
    "options": [
      "حساسة دائماً",
      "تعمل الأحرف الكبيرة في CLI فقط",
      "تعمل إذا فُعّل strict_types",
      "غير حساسة لحالة الأحرف"
    ],
    "answer": 3,
    "explanation": "الكلمات المفتاحية وأسماء الدوال والكلاسات في PHP غير حساسة لحالة الأحرف."
  },
  {
    "id": "php-01-009",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "هل $Name و $name المتغير نفسه في PHP؟",
    "options": [
      "نعم دائماً",
      "نعم إذا كانت القيمة نصاً",
      "لا، أسماء المتغيرات حساسة لحالة الأحرف",
      "لا يعمل أي منهما"
    ],
    "answer": 2,
    "explanation": "أسماء المتغيرات حساسة لحالة الأحرف، فهما متغيران مختلفان."
  },
  {
    "id": "php-01-010",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "ما مخرجات تنفيذ الكود التالي؟",
    "code": "<?php echo \"Hi\" ?>",
    "options": [
      "خطأ لغياب الفاصلة المنقوطة",
      "لا شيء",
      "Hi ?>",
      "Hi"
    ],
    "answer": 3,
    "explanation": "الفاصلة المنقوطة قبل وسم الإغلاق اختيارية لأن ?> ينهي العبارة ضمنياً."
  },
  {
    "id": "php-01-011",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "ماذا يحدث للنص الموجود خارج وسوم PHP في ملف .php؟",
    "options": [
      "يُحذف دائماً",
      "يُفسّر كأوامر PHP",
      "يُرسل إلى المخرجات كما هو",
      "يسبب خطأ دائماً"
    ],
    "answer": 2,
    "explanation": "يعالج محرك PHP ما داخل الوسوم، ويرسل ما خارجها حرفياً إلى المخرجات."
  },
  {
    "id": "php-01-012",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "لماذا لا يحتاج echo إلى أقواس حول الوسيط عادة؟",
    "options": [
      "لأنه متغير خاص",
      "لأن الأقواس محظورة في PHP",
      "لأنه language construct وليس دالة عادية",
      "لأنه يعمل في HTML فقط"
    ],
    "answer": 2,
    "explanation": "echo بنية لغوية، والأقواس اختيارية لكنها قد تغيّر تجميع الوسائط عند استخدام الفواصل."
  },
  {
    "id": "php-01-013",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "ما العلامة المعتادة لإنهاء عبارة PHP؟",
    "options": [
      "النقطة .",
      "الفاصلة ,",
      "الفاصلة المنقوطة ;",
      "النقطتان :"
    ],
    "answer": 2,
    "explanation": "تنتهي معظم عبارات PHP بالفاصلة المنقوطة."
  },
  {
    "id": "php-01-014",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "لماذا يُفضّل <?php على الوسم القصير <? ؟",
    "options": [
      "لأن <? مخصص لقواعد البيانات",
      "لأن <?php يعمل دائماً بينما قد يُعطّل <? في الإعدادات",
      "لأن <?php أسرع دائماً بمرتين",
      "لأن <? لا يقبل المتغيرات"
    ],
    "answer": 1,
    "explanation": "الوسم القصير يعتمد على short_open_tag، أما الوسم القياسي فمتاح دائماً."
  },
  {
    "id": "php-01-015",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "كيف يتعامل PHP غالباً مع المسافات والأسطر الجديدة بين الرموز؟",
    "options": [
      "يحوّلها إلى نصوص",
      "يعدّ كل سطر برنامجاً مستقلاً",
      "يمنع وجودها داخل الكود",
      "يتجاهلها كفواصل تنسيقية"
    ],
    "answer": 3,
    "explanation": "المسافات البيضاء بين الرموز لا تغيّر المعنى عادة وتفيد في القراءة."
  },
  {
    "id": "php-01-016",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "في ملف يمزج HTML و PHP، ما ترتيب ظهور المخرجات؟",
    "options": [
      "HTML كله أولاً دائماً",
      "PHP كله أولاً دائماً",
      "بحسب ترتيب تنفيذ الكود والنصوص في الملف",
      "بحسب ترتيب أبجدي"
    ],
    "answer": 2,
    "explanation": "تُنتج المخرجات بالتسلسل الذي يعالج به المحرك الملف."
  },
  {
    "id": "php-01-017",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "easy",
    "question": "ما الذي يصل إلى المتصفح عند تنفيذ الكود؟",
    "code": "<?php echo \"<p>Hi</p>\";",
    "options": [
      "النص الحرفي echo فقط",
      "وسم p يحتوي Hi فيفسّره المتصفح كفقرة",
      "لا شيء لأن HTML لا يخرج من PHP",
      "خطأ في الصياغة"
    ],
    "answer": 1,
    "explanation": "يخرج PHP النص كما هو، ثم يفسّر المتصفح وسم HTML."
  },
  {
    "id": "php-01-018",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "medium",
    "question": "أين يجب وضع declare(strict_types=1)؟",
    "options": [
      "في نهاية الملف",
      "أول عبارة في الملف قبل أي كود أو مخرجات",
      "داخل كل دالة",
      "بعد أول echo"
    ],
    "answer": 1,
    "explanation": "يجب أن يكون declare(strict_types=1) أول عبارة في الملف ليؤثر في استدعاءات الدوال منه."
  },
  {
    "id": "php-01-019",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "medium",
    "question": "ما ناتج الكود إذا كان كل جزء على سطر مستقل كما هو مكتوب؟",
    "code": "A\n<?php echo \"B\"; ?>\nC",
    "options": [
      "A ثم B ثم سطر جديد ثم C",
      "ABC مع سطرين جديدين قبل C",
      "خطأ",
      "AB C دون سطر جديد بين B و C"
    ],
    "answer": 3,
    "explanation": "يحذف PHP سطراً جديداً واحداً يلي وسم الإغلاق مباشرة، فيلتصق C بما قبله بعد B."
  },
  {
    "id": "php-01-020",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "medium",
    "question": "ما ميزة heredoc الأساسية في كتابة نص متعدد الأسطر؟",
    "options": [
      "يسمح بدمج المتغيرات داخل النص دون هروب كثير من علامات الاقتباس",
      "يمنع أي متغيرات",
      "يحوّل النص إلى مصفوفة",
      "ينفّذ النص ككود"
    ],
    "answer": 0,
    "explanation": "يعمل heredoc بصورة قريبة من النصوص ذات الاقتباس المزدوج مع دعم interpolation."
  },
  {
    "id": "php-01-021",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "medium",
    "question": "ما الفرق الجوهري بين nowdoc و heredoc؟",
    "options": [
      "nowdoc مخصص للأرقام فقط",
      "nowdoc لا يفسّر المتغيرات ولا تسلسلات الهروب داخل النص",
      "heredoc لا يقبل أسطراً متعددة",
      "لا فرق بينهما"
    ],
    "answer": 1,
    "explanation": "يُكتب معرّف nowdoc بين اقتباسين مفردين فيعامل المحتوى حرفياً."
  },
  {
    "id": "php-01-022",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "medium",
    "question": "ماذا يحدث عند محاولة تداخل تعليقات /* ... */ داخل بعضها؟",
    "options": [
      "ينتهي التعليق عند أول */ وقد يصبح الباقي كوداً",
      "يدعم PHP التداخل الكامل",
      "يتحول التعليق إلى نص",
      "يتجاهل PHP الملف كله"
    ],
    "answer": 0,
    "explanation": "تعليقات /* */ لا تتداخل؛ أول إغلاق ينهي التعليق."
  },
  {
    "id": "php-01-023",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "medium",
    "question": "عند تشغيل الكود، ما الذي سيظهر؟",
    "code": "<?php echo \"a\" . \"b\";",
    "options": [
      "a.b",
      "a b",
      "خطأ لأن النقطة للكسور فقط",
      "ab"
    ],
    "answer": 3,
    "explanation": "النقطة في PHP عامل دمج النصوص string concatenation."
  },
  {
    "id": "php-01-024",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "medium",
    "question": "لماذا يصح إسناد نتيجة print إلى متغير ولا يصح ذلك مع echo؟",
    "options": [
      "لأن echo متغير",
      "لأن print أسرع",
      "لأن print يعيد 1 بينما echo لا يعيد قيمة",
      "لأن الإسناد يحتاج HTML"
    ],
    "answer": 2,
    "explanation": "يمكن استخدام print داخل تعبير لأنه يعيد قيمة، أما echo فلا."
  },
  {
    "id": "php-01-025",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "medium",
    "question": "ما النتيجة التي يطبعها الكود؟",
    "code": "<?php $s = '<?php'; echo $s;",
    "options": [
      "لا شيء",
      "خطأ لأن وسم الفتح داخل نص",
      "$s",
      "<?php"
    ],
    "answer": 3,
    "explanation": "ما داخل النص الحرفي لا يُفسّر كوسم PHP."
  },
  {
    "id": "php-01-026",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "hard",
    "question": "ماذا يحدث إذا وُضع HTML قبل declare(strict_types=1)؟",
    "code": "Hi\n<?php declare(strict_types=1);",
    "options": [
      "خطأ قاتل لأن declare يجب أن يكون أول عبارة",
      "يعمل strict_types بأثر رجعي",
      "يُحذف HTML تلقائياً",
      "يتحول الملف إلى وضع CLI"
    ],
    "answer": 0,
    "explanation": "أي مخرجات أو عبارة سابقة تمنع وضع declare(strict_types=1) بصورة صحيحة."
  },
  {
    "id": "php-01-027",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "hard",
    "question": "توقّع مخرجات الكود التالي.",
    "code": "<?php echo '?>'; ?>",
    "options": [
      "?>",
      "لا شيء",
      "خطأ لأن ?> يغلق PHP داخل النص",
      "'; ?>"
    ],
    "answer": 0,
    "explanation": "وسم الإغلاق داخل نص مقتبس لا ينهي كتلة PHP."
  },
  {
    "id": "php-01-028",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "hard",
    "question": "ما الذي سيعرضه تنفيذ هذا الكود؟",
    "code": "<?php // ملاحظة ?>Hello",
    "options": [
      "Hello",
      "لا شيء لأن التعليق يبتلع Hello",
      "// ملاحظة Hello",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "التعليق أحادي السطر ينتهي عند وسم الإغلاق ?>، فيخرج ما بعده كنص."
  },
  {
    "id": "php-01-029",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "hard",
    "question": "أي وصف صحيح لمعرّف إغلاق heredoc الحديث؟",
    "options": [
      "يجب أن يكون في أول عمود دائماً في كل الإصدارات",
      "لا يجوز أن يتبعه أي رمز في السطر نفسه مطلقاً",
      "يمكن إزاحته بشرط إزاحة أسطر المحتوى بالمقدار نفسه على الأقل",
      "يجب أن يكون بالأحرف الكبيرة فقط"
    ],
    "answer": 2,
    "explanation": "منذ PHP 7.3 يدعم heredoc الإغلاق المُزاح مع إزاحة المحتوى بصورة متناسقة."
  },
  {
    "id": "php-01-030",
    "topic": "Fundamentals, syntax and tags",
    "difficulty": "hard",
    "question": "اختر المخرجات الصحيحة للكود.",
    "code": "<?php /* ?> */ echo \"Hi\"; ?>",
    "options": [
      "Hi",
      "*/ echo \"Hi\";",
      "لا شيء",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "وسم الإغلاق داخل تعليق متعدد الأسطر لا ينهي كتلة PHP، فينفّذ echo."
  },
  {
    "id": "php-02-001",
    "topic": "Variables, types and type juggling",
    "difficulty": "easy",
    "question": "أي اسم متغير صالح في PHP؟",
    "options": [
      "$1user",
      "$user-name",
      "$_user1",
      "$user name"
    ],
    "answer": 2,
    "explanation": "يبدأ اسم المتغير بحرف أو underscore، ثم حروف أو أرقام أو underscores."
  },
  {
    "id": "php-02-002",
    "topic": "Variables, types and type juggling",
    "difficulty": "easy",
    "question": "لماذا يعد $1name اسماً غير صالح؟",
    "options": [
      "لأنه يحتوي حروفاً",
      "لأنه يبدأ برقم بعد علامة الدولار",
      "لأنه قصير",
      "لأن الأرقام ممنوعة في أي موضع"
    ],
    "answer": 1,
    "explanation": "لا يجوز أن يبدأ اسم المتغير برقم، وإن جازت الأرقام بعد الحرف الأول."
  },
  {
    "id": "php-02-003",
    "topic": "Variables, types and type juggling",
    "difficulty": "easy",
    "question": "ما قيمة $a في نهاية تنفيذ الكود؟",
    "code": "$a = 5; $b = $a; $b = 9;",
    "options": [
      "9",
      "null",
      "5",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "الإسناد العادي ينسخ القيمة، فتغيير $b لا يغيّر $a."
  },
  {
    "id": "php-02-004",
    "topic": "Variables, types and type juggling",
    "difficulty": "easy",
    "question": "بعد تنفيذ الكود، كم تصبح قيمة $a؟",
    "code": "$a = 5; $b = &$a; $b = 9;",
    "options": [
      "5",
      "null",
      "خطأ",
      "9"
    ],
    "answer": 3,
    "explanation": "الإسناد بالمرجع يجعل $b اسماً آخر للقيمة نفسها."
  },
  {
    "id": "php-02-005",
    "topic": "Variables, types and type juggling",
    "difficulty": "easy",
    "question": "ماذا يعيد gettype(3.5)؟",
    "options": [
      "\"float\"",
      "\"double\"",
      "\"decimal\"",
      "\"number\""
    ],
    "answer": 1,
    "explanation": "لأسباب تاريخية يعيد gettype اسم double لقيم float."
  },
  {
    "id": "php-02-006",
    "topic": "Variables, types and type juggling",
    "difficulty": "easy",
    "question": "ما نتيجة is_int(\"5\")؟",
    "options": [
      "true لأن النص رقمي",
      "false لأن القيمة نص رغم شكله الرقمي",
      "5",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "تفحص is_int النوع الفعلي لا إمكانية التحويل."
  },
  {
    "id": "php-02-007",
    "topic": "Variables, types and type juggling",
    "difficulty": "easy",
    "question": "ما نتيجة (int) 3.9؟",
    "options": [
      "4",
      "3",
      "3.9",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "التحويل من float إلى int يقتطع الجزء الكسري دون تقريب."
  },
  {
    "id": "php-02-008",
    "topic": "Variables, types and type juggling",
    "difficulty": "easy",
    "question": "ما نتيجة (bool) \"0\"؟",
    "options": [
      "true",
      "0",
      "false",
      "null"
    ],
    "answer": 2,
    "explanation": "النص \"0\" من القيم القليلة التي تتحول إلى false."
  },
  {
    "id": "php-02-009",
    "topic": "Variables, types and type juggling",
    "difficulty": "easy",
    "question": "ما نتيجة isset($x) إذا كان $x = null؟",
    "options": [
      "false",
      "true",
      "null",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "يعيد isset قيمة false للمتغير غير المعرف أو الذي قيمته null."
  },
  {
    "id": "php-02-010",
    "topic": "Variables, types and type juggling",
    "difficulty": "easy",
    "question": "ما نتيجة empty(\"0\")؟",
    "options": [
      "true",
      "false",
      "0",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "يعد empty النص \"0\" قيمة فارغة."
  },
  {
    "id": "php-02-011",
    "topic": "Variables, types and type juggling",
    "difficulty": "easy",
    "question": "كيف يُعرّف ثابت عام باسم MAX_SIZE وقيمة 100 بصيغة const؟",
    "options": [
      "$MAX_SIZE = const 100;",
      "const MAX_SIZE = 100;",
      "const $MAX_SIZE = 100;",
      "define const MAX_SIZE 100;"
    ],
    "answer": 1,
    "explanation": "تُعرّف الثوابت بـ const دون علامة دولار قبل الاسم."
  },
  {
    "id": "php-02-012",
    "topic": "Variables, types and type juggling",
    "difficulty": "medium",
    "question": "ما قيمة $$name في الكود؟",
    "code": "$name = 'city'; $city = 'Damascus';",
    "options": [
      "city",
      "Damascus",
      "name",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "المتغير الديناميكي $$name يعني المتغير الذي اسمه قيمة $name أي $city."
  },
  {
    "id": "php-02-013",
    "topic": "Variables, types and type juggling",
    "difficulty": "medium",
    "question": "ماذا تفعل الكلمة static قبل متغير محلي داخل دالة؟",
    "options": [
      "تجعله ثابتاً لا يتغير أبداً",
      "تجعله عاماً في كل الملفات",
      "تحذفه بعد كل استدعاء",
      "تحتفظ بقيمته بين استدعاءات الدالة"
    ],
    "answer": 3,
    "explanation": "يبقى المتغير static محتفظاً بقيمته بين الاستدعاءات مع بقاء نطاقه محلياً."
  },
  {
    "id": "php-02-014",
    "topic": "Variables, types and type juggling",
    "difficulty": "medium",
    "question": "ما دور global $count داخل دالة؟",
    "options": [
      "يربط الاسم المحلي بالمتغير العام $count",
      "ينشئ ثابتاً عاماً",
      "ينسخ القيمة مرة واحدة فقط دائماً",
      "يحذف المتغير العام"
    ],
    "answer": 0,
    "explanation": "تجعل global الدالة تتعامل مع المتغير العام نفسه لا متغيراً محلياً منفصلاً."
  },
  {
    "id": "php-02-015",
    "topic": "Variables, types and type juggling",
    "difficulty": "medium",
    "question": "ما نتيجة isset($x) بعد تنفيذ الكود؟",
    "code": "$x = 10; unset($x);",
    "options": [
      "true",
      "10",
      "خطأ",
      "false"
    ],
    "answer": 3,
    "explanation": "يحذف unset المتغير من النطاق الحالي."
  },
  {
    "id": "php-02-016",
    "topic": "Variables, types and type juggling",
    "difficulty": "medium",
    "question": "ما نوع PHP_INT_MAX + 1؟",
    "options": [
      "int أكبر بلا حد",
      "string",
      "bool",
      "float بسبب تجاوز حد int"
    ],
    "answer": 3,
    "explanation": "عند تجاوز أكبر قيمة int يحوّل PHP النتيجة إلى float."
  },
  {
    "id": "php-02-017",
    "topic": "Variables, types and type juggling",
    "difficulty": "medium",
    "question": "ما قيمة التعبير؟",
    "code": "0b1010 + 1_000",
    "options": [
      "1002",
      "1100",
      "خطأ بسبب underscore",
      "1010"
    ],
    "answer": 3,
    "explanation": "القيمة الثنائية 0b1010 تساوي 10، و1_000 تساوي 1000، والمجموع 1010."
  },
  {
    "id": "php-02-018",
    "topic": "Variables, types and type juggling",
    "difficulty": "medium",
    "question": "لماذا قد تكون نتيجة (0.1 + 0.2 === 0.3) هي false؟",
    "options": [
      "لأن تمثيل float الثنائي تقريبي لكثير من الكسور العشرية",
      "لأن PHP يجمع النصوص فقط",
      "لأن === لا يعمل مع الأرقام",
      "لأن 0.1 قيمة صحيحة"
    ],
    "answer": 0,
    "explanation": "لا تُمثّل بعض الكسور العشرية بدقة في float، فيظهر فرق صغير."
  },
  {
    "id": "php-02-019",
    "topic": "Variables, types and type juggling",
    "difficulty": "medium",
    "question": "ما ناتج تشغيل هذا المقطع؟",
    "code": "echo (string) true . '|' . (string) false;",
    "options": [
      "1|",
      "true|false",
      "|",
      "1|0"
    ],
    "answer": 0,
    "explanation": "يتحول true إلى النص \"1\" ويتحول false إلى نص فارغ."
  },
  {
    "id": "php-02-020",
    "topic": "Variables, types and type juggling",
    "difficulty": "medium",
    "question": "ما نتيجة is_numeric(\"1e3\")؟",
    "options": [
      "false لأن فيها حرفاً",
      "1000",
      "true لأنها صيغة عددية علمية",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "تقبل is_numeric الصيغة الأسية مثل 1e3."
  },
  {
    "id": "php-02-021",
    "topic": "Variables, types and type juggling",
    "difficulty": "medium",
    "question": "ما الفرق العملي بين var_dump و print_r عند فحص قيمة؟",
    "options": [
      "print_r يعرض النوع دائماً و var_dump لا يعرضه",
      "var_dump يعرض النوع والقيمة بتفصيل أكبر",
      "كلاهما يعيد مصفوفة",
      "var_dump مخصص للنصوص فقط"
    ],
    "answer": 1,
    "explanation": "يعرض var_dump النوع والطول والقيمة، وهو أدق للتشخيص."
  },
  {
    "id": "php-02-022",
    "topic": "Variables, types and type juggling",
    "difficulty": "medium",
    "question": "كيف يمكن تعديل متغير عام $total من داخل دالة عبر $GLOBALS؟",
    "options": [
      "$GLOBALS->$total++",
      "global['total']++",
      "$GLOBALS['total']++",
      "$$GLOBALS total++"
    ],
    "answer": 2,
    "explanation": "المصفوفة $GLOBALS تتيح الوصول إلى المتغيرات العامة بمفاتيح أسمائها."
  },
  {
    "id": "php-02-023",
    "topic": "Variables, types and type juggling",
    "difficulty": "hard",
    "question": "حدّد القيمة النهائية للمتغير $a.",
    "code": "$a = [1, 2]; $b = $a; $b[] = 3;",
    "options": [
      "[1, 2, 3]",
      "null",
      "خطأ",
      "[1, 2] دون تغيير"
    ],
    "answer": 3,
    "explanation": "المصفوفات في PHP قيم تُنسخ دلالياً، فتعديل $b لا يعدّل $a ما لم يوجد مرجع."
  },
  {
    "id": "php-02-024",
    "topic": "Variables, types and type juggling",
    "difficulty": "hard",
    "question": "ما قيمة $a[0] بعد تنفيذ الكود؟",
    "code": "$a = [1, 2]; $r = &$a[0]; $r = 9;",
    "options": [
      "1",
      "9",
      "2",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "المرجع إلى عنصر المصفوفة يجعل تعديل $r تعديلاً للعنصر نفسه."
  },
  {
    "id": "php-02-025",
    "topic": "Variables, types and type juggling",
    "difficulty": "hard",
    "question": "ما نتيجة (int) -3.9؟",
    "options": [
      "-4",
      "-3",
      "3",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "الاقتطاع نحو الصفر يجعل -3.9 تصبح -3 لا -4."
  },
  {
    "id": "php-02-026",
    "topic": "Variables, types and type juggling",
    "difficulty": "hard",
    "question": "ماذا يحدث عند echo لمصفوفة مباشرة في PHP 8؟",
    "options": [
      "تُطبع العناصر مفصولة بفواصل",
      "يُخرج JSON تلقائياً",
      "تحذير Array to string conversion ويُخرج النص Array",
      "خطأ قاتل دائماً"
    ],
    "answer": 2,
    "explanation": "لا تتحول المصفوفة تلقائياً إلى نص مفيد؛ يظهر تحذير ويُخرج Array."
  },
  {
    "id": "php-02-027",
    "topic": "Variables, types and type juggling",
    "difficulty": "hard",
    "question": "ما الفرق بين empty($undef) و is_null($undef) لمتغير غير معرف؟",
    "options": [
      "كلاهما يعيد false دون تحذير",
      "empty يعيد true دون تحذير، بينما قراءة $undef في is_null تسبب تحذيراً",
      "is_null يعرف المتغير تلقائياً",
      "empty يسبب خطأ قاتلاً"
    ],
    "answer": 1,
    "explanation": "empty و isset لا يقيّمان المتغير غير المعرف بالطريقة المسببة للتحذير."
  },
  {
    "id": "php-02-028",
    "topic": "Variables, types and type juggling",
    "difficulty": "hard",
    "question": "ما القيمة التي يحتفظ بها $a بعد التنفيذ؟",
    "code": "$a = 1; $b = &$a; unset($b);",
    "options": [
      "1",
      "null",
      "غير معرف",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "حذف أحد المراجع بـ unset يفك الربط ولا يحذف القيمة من الاسم الآخر."
  },
  {
    "id": "php-02-029",
    "topic": "Variables, types and type juggling",
    "difficulty": "hard",
    "question": "ما نوع وقيمة التعبير \"2e2\" + 1؟",
    "options": [
      "int قيمته 201",
      "string قيمته 2e21",
      "float قيمته 201.0",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "النص العددي بصيغة أسية يتحول إلى float عند العملية الحسابية."
  },
  {
    "id": "php-02-030",
    "topic": "Variables, types and type juggling",
    "difficulty": "hard",
    "question": "ماذا يحدث عند حساب \"5abc\" + 1 في PHP 8؟",
    "options": [
      "النتيجة 1 دون تحذير",
      "خطأ قاتل",
      "تحذير leading-numeric والنتيجة 6",
      "النتيجة النصية 5abc1"
    ],
    "answer": 2,
    "explanation": "النص الذي يبدأ برقم ثم حروف leading-numeric؛ يُستخدم الجزء الرقمي مع تحذير."
  },
  {
    "id": "php-03-001",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما قيمة 7 % 3؟",
    "options": [
      "1",
      "2",
      "2.33",
      "0"
    ],
    "answer": 0,
    "explanation": "عامل باقي القسمة % يعيد باقي قسمة 7 على 3 وهو 1."
  },
  {
    "id": "php-03-002",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما قيمة 2 ** 3؟",
    "options": [
      "6",
      "9",
      "8",
      "5"
    ],
    "answer": 2,
    "explanation": "عامل الأس ** يرفع 2 إلى القوة 3."
  },
  {
    "id": "php-03-003",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما قيمة intdiv(7, 2)؟",
    "options": [
      "3.5",
      "4",
      "3",
      "1"
    ],
    "answer": 2,
    "explanation": "تعيد intdiv خارج القسمة الصحيح مقتطعاً نحو الصفر."
  },
  {
    "id": "php-03-004",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما ناتج \"A\" . 5؟",
    "options": [
      "A.5",
      "A5",
      "5A",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "عامل النقطة يدمج القيم بعد تحويلها إلى نصوص."
  },
  {
    "id": "php-03-005",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين == و ===؟",
    "options": [
      "=== للمقارنة النصية فقط",
      "== أسرع دائماً ولا فرق دلالياً",
      "== يقارن بعد type juggling، و=== يشترط النوع نفسه أيضاً",
      "=== يعيّن قيمة أيضاً"
    ],
    "answer": 2,
    "explanation": "المقارنة الصارمة === تتحقق من القيمة والنوع دون تحويل."
  },
  {
    "id": "php-03-006",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما نتيجة 5 === \"5\"؟",
    "options": [
      "true لأن القيمة العددية واحدة",
      "5",
      "خطأ",
      "false لاختلاف النوع"
    ],
    "answer": 3,
    "explanation": "رغم تساوي القيمة ظاهرياً يختلف int عن string فتفشل المقارنة الصارمة."
  },
  {
    "id": "php-03-007",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما نتيجة !true؟",
    "options": [
      "false",
      "true",
      "0",
      "null"
    ],
    "answer": 0,
    "explanation": "عامل النفي المنطقي ! يعكس القيمة المنطقية."
  },
  {
    "id": "php-03-008",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "متى يعيد $a && $b قيمة true؟",
    "options": [
      "عندما يكون أحدهما فقط truthy",
      "دائماً",
      "عندما يكون الطرفان falsy",
      "عندما يكون الطرفان truthy"
    ],
    "answer": 3,
    "explanation": "عامل AND المنطقي يتطلب صدق الطرفين."
  },
  {
    "id": "php-03-009",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما قيمة $x بعد تنفيذ الكود؟",
    "code": "$x = 5; $x += 3;",
    "options": [
      "5",
      "3",
      "8",
      "53"
    ],
    "answer": 2,
    "explanation": "عامل الإسناد المركب += يضيف 3 إلى القيمة الحالية."
  },
  {
    "id": "php-03-010",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما قيمة $s في نهاية تنفيذ الكود؟",
    "code": "$s = 'A'; $s .= 'B';",
    "options": [
      "A.B",
      "B",
      "خطأ",
      "AB"
    ],
    "answer": 3,
    "explanation": "عامل .= يدمج النص الجديد بنهاية النص الحالي ويسنده."
  },
  {
    "id": "php-03-011",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما قيمة $i بعد تنفيذ الكود؟",
    "code": "$i = 5; $j = $i++;",
    "options": [
      "5",
      "6",
      "4",
      "7"
    ],
    "answer": 1,
    "explanation": "تزيد الزيادة البعدية $i بعد إسناد قيمته القديمة إلى $j."
  },
  {
    "id": "php-03-012",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما قيمة $j في الكود؟",
    "code": "$i = 5; $j = ++$i;",
    "options": [
      "5",
      "4",
      "6",
      "7"
    ],
    "answer": 2,
    "explanation": "الزيادة القبلية تزيد $i أولاً ثم تسند القيمة الجديدة."
  },
  {
    "id": "php-03-013",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما نتيجة 3 > 2 ? 'yes' : 'no'؟",
    "options": [
      "no",
      "yes",
      "true",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "العامل الثلاثي يختار الفرع الأول عند صدق الشرط."
  },
  {
    "id": "php-03-014",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما قيمة $name في الكود؟",
    "code": "$name = $input ?? 'guest'; // $input غير معرف",
    "options": [
      "null مع تحذير",
      "input",
      "خطأ قاتل",
      "guest"
    ],
    "answer": 3,
    "explanation": "عامل ?? يستخدم البديل إذا كان الطرف الأيسر غير معرف أو null دون تحذير."
  },
  {
    "id": "php-03-015",
    "topic": "Operators and comparison",
    "difficulty": "easy",
    "question": "ما نتيجة 10 <=> 20؟",
    "options": [
      "-1",
      "1",
      "0",
      "false"
    ],
    "answer": 0,
    "explanation": "عامل spaceship يعيد -1 إذا كان الأيسر أصغر من الأيمن."
  },
  {
    "id": "php-03-016",
    "topic": "Operators and comparison",
    "difficulty": "medium",
    "question": "ما قيمة -7 % 3؟",
    "options": [
      "-1",
      "2",
      "1",
      "-2"
    ],
    "answer": 0,
    "explanation": "إشارة نتيجة % في PHP تتبع إشارة المقسوم، فتكون -1."
  },
  {
    "id": "php-03-017",
    "topic": "Operators and comparison",
    "difficulty": "medium",
    "question": "ما قيمة 2 ** 3 ** 2؟",
    "options": [
      "64 لأن التنفيذ من اليسار",
      "36",
      "خطأ",
      "512 لأن ** ترابطه من اليمين"
    ],
    "answer": 3,
    "explanation": "عامل الأس right-associative، فيُحسب 3**2 أولاً ثم 2**9."
  },
  {
    "id": "php-03-018",
    "topic": "Operators and comparison",
    "difficulty": "medium",
    "question": "ما قيمة -3 ** 2؟",
    "options": [
      "9",
      "6",
      "خطأ",
      "-9"
    ],
    "answer": 3,
    "explanation": "لعامل ** أولوية أعلى من السالب الأحادي في هذا الموضع، فيُحسب -(3**2)."
  },
  {
    "id": "php-03-019",
    "topic": "Operators and comparison",
    "difficulty": "medium",
    "question": "ما ناتج الكود في PHP 8؟",
    "code": "echo 'x' . 1 + 2;",
    "options": [
      "x12",
      "x3",
      "3x",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "في PHP 8 أولوية الجمع أعلى من أولوية الدمج، فيُحسب 1+2 قبل الدمج."
  },
  {
    "id": "php-03-020",
    "topic": "Operators and comparison",
    "difficulty": "medium",
    "question": "ما نتيجة 0 == \"foo\" في PHP 8؟",
    "options": [
      "false",
      "true",
      "0",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "منذ PHP 8 لا يتحول النص غير العددي إلى 0 عند مقارنته برقم؛ يُحوّل الرقم إلى نص."
  },
  {
    "id": "php-03-021",
    "topic": "Operators and comparison",
    "difficulty": "medium",
    "question": "ما نتيجة \"10\" == \"1e1\"؟",
    "options": [
      "false لاختلاف الشكل",
      "true لأن كليهما نص عددي قيمته 10",
      "1",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "عند مقارنة نصين عدديين بالمقارنة الفضفاضة تُقارن قيمتاهما العددية."
  },
  {
    "id": "php-03-022",
    "topic": "Operators and comparison",
    "difficulty": "medium",
    "question": "ما قيمة $e في الكود؟",
    "code": "$e = false or true;",
    "options": [
      "false لأن or أولويته أقل من الإسناد",
      "true",
      "null",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "يُنفّذ الإسناد قبل or منخفض الأولوية، فتبقى $e بقيمة false."
  },
  {
    "id": "php-03-023",
    "topic": "Operators and comparison",
    "difficulty": "medium",
    "question": "ما قيمة $f في الكود؟",
    "code": "$f = false || true;",
    "options": [
      "false",
      "true لأن || أولويته أعلى من الإسناد",
      "null",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "عامل || أعلى أولوية من الإسناد، فيُسند ناتج العملية المنطقية."
  },
  {
    "id": "php-03-024",
    "topic": "Operators and comparison",
    "difficulty": "medium",
    "question": "ما قيمة $x في الكود؟",
    "code": "$x = '' ?: 'fallback';",
    "options": [
      "نص فارغ",
      "true",
      "fallback",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "صيغة Elvis تعيد الطرف الأيمن إذا كان الأيسر falsy."
  },
  {
    "id": "php-03-025",
    "topic": "Operators and comparison",
    "difficulty": "medium",
    "question": "كيف يعمل ??= في الكود؟",
    "code": "$x = null; $x ??= 5;",
    "options": [
      "يسند 5 لأن $x قيمته null",
      "يسند 5 دائماً حتى لو كانت له قيمة",
      "يقارن فقط دون إسناد",
      "يحذف $x"
    ],
    "answer": 0,
    "explanation": "عامل ??= يسند فقط إذا كان المتغير غير معرف أو null."
  },
  {
    "id": "php-03-026",
    "topic": "Operators and comparison",
    "difficulty": "hard",
    "question": "ما نتيجة [1, 2] == [1 => 2, 0 => 1]؟",
    "options": [
      "false لاختلاف الترتيب",
      "خطأ",
      "null",
      "true لأن == للمصفوفات يتجاهل ترتيب أزواج المفتاح والقيمة"
    ],
    "answer": 3,
    "explanation": "المساواة الفضفاضة للمصفوفات تتحقق من الأزواج نفسها دون اشتراط الترتيب."
  },
  {
    "id": "php-03-027",
    "topic": "Operators and comparison",
    "difficulty": "hard",
    "question": "ما نتيجة [1, 2] === [1 => 2, 0 => 1]؟",
    "options": [
      "true لأن العناصر نفسها",
      "false لأن === يشترط الترتيب والنوع نفسهما",
      "خطأ",
      "1"
    ],
    "answer": 1,
    "explanation": "المساواة الصارمة للمصفوفات تشترط الأزواج نفسها بالترتيب والأنواع نفسها."
  },
  {
    "id": "php-03-028",
    "topic": "Operators and comparison",
    "difficulty": "hard",
    "question": "بعد تنفيذ الكود، ما القيمة النهائية لـ $s؟",
    "code": "$s = 'z'; $s++;",
    "options": [
      "z1",
      "{",
      "aa",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "زيادة النص الأبجدي تعمل كعدّاد، فتتحول z إلى aa."
  },
  {
    "id": "php-03-029",
    "topic": "Operators and comparison",
    "difficulty": "hard",
    "question": "ما نتيجة null == '' و null === '' على الترتيب؟",
    "options": [
      "true ثم false",
      "false ثم true",
      "true ثم true",
      "false ثم false"
    ],
    "answer": 0,
    "explanation": "المقارنة الفضفاضة تعد null مساوياً للنص الفارغ، والصارمة ترفض لاختلاف النوع."
  },
  {
    "id": "php-03-030",
    "topic": "Operators and comparison",
    "difficulty": "hard",
    "question": "لماذا تُعد مقارنة float بـ == محفوفة بالمخاطر عملياً؟",
    "options": [
      "لأن == لا يعمل مع float",
      "لأن PHP يحوّل float إلى string دائماً",
      "لأن النتيجة عشوائية",
      "لأن أخطاء التمثيل الثنائي قد تجعل قيمتين متقاربتين غير متساويتين تماماً"
    ],
    "answer": 3,
    "explanation": "الأفضل مقارنة الفرق المطلق بعتبة epsilon مناسبة بدل المساواة التامة."
  },
  {
    "id": "php-04-001",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "متى يُنفّذ فرع else في عبارة if؟",
    "options": [
      "دائماً بعد if",
      "عندما يكون شرط if وكل elseif قبله false",
      "عندما يكون الشرط true",
      "قبل فحص الشرط"
    ],
    "answer": 1,
    "explanation": "يُنفّذ else فقط إذا لم يتحقق أي شرط سابق."
  },
  {
    "id": "php-04-002",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "بعد تنفيذ الكود، ما المخرجات؟",
    "code": "$x = 2; if ($x > 5) echo 'A'; elseif ($x > 1) echo 'B'; else echo 'C';",
    "options": [
      "A",
      "B",
      "C",
      "AB"
    ],
    "answer": 1,
    "explanation": "الشرط الأول false والثاني true فيُطبع B."
  },
  {
    "id": "php-04-003",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين while و do-while؟",
    "options": [
      "while ينفّذ مرة واحدة دائماً",
      "do-while لا يحتاج شرطاً",
      "لا فرق",
      "do-while ينفّذ الجسم مرة واحدة على الأقل قبل فحص الشرط"
    ],
    "answer": 3,
    "explanation": "يفحص while الشرط قبل أول تنفيذ، بينما يفحص do-while بعد التنفيذ الأول."
  },
  {
    "id": "php-04-004",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "كم مرة يُطبع الرقم في الكود؟",
    "code": "for ($i = 0; $i < 3; $i++) echo $i;",
    "options": [
      "مرتين: 01",
      "4 مرات: 0123",
      "لا شيء",
      "3 مرات: 012"
    ],
    "answer": 3,
    "explanation": "يأخذ $i القيم 0 و1 و2 ثم يتوقف عند 3."
  },
  {
    "id": "php-04-005",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما القيمة المطبوعة عند تشغيل الكود؟",
    "code": "foreach (['a', 'b'] as $v) echo $v;",
    "options": [
      "ba",
      "0a1b",
      "ab",
      "خطأ"
    ],
    "answer": 2,
    "explanation": "يمر foreach على القيم بترتيبها ويطبع a ثم b."
  },
  {
    "id": "php-04-006",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "كيف نحصل على المفتاح والقيمة معاً في foreach؟",
    "options": [
      "foreach ($a as $k, $v)",
      "foreach ($k => $v in $a)",
      "foreach ($a as $k => $v)",
      "for ($a as $k => $v)"
    ],
    "answer": 2,
    "explanation": "الصيغة الصحيحة تستخدم => بين المفتاح والقيمة."
  },
  {
    "id": "php-04-007",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما وظيفة break داخل حلقة؟",
    "options": [
      "تخطي التكرار الحالي فقط",
      "إعادة بدء الحلقة",
      "إنهاء البرنامج كله دائماً",
      "إنهاء الحلقة فوراً"
    ],
    "answer": 3,
    "explanation": "يخرج break من أقرب حلقة أو switch محيط."
  },
  {
    "id": "php-04-008",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما وظيفة continue داخل حلقة؟",
    "options": [
      "تخطي بقية التكرار الحالي والانتقال للتالي",
      "إنهاء الحلقة نهائياً",
      "تكرار السطر السابق",
      "الخروج من الدالة"
    ],
    "answer": 0,
    "explanation": "ينهي continue التكرار الحالي فقط ولا ينهي الحلقة كلها."
  },
  {
    "id": "php-04-009",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ماذا يحدث في switch إذا غاب break بعد case مطابقة؟",
    "options": [
      "يتوقف switch تلقائياً",
      "يحدث خطأ دائماً",
      "يستمر التنفيذ في case التالية وهو fallthrough",
      "يعود إلى أول case"
    ],
    "answer": 2,
    "explanation": "لا يتوقف switch عند نهاية case دون break بل يكمل للأسفل."
  },
  {
    "id": "php-04-010",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "متى يُنفّذ default في switch؟",
    "options": [
      "إذا لم تطابق أي case قيمة التعبير، مع مراعاة fallthrough",
      "دائماً في النهاية",
      "قبل كل case",
      "إذا كانت القيمة null فقط"
    ],
    "answer": 0,
    "explanation": "default هو الفرع الاحتياطي عند عدم وجود مطابقة."
  },
  {
    "id": "php-04-011",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما نوع مقارنة match في PHP 8؟",
    "options": [
      "مقارنة فضفاضة ==",
      "مقارنة صارمة === دون type juggling",
      "مقارنة نصية فقط",
      "لا يقارن أصلاً"
    ],
    "answer": 1,
    "explanation": "يستخدم match المقارنة الصارمة، فيختلف 1 عن \"1\"."
  },
  {
    "id": "php-04-012",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما قيمة $label في الكود؟",
    "code": "$label = match(2) { 1 => 'one', 2 => 'two', default => 'other' };",
    "options": [
      "one",
      "two",
      "other",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "يطابق match القيمة 2 مع الذراع الثانية ويعيد two."
  },
  {
    "id": "php-04-013",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "هل يحدث fallthrough في match؟",
    "options": [
      "لا، تُنفّذ الذراع المطابقة فقط",
      "نعم دائماً",
      "نعم عند غياب default",
      "نعم مع الأرقام فقط"
    ],
    "answer": 0,
    "explanation": "لا يحتاج match إلى break لأنه لا يسقط إلى الذراع التالية."
  },
  {
    "id": "php-04-014",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "حدّد ناتج الكود التالي بدقة.",
    "code": "$i = 0; while ($i < 2) { echo $i; $i++; }",
    "options": [
      "012",
      "12",
      "01",
      "لا شيء"
    ],
    "answer": 2,
    "explanation": "تُطبع القيمتان 0 و1 ثم يصبح الشرط false."
  },
  {
    "id": "php-04-015",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "ما الذي يخرجه هذا الكود إلى الشاشة؟",
    "code": "do { echo 'X'; } while (false);",
    "options": [
      "لا شيء",
      "X بلا نهاية",
      "خطأ",
      "X مرة واحدة"
    ],
    "answer": 3,
    "explanation": "ينفّذ do-while الجسم قبل فحص الشرط أول مرة."
  },
  {
    "id": "php-04-016",
    "topic": "Control flow and match",
    "difficulty": "easy",
    "question": "أي عبارة تختار مساراً واحداً من قيم متعددة لمتغير واحد بصورة مقروءة؟",
    "options": [
      "switch أو match بحسب الحاجة",
      "echo",
      "unset",
      "global"
    ],
    "answer": 0,
    "explanation": "صُممت switch و match للاختيار بين حالات متعددة."
  },
  {
    "id": "php-04-017",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ماذا يفعل break 2 داخل حلقتين متداخلتين؟",
    "options": [
      "يكرر break مرتين على المستوى نفسه",
      "يتخطى تكرارين",
      "ينهي البرنامج حتماً",
      "يخرج من مستويين محيطين"
    ],
    "answer": 3,
    "explanation": "الرقم بعد break يحدد عدد مستويات الحلقات أو switch التي يتم الخروج منها."
  },
  {
    "id": "php-04-018",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "لماذا يُنصح بـ unset($v) بعد foreach بالمرجع؟",
    "options": [
      "لفك بقاء $v مرجعاً لآخر عنصر ومنع تعديله لاحقاً بالخطأ",
      "لحذف المصفوفة كلها",
      "لإعادة ترتيب العناصر",
      "لتحويل المرجع إلى نص"
    ],
    "answer": 0,
    "explanation": "بعد الحلقة يبقى متغير المرجع مرتبطاً بآخر عنصر ما لم يُفك."
  },
  {
    "id": "php-04-019",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "عند تنفيذ المقطع، ما النتيجة الظاهرة؟",
    "code": "$a = [1, 2]; foreach ($a as &$v) $v *= 10; unset($v); echo implode(',', $a);",
    "options": [
      "1,2",
      "10,2",
      "خطأ",
      "10,20"
    ],
    "answer": 3,
    "explanation": "المرجع &$v يجعل التعديل ينعكس على عناصر المصفوفة نفسها."
  },
  {
    "id": "php-04-020",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "كيف يقارن switch قيمة التعبير مع case؟",
    "options": [
      "بمقارنة فضفاضة ==",
      "بمقارنة صارمة ===",
      "بمقارنة مرجعية",
      "لا يقارن بل ينفّذ الكل"
    ],
    "answer": 0,
    "explanation": "يستخدم switch المساواة الفضفاضة، بخلاف match."
  },
  {
    "id": "php-04-021",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما المخرجات المتوقعة هنا؟",
    "code": "switch ('1') { case 1: echo 'int'; break; default: echo 'other'; }",
    "options": [
      "other",
      "int",
      "لا شيء",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "المقارنة الفضفاضة في switch تعد '1' مساوية لـ 1."
  },
  {
    "id": "php-04-022",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ما قيمة $r في الكود؟",
    "code": "$r = match('1') { 1 => 'int', '1' => 'string', default => 'other' };",
    "options": [
      "string",
      "int",
      "other",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "مقارنة match صارمة، فلا يطابق النص '1' العدد 1 بل يطابق ذراع النص."
  },
  {
    "id": "php-04-023",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "ماذا يحدث إذا لم تطابق أي ذراع في match ولم يوجد default؟",
    "options": [
      "يُرمى UnhandledMatchError",
      "يعيد null تلقائياً",
      "يعيد false",
      "ينفّذ أول ذراع"
    ],
    "answer": 0,
    "explanation": "match تعبير يجب أن ينتج قيمة، وغياب المطابقة دون default خطأ."
  },
  {
    "id": "php-04-024",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "كيف تجمع ذراع match واحدة قيمتين تؤديان للنتيجة نفسها؟",
    "options": [
      "بفصل الشروط بفواصل مثل 1, 2 => 'small'",
      "باستخدام fallthrough",
      "بتكرار default",
      "باستخدام break"
    ],
    "answer": 0,
    "explanation": "تسمح match بعدة شروط مفصولة بفواصل في الذراع الواحدة."
  },
  {
    "id": "php-04-025",
    "topic": "Control flow and match",
    "difficulty": "medium",
    "question": "اختر ما سيطبعه الكود فعلياً.",
    "code": "for ($i = 0; $i < 5; $i++) { if ($i === 2) continue; echo $i; }",
    "options": [
      "01234",
      "013",
      "234",
      "0134"
    ],
    "answer": 3,
    "explanation": "يتخطى continue طباعة 2 ويكمل بقية القيم."
  },
  {
    "id": "php-04-026",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "ماذا يفعل continue داخل switch موجود داخل حلقة؟",
    "options": [
      "يكمل الحلقة الخارجية دائماً",
      "ينهي البرنامج",
      "يتصرف كـ break للـ switch ما لم يُستخدم continue 2",
      "يعيد تنفيذ case"
    ],
    "answer": 2,
    "explanation": "داخل switch يُعامل continue كـ break، ولتجاوز الحلقة الخارجية يلزم continue 2."
  },
  {
    "id": "php-04-027",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "ما نتيجة تنفيذ هذا المثال؟",
    "code": "switch (2) { default: echo 'D'; case 2: echo 'B'; break; case 3: echo 'C'; }",
    "options": [
      "DB",
      "B",
      "BC",
      "D"
    ],
    "answer": 1,
    "explanation": "يبدأ التنفيذ من case المطابقة أينما كان موضع default، ثم يتوقف عند break."
  },
  {
    "id": "php-04-028",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "ما قيمة $grade في الكود؟",
    "code": "$score = 85; $grade = match(true) { $score >= 90 => 'A', $score >= 80 => 'B', default => 'C' };",
    "options": [
      "B",
      "A",
      "C",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "مطابقة true مع شروط منطقية تجعل أول شرط صادق هو الذراع المختارة."
  },
  {
    "id": "php-04-029",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "في حلقة for، متى تُنفّذ عبارة الزيادة عند وجود continue؟",
    "options": [
      "لا تُنفّذ أبداً",
      "تُنفّذ قبل فحص الشرط للتكرار التالي",
      "تُنفّذ مرة واحدة قبل الحلقة",
      "تُنفّذ بعد انتهاء الحلقة فقط"
    ],
    "answer": 1,
    "explanation": "في for ينتقل continue إلى عبارة التحديث ثم إلى فحص الشرط."
  },
  {
    "id": "php-04-030",
    "topic": "Control flow and match",
    "difficulty": "hard",
    "question": "توقّع ما سيظهر بعد تشغيل الكود.",
    "code": "$a = ['x' => 1, 'y' => 2]; foreach ($a as $k => $v) { if ($k === 'x') $a['z'] = 3; echo $k; }",
    "options": [
      "xyz",
      "xy دون z لأن foreach يعمل على نسخة من المصفوفة عند عدم استخدام مرجع",
      "x فقط",
      "خطأ"
    ],
    "answer": 1,
    "explanation": "إضافة عنصر أثناء foreach بالقيمة لا توسّع التكرار الحالي على المصفوفة الأصلية."
  },
  {
    "answer": 1,
    "code": "function add($a, $b) { return $a + $b; }\necho add(2, 3);",
    "difficulty": "easy",
    "explanation": "return تعيد القيمة إلى مكان الاستدعاء وتنهي تنفيذ الدالة، فيُطبع 5.",
    "id": "php-05-001",
    "options": [
      "طباعة الناتج مباشرة",
      "إرجاع قيمة وإنهاء تنفيذ الدالة",
      "تعريف متغير عام",
      "تكرار الدالة"
    ],
    "question": "ما وظيفة كلمة return داخل function؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "$name هو parameter في التعريف، بينما القيمة الممررة عند الاستدعاء هي argument.",
    "id": "php-05-002",
    "options": [
      "argument",
      "parameter",
      "return type",
      "closure"
    ],
    "question": "في تعريف function greet($name) ما اسم $name؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 2,
    "code": "function hi($name = 'Sara') { return \"Hi $name\"; }\necho hi();",
    "difficulty": "easy",
    "explanation": "القيمة الافتراضية default parameter تُستخدم عند غياب الوسيط.",
    "id": "php-05-003",
    "options": [
      "خطأ إجباري",
      "Hi",
      "Hi Sara",
      "null"
    ],
    "question": "ما ناتج استدعاء الدالة دون وسيط؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 3,
    "code": "function f() { $x = 1; }\nvar_dump(f());",
    "difficulty": "easy",
    "explanation": "الدالة التي لا تعيد قيمة صراحة تعيد null ضمنياً.",
    "id": "php-05-004",
    "options": [
      "0",
      "false",
      "سلسلة فارغة",
      "null"
    ],
    "question": "ماذا تعيد دالة بلا return صريحة؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 0,
    "code": "$x = 10;\nfunction show() { echo $x; }",
    "difficulty": "easy",
    "explanation": "متغيرات النطاق العام لا تدخل local scope للدالة تلقائياً في PHP.",
    "id": "php-05-005",
    "options": [
      "لأن للدالة local scope مستقلاً",
      "لأن echo لا تعمل داخل الدوال",
      "لأن $x ثابت",
      "لأن الدالة يجب أن تكون static"
    ],
    "question": "لماذا لا يظهر $x الخارجي داخل الدالة تلقائياً؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 2,
    "code": "$count = 1;\nfunction inc() { global $count; $count++; }\ninc(); echo $count;",
    "difficulty": "easy",
    "explanation": "global تجعل $count داخل الدالة إشارة إلى المتغير العام نفسه.",
    "id": "php-05-006",
    "options": [
      "تنشئ نسخة محلية",
      "تطبع 1",
      "تربط المتغير بالعام فيصبح 2",
      "تحذف المتغير"
    ],
    "question": "ما أثر كلمة global داخل دالة؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 1,
    "code": "function counter() { static $n = 0; return ++$n; }\necho counter() . counter();",
    "difficulty": "easy",
    "explanation": "static local variable تحتفظ بقيمتها بين الاستدعاءات فتخرج 1 ثم 2.",
    "id": "php-05-007",
    "options": [
      "11",
      "12",
      "21",
      "00"
    ],
    "question": "ما ناتج الاستدعاءين؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 3,
    "code": "$double = function($n) { return $n * 2; };",
    "difficulty": "easy",
    "explanation": "المتغير يحمل Closure object ويُستدعى كدالة: $double(4).",
    "id": "php-05-008",
    "options": [
      "double(4)",
      "$double->call(4) فقط",
      "call double 4",
      "$double(4)"
    ],
    "question": "كيف تُستدعى anonymous function المخزنة في متغير؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 0,
    "code": "$factor = 3;\n$f = function($n) use ($factor) { return $n * $factor; };\necho $f(4);",
    "difficulty": "easy",
    "explanation": "use تلتقط متغيرات من النطاق المحيط لتستخدمها closure، والناتج 12.",
    "id": "php-05-009",
    "options": [
      "استيراد $factor من النطاق المحيط",
      "تعريف namespace",
      "حذف $factor",
      "جعل الدالة عامة"
    ],
    "question": "ما دور use في closure؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 1,
    "code": "$tax = 0.1;\n$total = fn($price) => $price * (1 + $tax);\necho $total(100);",
    "difficulty": "easy",
    "explanation": "arrow functions تلتقط متغيرات النطاق المحيط تلقائياً بالقيمة دون use.",
    "id": "php-05-010",
    "options": [
      "تحتاج use دائماً",
      "تلتقط $tax تلقائياً بالقيمة",
      "تعدّل $tax الأصلي",
      "لا تقبل parameters"
    ],
    "question": "ما ميزة arrow function في التقاط المتغيرات؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 2,
    "code": "function sum(...$nums) { return array_sum($nums); }\necho sum(1, 2, 3);",
    "difficulty": "easy",
    "explanation": "variadic parameter يجمع أي عدد من الوسائط في مصفوفة $nums، والناتج 6.",
    "id": "php-05-011",
    "options": [
      "reference parameter",
      "named argument",
      "variadic parameter يجمع الوسائط في array",
      "spread عند التعريف فقط للمصفوفات النصية"
    ],
    "question": "ماذا يعني ...$nums في تعريف دالة؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 2,
    "code": "$x = 1;\n$f = function() use (&$x) { $x++; };\n$f(); $f(); echo $x;",
    "difficulty": "medium",
    "explanation": "الالتقاط بالمرجع use (&$x) يجعل تعديلات closure تؤثر في المتغير الأصلي.",
    "id": "php-05-012",
    "options": [
      "1",
      "2",
      "3",
      "خطأ"
    ],
    "question": "ما ناتج الكود عند ربط المتغير بالمرجع داخل closure؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 1,
    "code": "$factor = 2;\n$f = function($n) use ($factor) { return $n * $factor; };\n$factor = 10;\necho $f(5);",
    "difficulty": "medium",
    "explanation": "الالتقاط بالقيمة يأخذ نسخة وقت إنشاء closure، فيبقى العامل 2.",
    "id": "php-05-013",
    "options": [
      "50",
      "10",
      "5",
      "خطأ"
    ],
    "question": "ماذا يحدث عند تغيير $factor بعد إنشاء closure تلتقطه بالقيمة؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 3,
    "code": "$len = strlen(...);\necho $len('PHP');",
    "difficulty": "medium",
    "explanation": "صيغة first-class callable تحوّل الدالة إلى Closure قابلة للتخزين والتمرير.",
    "id": "php-05-014",
    "options": [
      "استدعاء بلا وسائط",
      "variadic فقط",
      "حذف الدالة",
      "first-class callable ينشئ Closure من الدالة"
    ],
    "question": "ما معنى strlen(...) في PHP 8.1؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 0,
    "code": "function user($name, $age, $city = 'X') {}\nuser(age: 20, name: 'Sara');",
    "difficulty": "medium",
    "explanation": "named arguments تسمح بتحديد الوسيط باسمه وتخطي الوسائط الاختيارية الوسطى.",
    "id": "php-05-015",
    "options": [
      "تمرير الوسائط بالاسم وبترتيب مختلف وتخطي الاختياري",
      "تعريف ثوابت",
      "إلغاء parameters",
      "تحويل الدالة إلى closure"
    ],
    "question": "ما فائدة named arguments هنا؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 1,
    "code": "function show(int|string $id): string { return (string) $id; }",
    "difficulty": "medium",
    "explanation": "union type int|string يقبل أياً من النوعين.",
    "id": "php-05-016",
    "options": [
      "int فقط",
      "int أو string",
      "array أو object",
      "null فقط"
    ],
    "question": "ماذا يقبل union type التالي؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "علامة ? قبل النوع تجعله nullable أي يقبل النوع أو null.",
    "id": "php-05-017",
    "options": [
      "string اختيارية عند الاستدعاء",
      "array من strings",
      "string أو null",
      "reference إلى string"
    ],
    "question": "ماذا يعني ?string كنوع إرجاع؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 3,
    "code": "function fact($n) { return $n <= 1 ? 1 : $n * fact($n - 1); }\necho fact(4);",
    "difficulty": "medium",
    "explanation": "4×3×2×1=24، وشرط التوقف base case عند n<=1.",
    "id": "php-05-018",
    "options": [
      "12",
      "16",
      "4",
      "24"
    ],
    "question": "ما ناتج recursion التالي؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 0,
    "code": "if ($flag) { function go() {} }\ngo();",
    "difficulty": "medium",
    "explanation": "الدالة المعرّفة شرطياً لا توجد إلا بعد تنفيذ كتلة التعريف فعلياً.",
    "id": "php-05-019",
    "options": [
      "لأن التعريف المشروط لا يُسجَّل إلا عند تنفيذ كتلته",
      "لأن الدوال لا تُعرَّف داخل if أبداً",
      "لأن go اسم محجوز",
      "لأن الشرط يحتاج return"
    ],
    "question": "لماذا قد يفشل استدعاء دالة معرّفة داخل شرط قبل تنفيذ الشرط؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 1,
    "code": "function inc(&$n) { $n++; }\n$x = 5; inc($x); echo $x;",
    "difficulty": "medium",
    "explanation": "علامة & في parameter تجعل الدالة تعدّل المتغير الأصلي مباشرة.",
    "id": "php-05-020",
    "options": [
      "5",
      "6",
      "خطأ نوع",
      "null"
    ],
    "question": "ما ناتج pass by reference؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 2,
    "code": "function add($a, $b) { return $a + $b; }\necho add(...[3, 4]);",
    "difficulty": "medium",
    "explanation": "argument unpacking يمرر عناصر المصفوفة كوسائط فردية، والناتج 7.",
    "id": "php-05-021",
    "options": [
      "يجمع الناتج في array",
      "ينشئ reference",
      "يفكّ عناصر المصفوفة إلى وسائط منفصلة",
      "يحوّلها إلى string"
    ],
    "question": "ماذا يفعل ... عند الاستدعاء؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 3,
    "code": "$f = static function() { return 1; };",
    "difficulty": "medium",
    "explanation": "static closure لا ترتبط تلقائياً بـ $this ولا تقبل الربط بكائن.",
    "id": "php-05-022",
    "options": [
      "تُستدعى مرة واحدة فقط",
      "تحتفظ بمتغيرات static فقط",
      "لا تقبل use",
      "لا تُربط بـ $this ولا يمكن ربطها بكائن لاحقاً"
    ],
    "question": "ما خاصية static closure؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 0,
    "code": "class A { private $v = 7; }\n$f = function() { return $this->v; };\n$g = $f->bindTo(new A, A::class);\necho $g();",
    "difficulty": "hard",
    "explanation": "bindTo يربط $this ونطاق الوصول، فيمكن قراءة الخاصية الخاصة داخل closure المربوطة.",
    "id": "php-05-023",
    "options": [
      "يربط closure بكائن ونطاق class فيصل إلى private property ويطبع 7",
      "ينسخ الكائن",
      "يجعل $v عامة دائماً",
      "يحوّل closure إلى method دائمة في class"
    ],
    "question": "ماذا يفعل Closure::bindTo؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 1,
    "code": "function gen() { yield 1; yield 2; }\n$g = gen();",
    "difficulty": "hard",
    "explanation": "وجود yield يجعل الدالة generator تعيد Generator ويتوقف التنفيذ عند كل yield.",
    "id": "php-05-024",
    "options": [
      "array",
      "Generator object وتنفيذها كسول lazy",
      "int",
      "Closure"
    ],
    "question": "ما نوع القيمة المعادة من دالة تحتوي yield؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 2,
    "code": "function fail(): never { throw new Exception('x'); }",
    "difficulty": "hard",
    "explanation": "never يعني أن الدالة لا تنتهي بإرجاع طبيعي إطلاقاً.",
    "id": "php-05-025",
    "options": [
      "عند إرجاع null",
      "عند إرجاع void",
      "عندما لا تعود الدالة أبداً بشكل طبيعي كأن ترمي exception أو تنهي التنفيذ",
      "عند إرجاع false"
    ],
    "question": "متى يصح نوع الإرجاع never؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 3,
    "difficulty": "hard",
    "explanation": "callable نوع زائف واسع، أما Closure فهو class محدد لكائنات الدوال المجهولة.",
    "id": "php-05-026",
    "options": [
      "لا فرق",
      "callable يقبل closures فقط",
      "Closure يقبل اسم دالة نصياً",
      "callable أوسع: يقبل اسم دالة أو array callable أو Closure، بينما Closure يقبل كائن Closure فقط"
    ],
    "question": "ما الفرق بين type hint من نوع callable ونوع Closure؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 0,
    "code": "$data = ['n' => 1];\nfunction &ref() { global $data; return $data['n']; }\n$r = &ref(); $r = 9; echo $data['n'];",
    "difficulty": "hard",
    "explanation": "& في التعريف وعند الإسناد تجعل $r مرجعاً للعنصر الأصلي.",
    "id": "php-05-027",
    "options": [
      "return by reference فيصبح الناتج 9",
      "parameter بالمرجع",
      "الدالة static",
      "إرجاع نسخة"
    ],
    "question": "ماذا تعني & قبل اسم الدالة في تعريفها؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 1,
    "code": "$rate = 2;\n$f = fn($n) => $n * $rate;\n$rate = 5;\necho $f(10);",
    "difficulty": "hard",
    "explanation": "arrow function تلتقط بالقيمة وقت إنشائها، فيبقى $rate داخلها 2.",
    "id": "php-05-028",
    "options": [
      "50",
      "20",
      "10",
      "خطأ"
    ],
    "question": "ما ناتج arrow function بعد تغيير المتغير الملتقط؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 2,
    "code": "function walk($n) { static $calls = 0; $calls++; if ($n > 0) walk($n - 1); return $calls; }\necho walk(2);",
    "difficulty": "hard",
    "explanation": "المتغير static واحد مشترك عبر الاستدعاءات المتداخلة أيضاً، وعدد الاستدعاءات 3.",
    "id": "php-05-029",
    "options": [
      "لكل استدعاء نسخة مستقلة فيطبع 1",
      "تُصفَّر عند كل recursion",
      "نسخة واحدة مشتركة بين كل الاستدعاءات فيطبع 3",
      "تسبب خطأ"
    ],
    "question": "كيف تتصرف static variable داخل دالة recursive؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 3,
    "code": "$a = 1; $b = 1;\n$f = function() use ($a, &$b) { $a = 10; $b = 10; };\n$f(); echo \"$a$b\";",
    "difficulty": "hard",
    "explanation": "$a نسخة محلية لا تؤثر في الأصل، و$b بالمرجع يتغير، فيُطبع 110.",
    "id": "php-05-030",
    "options": [
      "1010",
      "11",
      "101",
      "110"
    ],
    "question": "ما ناتج الجمع بين الالتقاط بالقيمة والمرجع؟",
    "topic": "Functions, scope and closures"
  },
  {
    "answer": 0,
    "code": "echo strlen('PHP');",
    "difficulty": "easy",
    "explanation": "strlen تعيد طول السلسلة بالبايتات، وهنا 3.",
    "id": "php-06-001",
    "options": [
      "عدد البايتات في السلسلة",
      "عدد الكلمات",
      "آخر حرف",
      "موضع أول حرف"
    ],
    "question": "ماذا تعيد strlen؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "أحرف UTF-8 العربية تشغل أكثر من بايت، وmb_strlen تعدّ الأحرف فعلياً.",
    "id": "php-06-002",
    "options": [
      "لأنها أسرع دائماً",
      "لأنها تعدّ الأحرف متعددة البايتات لا البايتات",
      "لأن strlen لا تعمل مع العربية إطلاقاً",
      "لأنها تزيل المسافات"
    ],
    "question": "لماذا تُفضَّل mb_strlen للنص العربي؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 2,
    "code": "echo 'Hello' . ' ' . 'PHP';",
    "difficulty": "easy",
    "explanation": "عامل الدمج في PHP هو النقطة، لا علامة الجمع.",
    "id": "php-06-003",
    "options": [
      "+",
      "&",
      "النقطة .",
      "الفاصلة فقط"
    ],
    "question": "ما عامل دمج السلاسل concatenation في PHP؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 3,
    "code": "$name = 'Sara';\necho 'Hi $name'; echo \"Hi $name\";",
    "difficulty": "easy",
    "explanation": "يُطبع Hi $name ثم Hi Sara لأن interpolation يحدث في الاقتباس المزدوج.",
    "id": "php-06-004",
    "options": [
      "لا فرق",
      "المفردة تفسّر المتغيرات",
      "المزدوجة لا تقبل المسافات",
      "المزدوجة تفسّر المتغيرات وتسلسلات الهروب، والمفردة شبه حرفية"
    ],
    "question": "ما الفرق بين علامتي الاقتباس المفردة والمزدوجة؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 0,
    "code": "var_dump(strpos('PHP', 'P'));",
    "difficulty": "easy",
    "explanation": "strpos تعيد 0 عند التطابق في البداية وfalse عند عدم الوجود، فالمقارنة الصارمة ضرورية.",
    "id": "php-06-005",
    "options": [
      "لأن الموضع 0 قيمة falsy لكنه نتيجة صحيحة",
      "لأنها تعيد null دائماً",
      "لأنها تعيد string",
      "لأن المواضع تبدأ من 1"
    ],
    "question": "لماذا يجب فحص نتيجة strpos بـ !== false؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 1,
    "code": "echo substr('Hello', 1, 3);",
    "difficulty": "easy",
    "explanation": "الترتيب: السلسلة ثم موضع البدء ثم الطول، والناتج ell.",
    "id": "php-06-006",
    "options": [
      "substr(length, start, string)",
      "substr(string, start, length)",
      "substr(start, string, length)",
      "substr(string, length, start)"
    ],
    "question": "ما ترتيب وسائط substr الصحيح؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 2,
    "code": "echo str_replace('cat', 'dog', 'cat cat');",
    "difficulty": "easy",
    "explanation": "str_replace تستبدل جميع الظهورات دون regex.",
    "id": "php-06-007",
    "options": [
      "تستبدل أول ظهور فقط",
      "تحذف السلسلة",
      "تستبدل كل الظهورات فتطبع dog dog",
      "تبحث بـ regex"
    ],
    "question": "ماذا تفعل str_replace؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 3,
    "code": "echo strtolower('PHp');",
    "difficulty": "easy",
    "explanation": "strtolower تحوّل الحروف اللاتينية إلى صغيرة.",
    "id": "php-06-008",
    "options": [
      "PHp",
      "PHP",
      "pHp",
      "php"
    ],
    "question": "ما ناتج strtolower؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 0,
    "code": "var_dump(trim('  hi  '));",
    "difficulty": "easy",
    "explanation": "trim تزيل whitespace من بداية السلسلة ونهايتها فقط.",
    "id": "php-06-009",
    "options": [
      "المسافات البيضاء من الطرفين",
      "المسافات الداخلية",
      "كل الأحرف",
      "علامات الاقتباس فقط"
    ],
    "question": "ماذا تزيل trim افتراضياً؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 1,
    "code": "$parts = explode(',', 'a,b,c');",
    "difficulty": "easy",
    "explanation": "explode تقسّم السلسلة عند الفاصل وتعيد مصفوفة.",
    "id": "php-06-010",
    "options": [
      "string مدمجة",
      "array من الأجزاء المفصولة بالفاصلة",
      "عدد الأجزاء",
      "أول جزء فقط"
    ],
    "question": "ماذا تعيد explode؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 2,
    "code": "echo implode('-', ['2026', '12', '18']);",
    "difficulty": "easy",
    "explanation": "implode تدمج عناصر المصفوفة بفاصل واحد.",
    "id": "php-06-011",
    "options": [
      "str_split",
      "trim",
      "implode وتطبع 2026-12-18",
      "explode نفسها"
    ],
    "question": "ما عكس explode عملياً؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 3,
    "code": "echo sprintf('%s has %d points', 'Sara', 95);",
    "difficulty": "easy",
    "explanation": "%s للسلسلة و%d للعدد الصحيح في سلسلة التنسيق.",
    "id": "php-06-012",
    "options": [
      "%s has %d points",
      "Sara has %d points",
      "خطأ",
      "Sara has 95 points"
    ],
    "question": "ماذا يطبع sprintf؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 0,
    "code": "var_dump(str_contains('Hello PHP', 'PHP'));",
    "difficulty": "easy",
    "explanation": "str_contains متاحة منذ PHP 8 وتعيد قيمة منطقية.",
    "id": "php-06-013",
    "options": [
      "str_contains وتعيد true",
      "contains_str",
      "in_string",
      "str_has"
    ],
    "question": "ما الدالة الحديثة لفحص احتواء سلسلة على أخرى؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 1,
    "code": "var_dump(str_starts_with('PHP 8', 'PHP'));",
    "difficulty": "easy",
    "explanation": "الدالة تأخذ السلسلة الكاملة haystack أولاً ثم البادئة needle.",
    "id": "php-06-014",
    "options": [
      "needle ثم haystack",
      "haystack ثم needle",
      "prefix فقط",
      "string ثم length"
    ],
    "question": "ما ترتيب وسائط str_starts_with؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "nowdoc يُكتب بعلامة اقتباس مفردة حول المعرّف فلا يحدث interpolation.",
    "id": "php-06-015",
    "options": [
      "nowdoc يفسّر المتغيرات",
      "heredoc للأرقام فقط",
      "heredoc يفسّر المتغيرات كالاقتباس المزدوج وnowdoc حرفي كالمفرد",
      "لا فرق"
    ],
    "question": "ما الفرق بين heredoc وnowdoc؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 3,
    "code": "echo substr('Hello World', -5);",
    "difficulty": "medium",
    "explanation": "البدء السالب يعدّ من نهاية السلسلة، فيُؤخذ آخر 5 أحرف.",
    "id": "php-06-016",
    "options": [
      "Hello",
      "World مع مسافة قبلها",
      "خطأ",
      "World"
    ],
    "question": "ما ناتج substr بسالب؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 0,
    "code": "echo str_pad('7', 3, '0', STR_PAD_LEFT);",
    "difficulty": "medium",
    "explanation": "str_pad تحشو السلسلة حتى الطول المطلوب، وSTR_PAD_LEFT يجعل الحشو يساراً.",
    "id": "php-06-017",
    "options": [
      "تطبع 007 بحشو يساري",
      "تطبع 700",
      "تحذف الأصفار",
      "تكرر السلسلة 3 مرات كاملة"
    ],
    "question": "ماذا تفعل str_pad؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 1,
    "code": "echo number_format(1234567.891, 2);",
    "difficulty": "medium",
    "explanation": "بالإعدادات الافتراضية: فاصلة للآلاف ونقطة عشرية ورقمان بعدها.",
    "id": "php-06-018",
    "options": [
      "1234567.89",
      "1,234,567.89",
      "1.234.567,89 حتماً",
      "1234568"
    ],
    "question": "ما ناتج number_format؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 2,
    "code": "var_dump(preg_match('/\\d+/', 'abc123'));",
    "difficulty": "medium",
    "explanation": "preg_match تعيد 1 عند التطابق و0 عند عدمه وfalse عند خطأ النمط.",
    "id": "php-06-019",
    "options": [
      "true",
      "السلسلة المطابقة",
      "1",
      "موضع التطابق"
    ],
    "question": "ماذا تعيد preg_match عند وجود تطابق؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 3,
    "code": "var_dump(strcmp('apple', 'banana') < 0);",
    "difficulty": "medium",
    "explanation": "strcmp تعيد قيمة سالبة إذا كانت الأولى أصغر معجمياً، وصفراً عند التساوي.",
    "id": "php-06-020",
    "options": [
      "false لأن apple أطول",
      "خطأ",
      "تعيد true دائماً",
      "true لأن apple تسبق banana أبجدياً فالنتيجة سالبة"
    ],
    "question": "كيف تفسَّر نتيجة strcmp؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "ucfirst للسلسلة كاملة وucwords لكل كلمة فيها.",
    "id": "php-06-021",
    "options": [
      "ucfirst تكبّر أول حرف من السلسلة وucwords أول حرف من كل كلمة",
      "العكس",
      "كلتاهما تكبّر كل الأحرف",
      "ucwords تحذف المسافات"
    ],
    "question": "ما الفرق بين ucfirst وucwords؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 1,
    "code": "echo str_repeat('ab', 3);",
    "difficulty": "medium",
    "explanation": "str_repeat تكرر السلسلة كاملة العدد المطلوب من المرات.",
    "id": "php-06-022",
    "options": [
      "ab3",
      "ababab",
      "aaabbb",
      "خطأ"
    ],
    "question": "ما ناتج str_repeat؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "strrev تعمل على مستوى البايت، فتنكسر تسلسلات UTF-8 متعددة البايتات.",
    "id": "php-06-023",
    "options": [
      "لأنها تحذف العربية",
      "لأنها تترجم النص",
      "لأنها تعكس البايتات لا الأحرف متعددة البايتات",
      "لأنها تعمل على الأرقام فقط"
    ],
    "question": "لماذا قد تفسد strrev نصاً عربياً UTF-8؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "هي ترميز مخرجات لسياق HTML، وليست حماية لقاعدة البيانات أو تشفيراً.",
    "id": "php-06-024",
    "options": [
      "تشفير كلمات المرور",
      "تنظيف SQL",
      "ضغط النص",
      "تحويل أحرف مثل < و> إلى entities لمنع كسر HTML وXSS"
    ],
    "question": "ما الغرض الصحيح من htmlspecialchars عند طباعة مدخلات المستخدم في HTML؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 0,
    "code": "echo strtr('hello world', ['hello' => 'hi', 'world' => 'PHP']);",
    "difficulty": "medium",
    "explanation": "strtr بالمصفوفة تفضّل أطول تطابق ولا تعيد معالجة النص المستبدَل.",
    "id": "php-06-025",
    "options": [
      "تستبدل أطول المفاتيح المطابقة أولاً دون إعادة استبدال الناتج",
      "تستبدل حرفاً واحداً فقط",
      "تعكس السلسلة",
      "تبحث بـ regex"
    ],
    "question": "ماذا تفعل strtr بصيغة المصفوفة؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 1,
    "code": "echo str_replace(['a', 'b'], ['b', 'c'], 'a');",
    "difficulty": "hard",
    "explanation": "str_replace تعالج العناصر بالتتابع، فتتحول a إلى b ثم b إلى c.",
    "id": "php-06-026",
    "options": [
      "تطبع a",
      "تطبع c لأن ناتج الاستبدال الأول يُستبدل مجدداً",
      "تطبع b حتماً",
      "خطأ"
    ],
    "question": "ما مشكلة الاستبدال المتسلسل في str_replace بالمصفوفات؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 2,
    "code": "echo preg_replace('/(\\w+)@(\\w+)/', '$2:$1', 'sara@mail');",
    "difficulty": "hard",
    "explanation": "$1 و$2 تشيران إلى مجموعات الالتقاط في النمط بالترتيب.",
    "id": "php-06-027",
    "options": [
      "حرف $ ثم 1 حرفياً",
      "عدد التطابقات",
      "backreference للمجموعة الملتقطة الأولى فالناتج mail:sara",
      "موضع التطابق"
    ],
    "question": "ماذا يعني $1 في بديل preg_replace؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 3,
    "code": "echo sprintf('%2$s %1$s', 'first', 'second');",
    "difficulty": "hard",
    "explanation": "%2$s تعني الوسيط الثاني و%1$s تعني الأول، فيمكن إعادة الترتيب.",
    "id": "php-06-028",
    "options": [
      "first second",
      "%2$s %1$s",
      "second second",
      "second first"
    ],
    "question": "ما ناتج sprintf بالمواضع الصريحة؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "hash_equals مصممة لمقارنة السلاسل الحساسة دون تسرّب زمني يعتمد على موضع الاختلاف.",
    "id": "php-06-029",
    "options": [
      "لأنها مقارنة ثابتة الزمن timing-safe تقلل تسريب المعلومات عبر زمن التنفيذ",
      "لأنها أسرع دائماً",
      "لأنها تشفّر token",
      "لأنها تتجاهل حالة الأحرف"
    ],
    "question": "لماذا تُستخدم hash_equals لمقارنة tokens؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 1,
    "code": "preg_match('/(?<year>\\d{4})-(?<month>\\d{2})/', '2026-12', $m);\necho $m['year'];",
    "difficulty": "hard",
    "explanation": "المجموعات المسماة تظهر في مصفوفة النتائج بمفاتيح نصية ورقمية معاً.",
    "id": "php-06-030",
    "options": [
      "2026-12 كاملة",
      "2026 بمفتاح نصي year إضافة إلى المفاتيح الرقمية",
      "12",
      "خطأ صياغة"
    ],
    "question": "ماذا تلتقط named groups في preg_match؟",
    "topic": "Strings and string functions"
  },
  {
    "answer": 1,
    "code": "$a = ['x', 'y']; echo $a[0];",
    "difficulty": "easy",
    "explanation": "الفهارس الرقمية تبدأ من 0 افتراضياً.",
    "id": "php-07-001",
    "options": [
      "1",
      "x عند index 0",
      "y",
      "null"
    ],
    "question": "ما أول index في indexed array؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 2,
    "code": "$user = ['name' => 'Sara', 'age' => 20];",
    "difficulty": "easy",
    "explanation": "الوصول يكون بالمفتاح النصي بين قوسين مربعين.",
    "id": "php-07-002",
    "options": [
      "$user->name",
      "$user[0] دائماً",
      "$user['name']",
      "$user.name"
    ],
    "question": "كيف تصل إلى قيمة في associative array؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 3,
    "code": "echo count([1, 2, [3, 4]]);",
    "difficulty": "easy",
    "explanation": "count تعدّ عناصر المستوى الأول فقط دون COUNT_RECURSIVE.",
    "id": "php-07-003",
    "options": [
      "4",
      "2",
      "خطأ",
      "3 عناصر في المستوى الأول"
    ],
    "question": "ماذا تعيد count؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 0,
    "code": "$a = [1, 2]; $a[] = 3;",
    "difficulty": "easy",
    "explanation": "القوسان الفارغان يضيفان عنصراً بأكبر مفتاح رقمي +1.",
    "id": "php-07-004",
    "options": [
      "$a[] = 3 تضيف بمفتاح رقمي تالٍ",
      "$a .= 3",
      "$a + 3",
      "push $a 3"
    ],
    "question": "ما أبسط طريقة لإضافة عنصر لنهاية مصفوفة؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 1,
    "code": "var_dump(in_array('PHP', ['JS', 'PHP']));",
    "difficulty": "easy",
    "explanation": "in_array تأخذ القيمة المطلوبة needle أولاً ثم المصفوفة haystack.",
    "id": "php-07-005",
    "options": [
      "haystack ثم needle",
      "needle ثم haystack",
      "array فقط",
      "value ثم key"
    ],
    "question": "ما ترتيب وسائط in_array؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 2,
    "code": "print_r(array_keys(['a' => 1, 'b' => 2]));",
    "difficulty": "easy",
    "explanation": "array_keys تعيد كل المفاتيح في مصفوفة مفهرسة رقمياً.",
    "id": "php-07-006",
    "options": [
      "القيم 1 و2",
      "عدد العناصر",
      "مصفوفة بالمفاتيح a وb",
      "أول مفتاح فقط"
    ],
    "question": "ماذا تعيد array_keys؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "array_values تعيد القيم بمفاتيح رقمية متسلسلة جديدة.",
    "id": "php-07-007",
    "options": [
      "لفرز القيم",
      "لحذف القيم المكررة",
      "لعكس المصفوفة",
      "لإعادة فهرسة القيم رقمياً من 0 مع التخلص من المفاتيح الأصلية"
    ],
    "question": "متى تفيد array_values؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "sort ترتّب وتعيد الفهرسة، وasort ترتّب القيم مع الحفاظ على مفاتيحها.",
    "id": "php-07-008",
    "options": [
      "sort تعيد فهرسة المفاتيح وasort تحافظ على ارتباط المفتاح بالقيمة",
      "العكس",
      "asort تنازلية دائماً",
      "لا فرق"
    ],
    "question": "ما الفرق بين sort وasort؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 1,
    "code": "print_r(array_merge([1, 2], [3]));",
    "difficulty": "easy",
    "explanation": "array_merge تلحق العناصر الرقمية وتعيد فهرستها.",
    "id": "php-07-009",
    "options": [
      "[1,2] فقط",
      "array_merge فتنتج [1,2,3]",
      "عامل .",
      "implode"
    ],
    "question": "كيف تدمج مصفوفتين رقميتين مع إعادة الفهرسة؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 2,
    "code": "$a = ['x' => null];\nvar_dump(isset($a['x']), array_key_exists('x', $a));",
    "difficulty": "easy",
    "explanation": "isset تتحقق من الوجود وعدم null، أما array_key_exists فتتحقق من المفتاح فقط.",
    "id": "php-07-010",
    "options": [
      "كلتاهما true",
      "كلتاهما false",
      "isset تعيد false مع null بينما array_key_exists تعيد true لوجود المفتاح",
      "array_key_exists تحذف المفتاح"
    ],
    "question": "لماذا تختلف array_key_exists عن isset؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 3,
    "code": "foreach (['a' => 1] as $k => $v) { echo \"$k$v\"; }",
    "difficulty": "easy",
    "explanation": "الصيغة $key => $value تعطي المفتاح ثم القيمة.",
    "id": "php-07-011",
    "options": [
      "as $v => $k",
      "as ($k, $v)",
      "as $k : $v",
      "as $k => $v وتطبع a1"
    ],
    "question": "كيف تقرأ المفتاح والقيمة في foreach؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "array_pop تأخذ آخر عنصر، وarray_shift تأخذ أول عنصر وتعيد فهرسة الباقي.",
    "id": "php-07-012",
    "options": [
      "pop تزيل من النهاية وshift من البداية مع إعادة الفهرسة الرقمية",
      "العكس",
      "كلتاهما من النهاية",
      "shift تضيف عنصراً"
    ],
    "question": "ما الفرق بين array_pop وarray_shift؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 1,
    "code": "$m = [[1, 2], [3, 4]]; echo $m[1][0];",
    "difficulty": "easy",
    "explanation": "المؤشر الأول يختار الصف الثاني والثاني يختار أول عنصر فيه.",
    "id": "php-07-013",
    "options": [
      "يطبع 2",
      "يطبع 3",
      "يطبع 4",
      "خطأ"
    ],
    "question": "كيف تصل إلى عنصر في مصفوفة متعددة الأبعاد؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 2,
    "code": "print_r(array_map(fn($n) => $n * 2, [1, 2, 3]));",
    "difficulty": "medium",
    "explanation": "array_map تحوّل كل عنصر عبر callback وتعيد مصفوفة جديدة.",
    "id": "php-07-014",
    "options": [
      "تعدّل المصفوفة الأصلية حتماً",
      "تفلتر العناصر",
      "تطبّق callback على كل عنصر وتعيد مصفوفة جديدة [2,4,6]",
      "تجمع العناصر في قيمة واحدة"
    ],
    "question": "ماذا تفعل array_map؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 3,
    "code": "print_r(array_filter([10, 0, 30]));",
    "difficulty": "medium",
    "explanation": "array_filter تحافظ على المفاتيح، ويمكن تمرير الناتج إلى array_values لإعادة الفهرسة.",
    "id": "php-07-015",
    "options": [
      "لأنها تفرز المصفوفة",
      "لأنها تضيف عناصر",
      "خطأ في PHP",
      "لأنها تحافظ على المفاتيح الأصلية فتحذف 0 وتبقي 0 و2 كمفتاحين"
    ],
    "question": "لماذا قد تبقى مفاتيح غير متسلسلة بعد array_filter؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 0,
    "code": "echo array_reduce([1, 2, 3], fn($c, $n) => $c + $n, 10);",
    "difficulty": "medium",
    "explanation": "carry يبدأ من 10 ثم تُضاف العناصر تباعاً.",
    "id": "php-07-016",
    "options": [
      "تبدأ قيمة carry منها فيكون الناتج 16",
      "هي آخر عنصر",
      "تُهمل دائماً",
      "تحدد عدد التكرارات"
    ],
    "question": "ما دور القيمة الابتدائية في array_reduce؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "usort تعتمد على إشارة القيمة المعادة، وعامل <=> مناسب لذلك.",
    "id": "php-07-017",
    "options": [
      "true أو false فقط",
      "عدداً سالباً أو صفراً أو موجباً يحدد ترتيب العنصرين",
      "المصفوفة مرتبة",
      "string"
    ],
    "question": "ماذا يجب أن تعيد callback الخاصة بـ usort؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "uasort مثل usort لكنها تحافظ على ارتباط المفاتيح بالقيم.",
    "id": "php-07-018",
    "options": [
      "للفرز التنازلي فقط",
      "للمصفوفات الرقمية فقط",
      "عند الحفاظ على المفاتيح أثناء الفرز بـ callback مخصصة",
      "لحذف التكرار"
    ],
    "question": "متى تستخدم uasort بدل usort؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 3,
    "code": "$rows = [['id' => 1], ['id' => 2]];\nprint_r(array_column($rows, 'id'));",
    "difficulty": "medium",
    "explanation": "array_column تستخرج عموداً واحداً من مصفوفة صفوف.",
    "id": "php-07-019",
    "options": [
      "أسماء الأعمدة",
      "أول صف",
      "عدد الصفوف",
      "قيم عمود id من كل صف: [1,2]"
    ],
    "question": "ماذا تستخرج array_column؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 0,
    "code": "print_r(array_combine(['a', 'b'], [1, 2]));",
    "difficulty": "medium",
    "explanation": "الناتج ['a'=>1,'b'=>2] بشرط تساوي عدد العناصر.",
    "id": "php-07-020",
    "options": [
      "تنشئ مصفوفة مفاتيحها من الأولى وقيمها من الثانية",
      "تدمج رقمياً",
      "تقارن المصفوفتين",
      "تعكس المفاتيح والقيم في مصفوفة واحدة"
    ],
    "question": "ماذا تفعل array_combine؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 1,
    "code": "print_r(array_slice([10, 20, 30], 1, 2, true));",
    "difficulty": "medium",
    "explanation": "preserve_keys=true يبقي المفاتيح كما هي بدل إعادة الفهرسة.",
    "id": "php-07-021",
    "options": [
      "فرز الناتج",
      "الحفاظ على المفاتيح الأصلية 1 و2",
      "حذف العناصر من الأصل",
      "عكس الناتج"
    ],
    "question": "ما أثر الوسيط الرابع true في array_slice؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "array_slice تقرأ جزءاً دون تعديل، وarray_splice تغيّر المصفوفة نفسها.",
    "id": "php-07-022",
    "options": [
      "لا فرق",
      "splice للقراءة فقط",
      "splice تعدّل المصفوفة الأصلية بإزالة/استبدال جزء وتعيد الجزء المزال",
      "slice تعدّل الأصل"
    ],
    "question": "كيف تختلف array_splice عن array_slice؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 3,
    "code": "print_r(array_diff([1, 2, 3], [2]));",
    "difficulty": "medium",
    "explanation": "array_diff تبقي قيم الأولى غير الموجودة في الثانية بمفاتيحها الأصلية.",
    "id": "php-07-023",
    "options": [
      "[2]",
      "عدد الفروق",
      "مصفوفة فارغة",
      "[1,3] مع الحفاظ على المفاتيح 0 و2"
    ],
    "question": "ماذا تعيد array_diff؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 0,
    "code": "print_r(array_intersect([1, 2, 3], [2, 3, 4]));",
    "difficulty": "medium",
    "explanation": "array_intersect تقارن القيم وتبقي المشترك منها.",
    "id": "php-07-024",
    "options": [
      "القيم المشتركة [2,3] بمفاتيح الأولى",
      "كل القيم",
      "القيم المختلفة",
      "المفاتيح المشتركة فقط"
    ],
    "question": "ماذا تعيد array_intersect؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 1,
    "code": "print_r(array_unique([1, '1', 2]));",
    "difficulty": "medium",
    "explanation": "العلم الافتراضي SORT_STRING يحوّل القيم لسلاسل عند المقارنة.",
    "id": "php-07-025",
    "options": [
      "تقارن بصرامة النوع فتبقي الثلاثة",
      "تقارن كسلاسل SORT_STRING فتعتبر 1 و'1' مكررين",
      "تحذف الأرقام",
      "تفرز تنازلياً"
    ],
    "question": "ماذا تفعل array_unique افتراضياً؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 2,
    "code": "[$first, , $third] = [10, 20, 30];\necho \"$first-$third\";",
    "difficulty": "medium",
    "explanation": "الصيغة القصيرة تفكك المصفوفة إلى متغيرات ويمكن تخطي عناصر.",
    "id": "php-07-026",
    "options": [
      "يطبع 10-20",
      "خطأ",
      "يطبع 10-30 متخطياً العنصر الثاني",
      "ينشئ مصفوفة جديدة فقط"
    ],
    "question": "ماذا يفعل destructuring التالي؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 3,
    "code": "$a = ['x' => 1]; $b = [...$a, 'y' => 2];",
    "difficulty": "medium",
    "explanation": "منذ PHP 8.1 يدعم array unpacking المفاتيح النصية إضافة إلى الرقمية.",
    "id": "php-07-027",
    "options": [
      "يعمل مع الأرقام فقط",
      "يحذف المفاتيح النصية",
      "يحوّلها إلى object",
      "يدعم فكّ المصفوفات ذات المفاتيح النصية أيضاً"
    ],
    "question": "ما الجديد في spread داخل array منذ PHP 8.1؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 0,
    "code": "echo array_sum([1, 2, 3]) . '-' . array_product([2, 3, 4]);",
    "difficulty": "medium",
    "explanation": "array_sum تجمع وarray_product تضرب كل العناصر.",
    "id": "php-07-028",
    "options": [
      "6-24",
      "6-9",
      "9-24",
      "خطأ"
    ],
    "question": "ما ناتج array_sum وarray_product؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "بهذا العلم تستقبل callback القيمة أولاً ثم المفتاح، فيمكن الفلترة بكليهما.",
    "id": "php-07-029",
    "options": [
      "المفتاح فقط",
      "القيمة والمفتاح معاً",
      "المصفوفة كاملة",
      "لا شيء"
    ],
    "question": "ماذا يمرر العلم ARRAY_FILTER_USE_BOTH إلى callback؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 2,
    "code": "print_r(array_map(null, [1, 2], ['a', 'b']));",
    "difficulty": "hard",
    "explanation": "array_map(null, ...) تعمل كـ zip للمصفوفات المتعددة.",
    "id": "php-07-030",
    "options": [
      "خطأ",
      "مصفوفة فارغة",
      "تُدمج العناصر المتقابلة في مصفوفات فرعية [[1,'a'],[2,'b']]",
      "تُجمع القيم"
    ],
    "question": "ماذا يحدث عند تمرير null كـ callback إلى array_map مع مصفوفتين؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 3,
    "difficulty": "hard",
    "explanation": "منذ PHP 8 أصبحت دوال الفرز مستقرة، فلا يتبدل ترتيب العناصر المتكافئة.",
    "id": "php-07-031",
    "options": [
      "لا يوجد أي ضمان",
      "يفرز أسرع دائماً",
      "يحذف المتساويات",
      "العناصر المتساوية في المقارنة تحتفظ بترتيبها الأصلي"
    ],
    "question": "ما ضمان استقرار الفرز stable sort في PHP 8؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 0,
    "code": "$a = ['x' => 1]; $b = ['x' => 2];",
    "difficulty": "hard",
    "explanation": "في array_merge تُستبدل القيم النصية المتكررة، وفي الاتحاد + تفوز المصفوفة اليسرى.",
    "id": "php-07-032",
    "options": [
      "array_merge تأخذ قيمة اللاحقة 2 بينما + يبقي قيمة الأولى 1",
      "العكس",
      "كلاهما يبقي 1",
      "كلاهما يخطئ"
    ],
    "question": "ما الفرق بين array_merge وعامل الاتحاد + للمفاتيح النصية المتكررة؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "array_replace_recursive تنزل إلى المصفوفات المتداخلة وتستبدل مفاتيحها فرعياً.",
    "id": "php-07-033",
    "options": [
      "تفرز النتائج",
      "تستبدل القيم داخل المصفوفات الفرعية بعمق بدل استبدال المصفوفة الفرعية كاملة",
      "تعمل على الأرقام فقط",
      "تحذف المفاتيح"
    ],
    "question": "كيف تختلف array_replace_recursive عن array_merge؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "SORT_NATURAL يرتّب img2 قبل img10، وSORT_FLAG_CASE يجعله غير حساس لحالة الأحرف.",
    "id": "php-07-034",
    "options": [
      "فرز رقمي فقط",
      "فرز عشوائي",
      "ترتيب طبيعي يراعي الأرقام داخل النصوص مع تجاهل حالة الأحرف",
      "فرز حسب الطول"
    ],
    "question": "ماذا يعني SORT_NATURAL | SORT_FLAG_CASE عند الفرز؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 3,
    "code": "var_dump(array_search('1', [1, 2], true));",
    "difficulty": "hard",
    "explanation": "المقارنة الصارمة تتحقق من القيمة والنوع معاً كما في ===.",
    "id": "php-07-035",
    "options": [
      "يعيد كل المفاتيح",
      "يفرز المصفوفة",
      "يتجاهل النوع",
      "يفرض مقارنة صارمة بالنوع فلا يطابق '1' مع 1 ويعيد false"
    ],
    "question": "لماذا يهم الوسيط الثالث true في array_search؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 0,
    "code": "foreach ($a as &$item) { $item *= 2; }\nunset($item);",
    "difficulty": "hard",
    "explanation": "يبقى $item مرجعاً لآخر عنصر بعد الحلقة، فأي إسناد لاحق يعدّله دون قصد.",
    "id": "php-07-036",
    "options": [
      "لقطع المرجع المتبقي حتى لا يفسد إسناد لاحق آخر عنصر",
      "لحذف المصفوفة",
      "لإعادة الفهرسة",
      "لإيقاف الحلقة"
    ],
    "question": "لماذا يُنصح بـ unset($item) بعد foreach بالمرجع؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 1,
    "code": "$a = [1, 2];\narray_walk($a, function(&$v) { $v *= 10; });",
    "difficulty": "hard",
    "explanation": "array_walk تمرر القيمة ويمكن استقبالها بالمرجع للتعديل المباشر.",
    "id": "php-07-037",
    "options": [
      "تعيد مصفوفة جديدة",
      "تستقبل callback القيمة بالمرجع فتعدّل الأصل في مكانه",
      "تفرز المصفوفة",
      "تحذف العناصر"
    ],
    "question": "كيف تعدّل array_walk عناصر المصفوفة الأصلية؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "ksort ترتّب تصاعدياً بالمفتاح، وkrsort تنازلياً.",
    "id": "php-07-038",
    "options": [
      "تفرز القيم مع إعادة الفهرسة",
      "تعكس المفاتيح والقيم",
      "تفرز المصفوفة حسب مفاتيحها مع الحفاظ على القيم المرتبطة",
      "تحذف المفاتيح النصية"
    ],
    "question": "ماذا تفعل ksort؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 3,
    "code": "var_dump(array_reduce([], fn($c, $n) => $c + $n));",
    "difficulty": "hard",
    "explanation": "دون initial ودون عناصر لا توجد قيمة بدء، فتُعاد null.",
    "id": "php-07-039",
    "options": [
      "0",
      "مصفوفة فارغة",
      "خطأ قاتل",
      "null"
    ],
    "question": "ماذا تعيد array_reduce على مصفوفة فارغة دون قيمة ابتدائية؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "extract تنشئ متغيرات من مفاتيح المصفوفة، فقد تطغى على متغيرات حساسة إن جاءت من مدخلات غير موثوقة.",
    "id": "php-07-040",
    "options": [
      "لأنها قد تستبدل متغيرات موجودة في النطاق الحالي بمفاتيح قادمة من المدخلات",
      "لأنها بطيئة فقط",
      "لأنها تحذف المصفوفة",
      "لأنها تعمل مع JSON فقط"
    ],
    "question": "لماذا تُعد extract على بيانات المستخدم خطرة؟",
    "topic": "Arrays and array functions"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "$_GET تُملأ من معاملات query string بعد علامة ? في الرابط.",
    "id": "php-08-001",
    "options": [
      "من جسم الطلب",
      "من query string في URL",
      "من cookies",
      "من قاعدة البيانات"
    ],
    "question": "من أين تأتي قيم $_GET؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "$_POST تُملأ من جسم الطلب عند إرسال نموذج بطريقة POST.",
    "id": "php-08-002",
    "options": [
      "من URL",
      "من headers فقط",
      "من جسم طلب POST لنموذج مرسل",
      "من session"
    ],
    "question": "من أين تأتي قيم $_POST عادة؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 3,
    "code": "echo $_SERVER['REQUEST_METHOD'];",
    "difficulty": "easy",
    "explanation": "$_SERVER تحتوي معلومات الخادم والطلب ومنها REQUEST_METHOD.",
    "id": "php-08-003",
    "options": [
      "$_GET['method']",
      "$_POST['method']",
      "$_COOKIE['method']",
      "$_SERVER['REQUEST_METHOD'] مثل GET أو POST"
    ],
    "question": "كيف تعرف طريقة الطلب الحالية؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "$_COOKIE تقرأ ما أرسله العميل، بينما setcookie تطلب من المتصفح حفظ cookie جديدة.",
    "id": "php-08-004",
    "options": [
      "cookies أرسلها المتصفح مع الطلب",
      "cookies سيضعها الخادم حتماً",
      "بيانات session",
      "كلمات المرور"
    ],
    "question": "ماذا تحتوي $_COOKIE؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "session_start تبدأ الجلسة أو تستأنفها وتتيح قراءة $_SESSION وكتابتها.",
    "id": "php-08-005",
    "options": [
      "فتح اتصال قاعدة بيانات",
      "استدعاء session_start() قبل أي مخرجات",
      "تعريف ثابت",
      "إرسال نموذج POST"
    ],
    "question": "ما الخطوة اللازمة قبل استخدام $_SESSION؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 2,
    "code": "$_FILES['avatar']['tmp_name']",
    "difficulty": "easy",
    "explanation": "$_FILES تحتوي بيانات الرفع ومنها tmp_name للملف المؤقت على الخادم.",
    "id": "php-08-006",
    "options": [
      "$_POST['avatar']",
      "$_SERVER['tmp_name']",
      "$_FILES['avatar']['tmp_name']",
      "$_COOKIE['avatar']"
    ],
    "question": "أين تجد المسار المؤقت لملف مرفوع؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "$_REQUEST مزيج يعتمد على إعدادات PHP، لذلك يُفضَّل استخدام المصدر المحدد مباشرة.",
    "id": "php-08-007",
    "options": [
      "بيانات session فقط",
      "headers فقط",
      "ملفات مرفوعة",
      "مزيجاً من GET وPOST وربما COOKIE حسب الإعدادات"
    ],
    "question": "ماذا تجمع $_REQUEST؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "$_ENV تعرض متغيرات بيئة التشغيل بحسب إعدادات الخادم.",
    "id": "php-08-008",
    "options": [
      "متغيرات البيئة environment variables المتاحة للعملية",
      "بيانات النموذج",
      "cookies",
      "أخطاء PHP"
    ],
    "question": "ماذا تمثل $_ENV؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "$GLOBALS مصفوفة تشير إلى متغيرات النطاق العام ويمكن الوصول إليها داخل الدوال.",
    "id": "php-08-009",
    "options": [
      "تعريف ثوابت",
      "الوصول إلى المتغيرات العامة من أي نطاق عبر مصفوفة",
      "إرسال headers",
      "قراءة الملفات"
    ],
    "question": "ما فائدة $GLOBALS؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "يضع الخادم طريقة الطلب في $_SERVER['REQUEST_METHOD']، بينما تحمل $_GET و$_POST بيانات مرسلة من العميل.",
    "id": "php-08-010",
    "options": [
      "$_SERVER['REQUEST_METHOD']",
      "$_GET['method']",
      "$_POST['method']",
      "$_COOKIE['method']"
    ],
    "question": "من أين يقرأ كود PHP طريقة الطلب الحالية مثل GET أو POST؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "REQUEST_URI هو URI كما طلبه العميل شاملاً Query String، أما SCRIPT_NAME فهو مسار السكربت الحالي نسبة إلى جذر المستندات.",
    "id": "php-08-011",
    "options": [
      "الأول يحمل المسار المطلوب مع Query String، والثاني مسار السكربت المنفَّذ",
      "الأول يحمل اسم الخادم، والثاني عنوان IP العميل",
      "لا فرق بينهما إطلاقاً",
      "الأول للطلبات POST فقط والثاني لـGET فقط"
    ],
    "question": "ما الفرق الدقيق بين $_SERVER['REQUEST_URI'] و$_SERVER['SCRIPT_NAME']؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "REQUEST_URI يعكس طلب العميل كما هو، بينما SCRIPT_NAME يشير إلى السكربت الحالي.",
    "id": "php-08-012",
    "options": [
      "REQUEST_URI هو المسار المطلوب مع query string، وSCRIPT_NAME هو مسار السكربت المنفَّذ",
      "العكس تماماً",
      "كلاهما اسم الخادم",
      "SCRIPT_NAME يحتوي cookies"
    ],
    "question": "ما الفرق بين REQUEST_URI وSCRIPT_NAME في $_SERVER؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 1,
    "code": "<input name=\"tags[]\">",
    "difficulty": "medium",
    "explanation": "الأقواس [] في اسم الحقل تجعل PHP تجمع القيم في مصفوفة.",
    "id": "php-08-013",
    "options": [
      "باسم tags فقط دائماً",
      "بإضافة [] لاسم الحقل فتصل $_GET['tags'] أو $_POST['tags'] كمصفوفة",
      "باستخدام $_FILES",
      "بتكرار session_start"
    ],
    "question": "كيف تستقبل PHP حقولاً متعددة بالاسم نفسه كمصفوفة؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "يجب التحقق من نجاح الرفع أولاً ثم نقل الملف المؤقت بـ move_uploaded_file.",
    "id": "php-08-014",
    "options": [
      "نقله فوراً دون فحص",
      "قراءة اسمه الأصلي فقط",
      "فحص $_FILES['f']['error'] === UPLOAD_ERR_OK ثم move_uploaded_file من tmp_name",
      "حفظه في cookie"
    ],
    "question": "ما التسلسل الصحيح لمعالجة ملف مرفوع؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "HTTP_HOST مصدره طلب العميل، فاستخدامه في روابط أو إعادة توجيه دون allowlist خطر.",
    "id": "php-08-015",
    "options": [
      "لأنه فارغ دائماً",
      "لأنه من قاعدة البيانات",
      "لأنه مشفر",
      "لأنه يأتي من header يرسله العميل ويمكن تزويره فيؤثر في الروابط المطلقة"
    ],
    "question": "لماذا لا يُوثق بـ $_SERVER['HTTP_HOST'] دون تحقق؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "لطلبات JSON يُقرأ الجسم الخام عبر file_get_contents('php://input') ثم json_decode.",
    "id": "php-08-016",
    "options": [
      "لأن $_POST تُملأ فقط من application/x-www-form-urlencoded وmultipart/form-data، وجسم JSON يُقرأ من php://input",
      "لأن JSON ممنوع في PHP",
      "لأن POST لا تحمل جسماً",
      "لأن session مغلقة"
    ],
    "question": "لماذا لا تصل بيانات JSON المرسلة بـ POST إلى $_POST؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "header لا توقف السكربت، لذا يلزم exit بعد إعادة التوجيه.",
    "id": "php-08-017",
    "options": [
      "متابعة تنفيذ بقية الصفحة",
      "إنهاء التنفيذ بـ exit حتى لا يُنفَّذ كود لاحق أو تُرسل مخرجات",
      "طباعة رسالة طويلة",
      "بدء session جديدة"
    ],
    "question": "ما الممارسة الصحيحة بعد header('Location: ...')؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "expires وقت انتهاء الصلاحية، وصفر يعني cookie جلسة تنتهي بإغلاق المتصفح.",
    "id": "php-08-018",
    "options": [
      "حجم cookie",
      "مسار الخادم",
      "وقت انتهاء صلاحية cookie كـ Unix timestamp",
      "تشفير القيمة"
    ],
    "question": "ماذا يحدد وسيط expires في setcookie؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "نوع الملف المعلن من المتصفح غير موثوق، والتحقق يكون من محتوى الملف نفسه.",
    "id": "php-08-019",
    "options": [
      "لأنه فارغ دائماً",
      "لأنه حجم الملف",
      "لأنه مسار مؤقت",
      "لأنه MIME type يرسله العميل ويمكن تزويره، فيُفحص المحتوى فعلياً"
    ],
    "question": "لماذا لا يُعتمد على $_FILES['f']['type'] للتحقق من نوع الملف؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "filter_input يقرأ من المصدر الأصلي ويطبق مرشح تحقق مثل FILTER_VALIDATE_EMAIL.",
    "id": "php-08-020",
    "options": [
      "قراءة قيمة من مصدر محدد كـ INPUT_GET مع تطبيق filter للتحقق أو التنقية",
      "تشفير كلمات المرور",
      "إرسال headers",
      "حذف cookies"
    ],
    "question": "ما فائدة filter_input عند قراءة مدخلات الطلب؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "$_REQUEST يدمج GET وPOST وربما cookies بحسب الإعدادات، فيصبح مصدر القيمة غامضاً؛ القراءة الصريحة من المصدر المقصود أوضح وأأمن.",
    "id": "php-08-021",
    "options": [
      "لأنه يدمج مصادر متعددة وقد يخفي مصدر القيمة وترتيب أولويتها",
      "لأنه لا يعمل إلا مع HTTPS",
      "لأنه يحذف الجلسة تلقائياً",
      "لأنه يحوّل كل القيم إلى أعداد صحيحة"
    ],
    "question": "لماذا يُفضَّل تجنّب $_REQUEST في كود حساس بدل قراءة $_GET أو $_POST صراحة؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "الموقع المهاجم لا يعرف token الجلسة، فيفشل طلبه المزور عند التحقق.",
    "id": "php-08-022",
    "options": [
      "بتشفير النموذج كاملاً",
      "بإخفاء زر الإرسال",
      "بتضمين قيمة سرية مرتبطة بالجلسة يتحقق منها الخادم فلا يستطيع موقع آخر تزوير الطلب",
      "باستخدام GET بدل POST"
    ],
    "question": "كيف يحمي CSRF token النماذج؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 3,
    "difficulty": "hard",
    "explanation": "يجب التحقق من وجهة إعادة التوجيه بقائمة مسموحة ورفض أحرف التحكم.",
    "id": "php-08-023",
    "options": [
      "بطء الاستجابة فقط",
      "حذف session",
      "تكبير حجم الصفحة",
      "حقن headers عبر CRLF أو إعادة توجيه مفتوحة open redirect لمواقع خبيثة"
    ],
    "question": "ما خطر وضع مدخلات المستخدم مباشرة في header Location؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "لا يُعتمد على هذا header إلا خلف proxies موثوقة تضبطه أو تنظفه.",
    "id": "php-08-024",
    "options": [
      "لأنه header يمكن للعميل تزويره ما لم يضعه proxy موثوق معروف",
      "لأنه غير موجود في PHP",
      "لأنه مشفر دائماً",
      "لأنه يحتوي cookie"
    ],
    "question": "لماذا لا يُوثق بـ X-Forwarded-For مباشرة لمعرفة IP العميل؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "Secure يقصرها على HTTPS وHttpOnly يمنع JavaScript من قراءتها وSameSite يحد من الإرسال عبر المواقع.",
    "id": "php-08-025",
    "options": [
      "دون أي أعلام",
      "Secure مع HttpOnly مع SameSite مناسبة",
      "HttpOnly فقط مع إرسالها عبر HTTP دائماً",
      "SameSite=None دون Secure"
    ],
    "question": "ما مجموعة أعلام cookie الجلسة الأكثر أماناً عادة؟",
    "topic": "Superglobals and request lifecycle"
  },
  {
    "id": "php-09-001",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "أين تُرسَل بيانات نموذج يستخدم method=\"GET\"؟",
    "options": [
      "في جسم الطلب فقط",
      "في Query String ضمن URL",
      "في Cookie تلقائياً",
      "في ترويسة Authorization"
    ],
    "answer": 1,
    "explanation": "تُلحق بيانات GET بالرابط بعد علامة الاستفهام على شكل أزواج مفتاح وقيمة."
  },
  {
    "id": "php-09-002",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين POST وGET من جهة مكان البيانات؟",
    "options": [
      "POST يشفّر البيانات تلقائياً، وGET لا يشفّرها",
      "GET يضع البيانات في جسم الطلب، وPOST في URL",
      "لا فرق بينهما إطلاقاً",
      "POST يضع البيانات في جسم الطلب، وGET يضعها في URL"
    ],
    "answer": 3,
    "explanation": "POST لا يوفّر تشفيراً بذاته؛ التشفير يأتي من HTTPS، لكن البيانات لا تظهر في الرابط."
  },
  {
    "id": "php-09-003",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "كيف نقرأ قيمة name من الرابط ?name=Sara في PHP؟",
    "code": "$name = $_GET['name'] ?? '';",
    "options": [
      "باستخدام المصفوفة الفائقة $_GET مع مفتاح name",
      "باستخدام $_POST دائماً",
      "باستخدام $_COOKIE فقط",
      "باستخدام $GLOBALS['name'] حصراً"
    ],
    "answer": 0,
    "explanation": "يضع PHP معاملات Query String في $_GET، واستخدام ?? يحمي من غياب المفتاح."
  },
  {
    "id": "php-09-004",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "ما الذي يحدّد مفتاح الحقل داخل $_POST؟",
    "code": "<input type=\"text\" name=\"email\" id=\"mail\">",
    "options": [
      "قيمة الخاصية id وهي mail",
      "قيمة الخاصية type",
      "قيمة الخاصية name وهي email",
      "نص التسمية label المرتبطة بالحقل"
    ],
    "answer": 2,
    "explanation": "يُرسَل الحقل باسمه name، أما id فيُستخدم داخل الصفحة وJavaScript وCSS."
  },
  {
    "id": "php-09-005",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "ما وظيفة الخاصية action في وسم form؟",
    "options": [
      "تحديد طريقة الإرسال GET أو POST",
      "تحديد عنوان URL الذي تُرسَل إليه بيانات النموذج",
      "تشفير بيانات النموذج",
      "التحقق من صحة الحقول في الخادم"
    ],
    "answer": 1,
    "explanation": "يحدّد action وجهة الإرسال، بينما تحدّد method طريقة الإرسال."
  },
  {
    "id": "php-09-006",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "حقل فيه id فقط دون name، ماذا يحدث عند إرسال النموذج؟",
    "options": [
      "تُرسَل قيمته بمفتاح id",
      "تُرسَل قيمته بمفتاح فارغ",
      "يمنع المتصفح إرسال النموذج كله",
      "لا تُرسَل قيمته إلى الخادم"
    ],
    "answer": 3,
    "explanation": "المتصفح يرسل عناصر التحكم الناجحة التي تحمل name؛ وجود id وحده لا يكفي."
  },
  {
    "id": "php-09-007",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "ما الطريقة الآمنة للتحقق من وصول حقل اختياري قبل قراءته؟",
    "code": "$city = $_POST['city'] ?? '';",
    "options": [
      "استخدام عامل ?? مع قيمة افتراضية",
      "قراءة $_POST['city'] مباشرة دائماً",
      "استخدام @ لإخفاء كل الأخطاء",
      "تحويل $_POST إلى نص ثم البحث فيه"
    ],
    "answer": 0,
    "explanation": "عامل ?? يعيد القيمة الافتراضية عند غياب المفتاح دون إطلاق تحذير."
  },
  {
    "id": "php-09-008",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "لماذا قد تكون empty() خادعة عند التحقق من حقل رقمي؟",
    "code": "var_dump(empty('0'));",
    "options": [
      "لأن empty() لا تعمل مع النصوص",
      "لأن empty('0') تطلق استثناءً",
      "لأن empty('0') تساوي true رغم أن الصفر قيمة مشروعة",
      "لأن الصفر يُحذف من $_POST دائماً"
    ],
    "answer": 2,
    "explanation": "تعتبر empty القيمة '0' فارغة، لذا يلزم فحص أدق مثل المقارنة مع نص فارغ بعد trim."
  },
  {
    "id": "php-09-009",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "أي دالة مناسبة للتحقق من صيغة بريد إلكتروني في PHP؟",
    "options": [
      "htmlspecialchars مع ENT_QUOTES",
      "filter_var مع FILTER_VALIDATE_EMAIL",
      "strip_tags وحدها",
      "md5 للبريد قبل التحقق"
    ],
    "answer": 1,
    "explanation": "يتحقق FILTER_VALIDATE_EMAIL من صيغة البريد ويعيد false عند عدم صحتها."
  },
  {
    "id": "php-09-010",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "ما وظيفة htmlspecialchars عند طباعة مدخل مستخدم داخل HTML؟",
    "options": [
      "التحقق من صحة البريد الإلكتروني",
      "تشفير البيانات قبل حفظها في قاعدة البيانات",
      "حذف كل المسافات من النص",
      "ترميز الرموز الخاصة لمنع تفسيرها كوسوم HTML وحدّ XSS"
    ],
    "answer": 3,
    "explanation": "هي أداة Output Encoding لسياق HTML، وليست بديلاً عن Validation للبيانات."
  },
  {
    "id": "php-09-011",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "هل تكفي الخاصية required في HTML لحماية الخادم من بيانات ناقصة؟",
    "options": [
      "لا، يمكن تجاوزها وإرسال طلب مباشر، فيلزم تحقق خادمي",
      "نعم، لأن المتصفح يفرضها على كل الطلبات",
      "نعم إذا أضفنا JavaScript أيضاً",
      "نعم بشرط استخدام POST"
    ],
    "answer": 0,
    "explanation": "تحقق المتصفح لتحسين التجربة فقط؛ المهاجم يستطيع إرسال طلب HTTP دون النموذج."
  },
  {
    "id": "php-09-012",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "easy",
    "question": "ما قيمة enctype اللازمة لنموذج يرفع ملفاً؟",
    "options": [
      "application/x-www-form-urlencoded",
      "text/plain حصراً",
      "multipart/form-data",
      "application/json"
    ],
    "answer": 2,
    "explanation": "يُرسل multipart/form-data أجزاء النموذج والملف منفصلة مع حدود بينها."
  },
  {
    "id": "php-09-013",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "لماذا يُفضَّل GET لصفحة بحث قابلة للمشاركة والحفظ في المفضلة؟",
    "options": [
      "لأن GET يشفّر كلمات البحث",
      "لأن معايير البحث تظهر في URL فيمكن نسخها وإعادة فتحها",
      "لأن GET لا يصل إلى سجل المتصفح",
      "لأن GET يمنع التخزين المؤقت دائماً"
    ],
    "answer": 1,
    "explanation": "عمليات القراءة والبحث الآمنة تناسب GET، ورابطها قابل للمشاركة وإعادة التحميل."
  },
  {
    "id": "php-09-014",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "لماذا يُنصح بتجنّب $_REQUEST وقراءة $_GET أو $_POST صراحة؟",
    "options": [
      "لأنها أبطأ من $_GET دائماً بمقدار ثابت",
      "لأنها لا تعمل إلا مع JSON",
      "لأنها تحذف القيم الرقمية",
      "لأنها تدمج مصادر متعددة وقد تأتي القيمة من Cookie أو مصدر غير مقصود"
    ],
    "answer": 3,
    "explanation": "تحديد المصدر صراحة يجعل السلوك واضحاً ويمنع قبول قيمة من مصدر لم تتوقعه."
  },
  {
    "id": "php-09-015",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "مستخدم أدخل مسافات فقط في حقل الاسم، ما المعالجة الصحيحة قبل فحص الفراغ؟",
    "options": [
      "تطبيق trim ثم التحقق أن الناتج ليس نصاً فارغاً",
      "الاكتفاء بفحص isset للمفتاح",
      "تحويل النص إلى رقم ثم مقارنته بالصفر",
      "استخدام htmlspecialchars ثم الحفظ"
    ],
    "answer": 0,
    "explanation": "وجود المفتاح لا يعني وجود محتوى؛ trim يزيل المسافات الطرفية قبل الحكم."
  },
  {
    "id": "php-09-016",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "كيف نتحقق أن العمر عدد صحيح بين 18 و120؟",
    "code": "$age = filter_var($_POST['age'] ?? '', FILTER_VALIDATE_INT, ['options'=>['min_range'=>18,'max_range'=>120]]);",
    "options": [
      "باستخدام is_numeric فقط دون حدود",
      "بمقارنة النص مباشرة مع 18 باستخدام ==",
      "باستخدام FILTER_VALIDATE_INT مع خياري min_range وmax_range",
      "باستخدام strlen للتحقق من عدد الخانات"
    ],
    "answer": 2,
    "explanation": "يجمع FILTER_VALIDATE_INT بين فحص النوع والمدى ويعيد false عند الفشل."
  },
  {
    "id": "php-09-017",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "ما نوع قيمة حقل العمر القادمة من $_POST عادة، وما أثر ذلك؟",
    "options": [
      "عدد صحيح int دائماً",
      "نص String أو مصفوفة، لذا يلزم تحقق وتحويل قبل مقارنات صارمة",
      "عدد عشري float دائماً",
      "قيمة منطقية bool دائماً"
    ],
    "answer": 1,
    "explanation": "بيانات النماذج نصية؛ الاعتماد على Type Juggling بمقارنات رخوة قد يقبل قيماً غير مقصودة."
  },
  {
    "id": "php-09-018",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "خانة Checkbox غير مُعلَّمة في نموذج مُرسَل، ماذا يحدث لمفتاحها في $_POST؟",
    "options": [
      "يظهر بقيمة false",
      "يظهر بقيمة null",
      "يظهر بقيمة 0 دائماً",
      "لا يظهر المفتاح أصلاً في البيانات المرسلة"
    ],
    "answer": 3,
    "explanation": "المتصفح لا يرسل خانة الاختيار غير المُعلَّمة، فيلزم التعامل مع غياب المفتاح."
  },
  {
    "id": "php-09-019",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "كيف نستقبل قيم قائمة اختيار متعدد في مصفوفة PHP؟",
    "code": "<select name=\"tags[]\" multiple>...</select>",
    "options": [
      "بإضافة [] إلى اسم الحقل فيصبح tags[]",
      "بإضافة id مختلف لكل خيار",
      "باستخدام method=\"GET\" فقط",
      "بوضع القيم في حقل مخفي"
    ],
    "answer": 0,
    "explanation": "الأقواس [] تجعل PHP يجمع القيم المختارة في مصفوفة تحت مفتاح tags."
  },
  {
    "id": "php-09-020",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "كيف تُجمَّع أزرار Radio لاختيار قيمة واحدة من مجموعة؟",
    "options": [
      "بإعطائها id نفسه وقيم name مختلفة",
      "بوضع كل زر في form منفصل",
      "بإعطائها جميعاً قيمة name نفسها وقيم value مختلفة",
      "باستخدام الخاصية multiple عليها"
    ],
    "answer": 2,
    "explanation": "الاسم المشترك يجعل المتصفح يعاملها كمجموعة واحدة ويرسل قيمة الزر المختار فقط."
  },
  {
    "id": "php-09-021",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "ما الحماية الأساسية ضد CSRF في نموذج POST يغيّر حالة الحساب؟",
    "options": [
      "إخفاء زر الإرسال عن الزوار",
      "رمز CSRF Token عشوائي في النموذج يتحقق منه الخادم مع الجلسة",
      "استخدام حقل مخفي يحمل سعر المنتج",
      "التحقق من الحقول بـ JavaScript فقط"
    ],
    "answer": 1,
    "explanation": "الرمز السري المرتبط بالجلسة يثبت أن الطلب جاء من نموذج الموقع نفسه لا من موقع مهاجم."
  },
  {
    "id": "php-09-022",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "قائمة منسدلة فيها قيم مسموحة، هل يكفي أن القيمة جاءت منها ظاهرياً؟",
    "options": [
      "نعم، لأن المستخدم لا يستطيع تعديل الطلب",
      "نعم إذا كانت القائمة للقراءة فقط",
      "نعم بشرط أن تكون القيم رقمية",
      "لا، يلزم فحص القيمة خادمياً ضد Allowlist صريحة"
    ],
    "answer": 3,
    "explanation": "يمكن تعديل الطلب المرسل، لذا يقارن الخادم القيمة بقائمة قيم مسموحة باستخدام in_array الصارمة."
  },
  {
    "id": "php-09-023",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "لماذا نستخدم mb_strlen بدل strlen لحدّ طول اسم عربي؟",
    "options": [
      "لأن strlen يحسب البايتات، وmb_strlen يحسب الأحرف في ترميز مثل UTF-8",
      "لأن strlen لا تعمل مع النصوص العربية إطلاقاً",
      "لأن mb_strlen تشفّر النص تلقائياً",
      "لأن strlen تحذف الحروف العربية"
    ],
    "answer": 0,
    "explanation": "الحرف العربي في UTF-8 يشغل أكثر من بايت، فحدّ الأحرف يحتاج mb_strlen مع الترميز."
  },
  {
    "id": "php-09-024",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "ما الذي يفعله type=\"password\" فعلياً لحماية كلمة المرور أثناء الإرسال؟",
    "options": [
      "يشفّر كلمة المرور قبل إرسالها",
      "يجزّئ كلمة المرور بـ Hash آمن",
      "يخفي الأحرف على الشاشة فقط، والحماية أثناء النقل تأتي من HTTPS",
      "يمنع تسجيلها في سجلات الخادم"
    ],
    "answer": 2,
    "explanation": "إخفاء العرض لا يعني تشفيراً؛ دون HTTPS تُرسل القيمة مكشوفة على الشبكة."
  },
  {
    "id": "php-09-025",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "ما فائدة نمط Post/Redirect/Get بعد معالجة نموذج ناجحة؟",
    "options": [
      "تسريع تشفير البيانات المرسلة",
      "منع إعادة إرسال النموذج عند تحديث الصفحة وتكرار العملية",
      "إخفاء أخطاء التحقق عن المستخدم",
      "تحويل POST إلى GET في قاعدة البيانات"
    ],
    "answer": 1,
    "explanation": "بعد POST نعيد التوجيه إلى صفحة GET، فيؤدي التحديث إلى إعادة القراءة لا إعادة الإرسال."
  },
  {
    "id": "php-09-026",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "medium",
    "question": "كيف نتحقق أن الطلب الحالي جاء بـ POST فعلاً؟",
    "code": "if ($_SERVER['REQUEST_METHOD'] === 'POST') { /* ... */ }",
    "options": [
      "بفحص وجود زر الإرسال فقط",
      "بفحص أن $_GET فارغة",
      "بفحص ترويسة Referer وحدها",
      "بفحص $_SERVER['REQUEST_METHOD'] ومقارنتها بـ POST"
    ],
    "answer": 3,
    "explanation": "فحص طريقة الطلب مباشر، بينما قد يغيب اسم الزر عند الإرسال بزر Enter أو يتغير."
  },
  {
    "id": "php-09-027",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "hard",
    "question": "مهاجم يرسل name[]=x بدل name=x، ما الخطر على كود يستدعي trim($_POST['name'])؟",
    "options": [
      "تصبح القيمة مصفوفة فيرمي trim خطأ TypeError في PHP 8",
      "تتحول القيمة تلقائياً إلى نص آمن",
      "يُحذف الحقل من $_POST تلقائياً",
      "يُشفَّر النص داخل المصفوفة"
    ],
    "answer": 0,
    "explanation": "يلزم التحقق بـ is_string قبل تمرير مدخل المستخدم إلى دوال تتوقع نصاً."
  },
  {
    "id": "php-09-028",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "hard",
    "question": "بريد اجتاز FILTER_VALIDATE_EMAIL، ما الذي لم يثبت بعد؟",
    "options": [
      "صحة صيغة البريد نحوياً",
      "أن البريد نص وليس مصفوفة",
      "وجود صندوق البريد فعلاً أو قدرته على استقبال الرسائل",
      "أن علامة @ موجودة في النص"
    ],
    "answer": 2,
    "explanation": "التحقق من الصيغة لا يثبت الوجود أو الملكية؛ إثبات الملكية يكون برسالة تأكيد."
  },
  {
    "id": "php-09-029",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "hard",
    "question": "لماذا يُفضَّل رفض سعر غير صالح على تنظيفه بحذف الرموز منه؟",
    "options": [
      "لأن حذف الرموز أبطأ دائماً من الرفض",
      "لأن الحذف قد يغيّر معنى القيمة ويحوّل مدخلاً فاسداً إلى رقم مختلف صامتاً",
      "لأن الأسعار لا تحتوي أرقاماً",
      "لأن PHP يمنع تعديل النصوص"
    ],
    "answer": 1,
    "explanation": "Validation يرفض ما لا يطابق القاعدة، أما Sanitization العشوائي فقد ينتج قيمة لم يقصدها المستخدم."
  },
  {
    "id": "php-09-030",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "hard",
    "question": "لماذا لا نرسل رمز إعادة تعيين كلمة المرور أو كلمة المرور نفسها عبر GET؟",
    "options": [
      "لأن GET لا يستطيع حمل أحرف إنجليزية",
      "لأن الخادم يرفض كل روابط GET الطويلة",
      "لأن GET يعمل فقط داخل الشبكة المحلية",
      "لأن URL قد يُحفظ في سجل المتصفح وسجلات الخوادم ويتسرب عبر Referer"
    ],
    "answer": 3,
    "explanation": "البيانات الحساسة في الرابط تتسرب عبر السجلات والتاريخ والترويسات، فتُرسل بـ POST عبر HTTPS."
  },
  {
    "id": "php-09-031",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "hard",
    "question": "نموذج فيه حقلان بالاسم نفسه email دون []، ما القيمة التي تصل PHP؟",
    "options": [
      "قيمة الحقل الأخير، إذ تحل محل القيمة السابقة تحت المفتاح نفسه",
      "مصفوفة فيها القيمتان تلقائياً",
      "قيمة الحقل الأول فقط",
      "لا تصل أي قيمة ويحدث خطأ قاتل"
    ],
    "answer": 0,
    "explanation": "تكرار المفتاح دون أقواس يجعل القيمة الأخيرة تطغى؛ لجمع القيم يلزم الاسم email[]."
  },
  {
    "id": "php-09-032",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "hard",
    "question": "لماذا لا نثق بسعر منتج قادم من حقل مخفي hidden في نموذج الشراء؟",
    "options": [
      "لأن الحقول المخفية لا تُرسل أبداً",
      "لأن PHP يحذف الحقول المخفية تلقائياً",
      "لأن المستخدم يستطيع تعديل قيمة الحقل قبل الإرسال، فيجب جلب السعر من الخادم",
      "لأن السعر يجب أن يكون في Cookie"
    ],
    "answer": 2,
    "explanation": "الحقل المخفي مخفي عن العرض فقط لا عن التعديل؛ المصدر الموثوق للسعر هو قاعدة بيانات الخادم."
  },
  {
    "id": "php-09-033",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "hard",
    "question": "تعبير نمطي لرمز بريدي يستخدم ^\\d{5}$، ما ثغرة محتملة مع مدخل ينتهي بسطر جديد؟",
    "options": [
      "التعبير يقبل حروفاً عربية تلقائياً",
      "علامة $ قد تطابق قبل سطر جديد أخير، والأدق استخدام \\A و\\z",
      "التعبير يحوّل الرمز إلى عدد صحيح",
      "لا يمكن استخدام \\d في PHP"
    ],
    "answer": 1,
    "explanation": "في PCRE تطابق $ قبل newline أخيرة ما لم يُستخدم المعدِّل D، لذا \\A و\\z أدق للتحقق الكامل."
  },
  {
    "id": "php-09-034",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "hard",
    "question": "حقل _method بقيمة DELETE في نموذج POST، هل يفهمه PHP أصلاً؟",
    "options": [
      "نعم، يحوّل PHP الطلب تلقائياً إلى DELETE",
      "نعم، لكن فقط مع GET",
      "نعم، ويملأ $_DELETE تلقائياً",
      "لا، هو اصطلاح في بعض الأطر Frameworks وليس سلوكاً أصلياً في PHP"
    ],
    "answer": 3,
    "explanation": "نماذج HTML تدعم GET وPOST، وMethod Spoofing منطق يضيفه الإطار لا لغة PHP."
  },
  {
    "id": "php-09-035",
    "topic": "Forms, GET/POST and validation",
    "difficulty": "hard",
    "question": "وصل طلب POST كبير لكن $_POST فارغة تماماً، ما سبب محتمل يجب فحصه؟",
    "options": [
      "تجاوز حجم الطلب حدّ post_max_size فأهمل PHP بيانات POST",
      "استخدام HTTPS بدل HTTP",
      "وجود حقل password في النموذج",
      "تسمية الحقول بأحرف صغيرة"
    ],
    "answer": 0,
    "explanation": "عند تجاوز الحد قد تفرغ $_POST و$_FILES، ويمكن كشف ذلك بمقارنة CONTENT_LENGTH مع الفراغ."
  },
  {
    "id": "php-10-001",
    "topic": "Sessions and cookies",
    "difficulty": "easy",
    "question": "ما الخطوة الأولى قبل قراءة أو كتابة $_SESSION في صفحة؟",
    "code": "session_start();\n$_SESSION['user_id'] = 42;",
    "options": [
      "استدعاء setcookie() لكل متغير جلسة",
      "حفظ الجلسة في حقل مخفي",
      "استدعاء session_start() قبل أي إخراج للمتصفح",
      "تشغيل ob_start() حصراً"
    ],
    "answer": 2,
    "explanation": "يبدأ session_start الجلسة أو يستأنفها ويملأ $_SESSION ببياناتها."
  },
  {
    "id": "php-10-002",
    "topic": "Sessions and cookies",
    "difficulty": "easy",
    "question": "أين تُحفظ بيانات $_SESSION فعلياً في النموذج المعتاد؟",
    "options": [
      "كاملة داخل Cookie في المتصفح",
      "في جهة الخادم، ويحمل المتصفح معرّف الجلسة فقط",
      "داخل URL كل صفحة",
      "في ذاكرة JavaScript فقط"
    ],
    "answer": 1,
    "explanation": "البيانات تبقى خادمياً، ويربطها بالمتصفح معرّف جلسة يُرسل عادة في Cookie."
  },
  {
    "id": "php-10-003",
    "topic": "Sessions and cookies",
    "difficulty": "easy",
    "question": "متى يجب استدعاء setcookie() بالنسبة لإخراج الصفحة؟",
    "code": "setcookie('theme', 'dark', time() + 86400, '/');",
    "options": [
      "بعد طباعة HTML كاملاً",
      "داخل وسم script في نهاية الصفحة",
      "بعد إغلاق وسم body",
      "قبل إرسال أي محتوى، لأنها تضيف ترويسة HTTP"
    ],
    "answer": 3,
    "explanation": "الترويسات تسبق الجسم، فأي إخراج مبكر يمنع إرسال Cookie جديدة."
  },
  {
    "id": "php-10-004",
    "topic": "Sessions and cookies",
    "difficulty": "easy",
    "question": "ماذا يفعل المتصفح بـ Cookie صالحة عند طلبات لاحقة للموقع نفسه؟",
    "options": [
      "يرسلها تلقائياً مع الطلبات المطابقة لنطاقها ومسارها",
      "يعرضها للمستخدم ليؤكدها كل مرة",
      "يحوّلها إلى متغيرات JavaScript دائماً",
      "يحفظها في قاعدة بيانات الخادم"
    ],
    "answer": 0,
    "explanation": "يرفق المتصفح ملفات Cookie المطابقة تلقائياً في ترويسة Cookie للطلب."
  },
  {
    "id": "php-10-005",
    "topic": "Sessions and cookies",
    "difficulty": "easy",
    "question": "ماذا يفعل session_destroy() وحده بمتغيرات $_SESSION في الطلب الحالي؟",
    "options": [
      "يفرّغ $_SESSION ويحذف Cookie المتصفح معاً",
      "يحذف حساب المستخدم من قاعدة البيانات",
      "يدمّر بيانات الجلسة المخزنة خادمياً لكنه لا يفرّغ $_SESSION تلقائياً في الذاكرة الحالية",
      "يغيّر كلمة مرور المستخدم"
    ],
    "answer": 2,
    "explanation": "لإنهاء كامل يلزم أيضاً تفريغ $_SESSION وإبطال Cookie الجلسة في المتصفح."
  },
  {
    "id": "php-10-006",
    "topic": "Sessions and cookies",
    "difficulty": "easy",
    "question": "ما معنى تمرير زمن انتهاء 0 عند إنشاء Cookie؟",
    "options": [
      "Cookie لا تنتهي أبداً",
      "Cookie جلسة تُحذف عادة عند إغلاق المتصفح",
      "Cookie تُحذف فوراً قبل الإرسال",
      "Cookie صالحة صفر ثانية على الخادم فقط"
    ],
    "answer": 1,
    "explanation": "القيمة 0 تعني عدم تعيين Expires، فيعاملها المتصفح كملف جلسة مؤقت."
  },
  {
    "id": "php-10-007",
    "topic": "Sessions and cookies",
    "difficulty": "easy",
    "question": "ما أثر الخاصية HttpOnly على Cookie؟",
    "code": "setcookie('sid', $id, ['httponly' => true, 'secure' => true, 'samesite' => 'Lax']);",
    "options": [
      "تمنع إرسالها عبر HTTPS",
      "تشفّر قيمتها تلقائياً",
      "تجعلها صالحة لكل المواقع",
      "تمنع JavaScript من قراءتها عبر document.cookie"
    ],
    "answer": 3,
    "explanation": "HttpOnly يقلل سرقة الجلسة عند XSS، لكن المتصفح يرسلها مع الطلبات كالمعتاد."
  },
  {
    "id": "php-10-008",
    "topic": "Sessions and cookies",
    "difficulty": "easy",
    "question": "ما أثر الخاصية Secure على Cookie؟",
    "options": [
      "لا يرسلها المتصفح إلا عبر اتصال HTTPS",
      "تجعل قيمتها غير قابلة للتعديل من المستخدم",
      "تمنع JavaScript من قراءتها",
      "تلغي حاجتها إلى زمن انتهاء"
    ],
    "answer": 0,
    "explanation": "Secure يحمي Cookie من الإرسال عبر HTTP المكشوف، وهو مختلف عن HttpOnly."
  },
  {
    "id": "php-10-009",
    "topic": "Sessions and cookies",
    "difficulty": "easy",
    "question": "ما هدف خاصية SameSite في Cookie الجلسة؟",
    "options": [
      "تشفير قيمة Cookie بمفتاح الخادم",
      "جعل Cookie مشتركة بين كل النطاقات",
      "الحد من إرسالها مع طلبات قادمة من مواقع أخرى وتقليل CSRF",
      "منع انتهاء صلاحية الجلسة"
    ],
    "answer": 2,
    "explanation": "تقيّد SameSite إرسال Cookie في سياقات Cross-Site بحسب قيمتها Lax أو Strict أو None."
  },
  {
    "id": "php-10-010",
    "topic": "Sessions and cookies",
    "difficulty": "easy",
    "question": "كيف نحذف Cookie من متصفح المستخدم؟",
    "options": [
      "استدعاء session_destroy() فقط",
      "إعادة إرسالها بالاسم والمسار والنطاق أنفسهم مع زمن انتهاء في الماضي",
      "حذفها من $_COOKIE في الطلب الحالي",
      "تعيين قيمتها نصاً فارغاً دون زمن انتهاء"
    ],
    "answer": 1,
    "explanation": "الحذف يتم بترويسة Set-Cookie منتهية الصلاحية تطابق خصائص Cookie الأصلية."
  },
  {
    "id": "php-10-011",
    "topic": "Sessions and cookies",
    "difficulty": "easy",
    "question": "ما الدالة التي تعيد معرّف الجلسة الحالية؟",
    "options": [
      "session_name() وحدها دون بدء جلسة",
      "getcookie()",
      "session_save_path()",
      "session_id()"
    ],
    "answer": 3,
    "explanation": "تعيد session_id معرّف الجلسة النشطة، ويمكن تمرير قيمة لتعيينه قبل البدء."
  },
  {
    "id": "php-10-012",
    "topic": "Sessions and cookies",
    "difficulty": "medium",
    "question": "لماذا نستدعي session_regenerate_id(true) بعد تسجيل الدخول؟",
    "code": "// بعد نجاح تسجيل الدخول\nsession_regenerate_id(true);",
    "options": [
      "لإصدار معرّف جديد وحذف القديم ومنع Session Fixation",
      "لتشفير كلمة المرور المحفوظة في الجلسة",
      "لتمديد Cookie إلى سنة كاملة",
      "لحذف كل بيانات الجلسة الحالية"
    ],
    "answer": 0,
    "explanation": "تغيير المعرّف عند رفع الامتياز يبطل أي معرّف ثبّته مهاجم قبل الدخول."
  },
  {
    "id": "php-10-013",
    "topic": "Sessions and cookies",
    "difficulty": "medium",
    "question": "ما هجوم Session Fixation؟",
    "options": [
      "يخمّن المهاجم كلمة المرور من Cookie",
      "يسرق المهاجم قاعدة البيانات عبر الجلسة",
      "يفرض المهاجم معرّف جلسة معروفاً على الضحية ثم يستخدمه بعد تسجيل دخولها",
      "يمنع المهاجم المتصفح من حفظ Cookies"
    ],
    "answer": 2,
    "explanation": "إذا لم يتغير المعرّف بعد المصادقة، يصبح المعرّف المثبّت جلسة موثقة بيد المهاجم."
  },
  {
    "id": "php-10-014",
    "topic": "Sessions and cookies",
    "difficulty": "medium",
    "question": "Cookie مضبوطة بمسار Path=/app، متى يرسلها المتصفح؟",
    "options": [
      "مع كل مسارات النطاق",
      "مع طلبات المسارات الواقعة تحت /app فقط",
      "مع الصفحة الرئيسية فقط",
      "مع طلبات النطاقات الفرعية كلها"
    ],
    "answer": 1,
    "explanation": "يقيّد Path نطاق إرسال Cookie بالمسارات المطابقة له أو المتفرعة عنه."
  },
  {
    "id": "php-10-015",
    "topic": "Sessions and cookies",
    "difficulty": "medium",
    "question": "ما مخاطرة ضبط Domain على النطاق الأب الواسع لCookie جلسة؟",
    "options": [
      "تتوقف Cookie عن العمل في المتصفح",
      "تتحول Cookie إلى HttpOnly تلقائياً",
      "يُحذف معرّف الجلسة من الخادم",
      "تصل Cookie إلى نطاقات فرعية أكثر، فيتسع سطح التعرض إن اختُرق أحدها"
    ],
    "answer": 3,
    "explanation": "تضييق النطاق يقلل من يستقبل Cookie؛ التوسيع يجب أن يكون مقصوداً ومبرراً."
  },
  {
    "id": "php-10-016",
    "topic": "Sessions and cookies",
    "difficulty": "medium",
    "question": "متى يجب ضبط خصائص Cookie الجلسة عبر session_set_cookie_params؟",
    "code": "session_set_cookie_params(['httponly' => true, 'secure' => true, 'samesite' => 'Lax']);\nsession_start();",
    "options": [
      "قبل استدعاء session_start() الذي يرسل Cookie",
      "بعد طباعة الصفحة كاملة",
      "بعد session_destroy() فقط",
      "داخل JavaScript بعد تحميل الصفحة"
    ],
    "answer": 0,
    "explanation": "الخصائص تُستخدم عند إصدار Cookie البدء، لذا تُضبط قبل بدء الجلسة."
  },
  {
    "id": "php-10-017",
    "topic": "Sessions and cookies",
    "difficulty": "medium",
    "question": "لماذا لا يكفي عمر Cookie وحده لفرض مهلة خمول الجلسة؟",
    "options": [
      "لأن Cookie لا تحمل زمن انتهاء أبداً",
      "لأن الخادم لا يستطيع قراءة الوقت",
      "لأن انتهاء Cookie قرار متصفح، ويلزم فحص زمن آخر نشاط خادمياً ورفض الجلسة القديمة",
      "لأن الجلسات لا تنتهي إلا بإغلاق المتصفح"
    ],
    "answer": 2,
    "explanation": "المهلة الأمنية تُفرض على الخادم بتخزين آخر نشاط ومقارنته بالوقت الحالي."
  },
  {
    "id": "php-10-018",
    "topic": "Sessions and cookies",
    "difficulty": "medium",
    "question": "ما الممارسة الأفضل لما يُحفظ في $_SESSION بعد تسجيل الدخول؟",
    "options": [
      "كلمة المرور الأصلية للتحقق السريع",
      "معرّف المستخدم وبيانات قليلة لازمة، لا كلمة المرور ولا كائنات ضخمة",
      "نسخة كاملة من قاعدة البيانات",
      "مفتاح تشفير الخادم الرئيسي"
    ],
    "answer": 1,
    "explanation": "تقليل بيانات الجلسة يقلل أثر التسرب وحجم التخزين ومشاكل التسلسل."
  },
  {
    "id": "php-10-019",
    "topic": "Sessions and cookies",
    "difficulty": "medium",
    "question": "ظهر تحذير headers already sent عند session_start، ما سبب شائع؟",
    "code": "echo 'مرحباً';\nsession_start();",
    "options": [
      "استخدام HTTPS في الموقع",
      "حفظ عدد صحيح في $_SESSION",
      "تسمية الجلسة بأحرف إنجليزية",
      "إخراج نص أو مسافة أو BOM قبل بدء الجلسة"
    ],
    "answer": 3,
    "explanation": "بدء الجلسة يرسل ترويسة Cookie، فأي إخراج سابق يمنع إرسال الترويسات."
  },
  {
    "id": "php-10-020",
    "topic": "Sessions and cookies",
    "difficulty": "medium",
    "question": "لماذا قد تتأخر طلبات AJAX المتزامنة التي تستخدم الجلسة نفسها مع معالج ملفات؟",
    "options": [
      "لأن PHP يقفل بيانات الجلسة أثناء الطلب فينتظر الطلب الآخر تحرير القفل",
      "لأن AJAX لا يرسل Cookies أبداً",
      "لأن الجلسة تعمل مع طلب واحد في اليوم",
      "لأن المتصفح يحذف الجلسة عند كل طلب"
    ],
    "answer": 0,
    "explanation": "قفل الجلسة يمنع تضارب الكتابة، ويمكن تحريره مبكراً بـ session_write_close عند عدم الحاجة للكتابة."
  },
  {
    "id": "php-10-021",
    "topic": "Sessions and cookies",
    "difficulty": "medium",
    "question": "ما التصميم السليم لخاصية Remember Me؟",
    "options": [
      "حفظ كلمة مرور المستخدم في Cookie",
      "تمديد معرّف الجلسة نفسه إلى سنة دون تدوير",
      "رمز عشوائي طويل يُحفظ في Cookie ويُحفظ تجزئته Hash خادمياً مع انتهاء وإلغاء",
      "حفظ اسم المستخدم فقط والثقة به"
    ],
    "answer": 2,
    "explanation": "الرمز القابل للإلغاء مع حفظ تجزئته يحدّ أثر سرقة قاعدة البيانات أو Cookie."
  },
  {
    "id": "php-10-022",
    "topic": "Sessions and cookies",
    "difficulty": "hard",
    "question": "ما فائدة session.use_strict_mode ضد تثبيت الجلسة؟",
    "options": [
      "يشفّر بيانات الجلسة تلقائياً",
      "يرفض معرّفات الجلسة غير المهيأة خادمياً بدل اعتماد معرّف يقترحه العميل",
      "يمنع استخدام Cookies نهائياً",
      "يحوّل الجلسة إلى JWT"
    ],
    "answer": 1,
    "explanation": "الوضع الصارم لا يقبل معرّفاً لم ينشئه الخادم، فيصعّب فرض معرّف معروف."
  },
  {
    "id": "php-10-023",
    "topic": "Sessions and cookies",
    "difficulty": "hard",
    "question": "عند تجديد معرّف الجلسة دورياً، ما التوازن المطلوب مع الطلبات المتزامنة؟",
    "options": [
      "عدم تجديد المعرّف أبداً لتجنب أي كسر",
      "تجديد المعرّف في كل طلب دون استثناء",
      "حفظ المعرّفين صالحين إلى الأبد",
      "حذف القديم أمنياً مع مراعاة طلبات جارية قد تحمل المعرّف السابق فلا تنكسر فجأة"
    ],
    "answer": 3,
    "explanation": "التجديد عند تغيّر الامتياز أساسي، والتجديد الدوري يحتاج معالجة لسباقات الطلبات المتزامنة."
  },
  {
    "id": "php-10-024",
    "topic": "Sessions and cookies",
    "difficulty": "hard",
    "question": "ما شروط بادئة __Host- لاسم Cookie؟",
    "options": [
      "Secure وPath=/ وعدم وجود Domain",
      "HttpOnly فقط دون Secure",
      "Domain واسع وPath ضيق",
      "SameSite=None دون Secure"
    ],
    "answer": 0,
    "explanation": "تفرض __Host- أن Cookie آمنة ومحصورة بالمضيف نفسه، فتمنع Cookie Tossing من نطاق فرعي."
  },
  {
    "id": "php-10-025",
    "topic": "Sessions and cookies",
    "difficulty": "hard",
    "question": "متى يلزم SameSite=None وما شرطه المرافق؟",
    "options": [
      "عند منع كل طلبات Cross-Site، ويشترط HttpOnly",
      "عند حذف Cookie، ويشترط زمن ماضٍ",
      "عند الحاجة لإرسال Cookie في سياق Cross-Site، ويشترط معه Secure",
      "عند استخدام HTTP فقط، ويمنع Secure"
    ],
    "answer": 2,
    "explanation": "المتصفحات الحديثة ترفض SameSite=None دون Secure لأنه يفتح الإرسال عبر المواقع."
  },
  {
    "id": "php-10-026",
    "topic": "Sessions and cookies",
    "difficulty": "hard",
    "question": "هل يمنع HttpOnly اختطاف الجلسة منعاً كاملاً؟",
    "options": [
      "نعم، يلغي كل هجمات XSS وCSRF",
      "لا، يمنع قراءة Cookie بـ JavaScript لكن XSS قد ينفّذ إجراءات باسم المستخدم من داخل الصفحة",
      "نعم، لأنه يشفّر اتصال الشبكة",
      "نعم، لأنه يخفي الجلسة عن الخادم"
    ],
    "answer": 1,
    "explanation": "HttpOnly طبقة دفاع واحدة؛ يلزم أيضاً منع XSS وحماية CSRF وSecure وSameSite."
  },
  {
    "id": "php-10-027",
    "topic": "Sessions and cookies",
    "difficulty": "hard",
    "question": "لماذا نتجنب حفظ كائنات معقدة في $_SESSION؟",
    "options": [
      "لأن $_SESSION لا تقبل إلا أعداداً صحيحة",
      "لأن الكائنات تُرسل كاملة إلى المتصفح دائماً",
      "لأن PHP يمنع الكائنات في كل المصفوفات",
      "لأنها تُسلسَل وتُفك عند الاستئناف، وقد تثير __wakeup ومشاكل توافق وتسرب حالة"
    ],
    "answer": 3,
    "explanation": "حفظ معرّفات وبيانات بسيطة أسلم من تسلسل كائنات تعتمد على تعريفات أصنافها."
  },
  {
    "id": "php-10-028",
    "topic": "Sessions and cookies",
    "difficulty": "hard",
    "question": "ما خطوات تسجيل خروج كاملة للجلسة؟",
    "code": "session_destroy();\nheader('Location: /login');",
    "options": [
      "تفريغ $_SESSION وإبطال Cookie الجلسة بزمن ماضٍ ثم session_destroy",
      "إعادة التوجيه لصفحة الدخول فقط",
      "حذف متغير اسم المستخدم فقط",
      "إغلاق وسم HTML دون لمس الجلسة"
    ],
    "answer": 0,
    "explanation": "الخروج الكامل يزيل البيانات خادمياً ويلغي Cookie التي تحمل المعرّف في المتصفح."
  },
  {
    "id": "php-10-029",
    "topic": "Sessions and cookies",
    "difficulty": "hard",
    "question": "تطبيق يعمل على خوادم متعددة والجلسات ملفات محلية، ما المشكلة والحل؟",
    "options": [
      "المتصفح يرفض الجلسات على أكثر من خادم",
      "PHP لا يدعم الجلسات إلا على خادم واحد",
      "قد يصل الطلب لخادم لا يملك الجلسة، فيلزم مخزن مشترك كقاعدة بيانات أو Redis عبر Save Handler",
      "الحل حفظ الجلسة كاملة في URL"
    ],
    "answer": 2,
    "explanation": "المخزن المشترك أو الجلسات اللاصقة يحل اختلاف الخوادم، والمشترك أكثر مرونة للتوسع."
  },
  {
    "id": "php-10-030",
    "topic": "Sessions and cookies",
    "difficulty": "hard",
    "question": "جلسة Cookie بـ SameSite=Lax، لماذا يبقى تنفيذ إجراء مغير للحالة عبر GET خطيراً؟",
    "options": [
      "لأن Lax يلغي HttpOnly تلقائياً",
      "لأن Lax يسمح بإرسال Cookie مع تنقل علوي GET من موقع آخر، فيمكن تشغيل الإجراء برابط",
      "لأن GET لا يرسل Cookies أبداً",
      "لأن Lax يحوّل GET إلى POST"
    ],
    "answer": 1,
    "explanation": "الإجراءات المغيّرة للحالة تكون بـ POST مع CSRF Token، لا بروابط GET قابلة للاستدعاء."
  },
  {
    "id": "php-11-001",
    "topic": "File handling and uploads",
    "difficulty": "easy",
    "question": "أي مفتاح في $_FILES يحمل المسار المؤقت للملف المرفوع؟",
    "code": "echo $_FILES['avatar']['tmp_name'];",
    "options": [
      "name",
      "type",
      "size",
      "tmp_name"
    ],
    "answer": 3,
    "explanation": "يحمل tmp_name مسار الملف المؤقت على الخادم، بينما name هو الاسم الأصلي من العميل."
  },
  {
    "id": "php-11-002",
    "topic": "File handling and uploads",
    "difficulty": "easy",
    "question": "لماذا نستخدم move_uploaded_file بدل rename لنقل ملف مرفوع؟",
    "code": "move_uploaded_file($_FILES['doc']['tmp_name'], $targetPath);",
    "options": [
      "لأنها تتحقق أن الملف رُفع فعلاً عبر HTTP POST قبل نقله",
      "لأنها تضغط الملف تلقائياً",
      "لأنها تغيّر امتداد الملف إلى آمن",
      "لأن rename لا تعمل على الخادم إطلاقاً"
    ],
    "answer": 0,
    "explanation": "هذا التحقق يمنع خداع الكود لنقل ملفات محلية لم تأت من رفع فعلي."
  },
  {
    "id": "php-11-003",
    "topic": "File handling and uploads",
    "difficulty": "easy",
    "question": "ما أول فحص يجب إجراؤه على ملف مرفوع قبل معالجته؟",
    "options": [
      "الثقة بامتداد الاسم الأصلي",
      "حفظه في مجلد عام مباشرة",
      "فحص $_FILES['file']['error'] والتأكد أنه UPLOAD_ERR_OK",
      "طباعة محتواه للمستخدم"
    ],
    "answer": 2,
    "explanation": "قيمة error تخبر إن نجح الرفع أو فشل جزئياً أو تجاوز حداً أو لم يُرفع ملف."
  },
  {
    "id": "php-11-004",
    "topic": "File handling and uploads",
    "difficulty": "easy",
    "question": "أي دالة تقرأ محتوى ملف كاملاً في نص واحد؟",
    "options": [
      "file_put_contents",
      "file_get_contents",
      "unlink",
      "basename"
    ],
    "answer": 1,
    "explanation": "تقرأ file_get_contents الملف كله، وتناسب الملفات الصغيرة لا الضخمة."
  },
  {
    "id": "php-11-005",
    "topic": "File handling and uploads",
    "difficulty": "easy",
    "question": "كيف نضيف نصاً إلى نهاية ملف دون مسح محتواه باستخدام file_put_contents؟",
    "code": "file_put_contents('log.txt', $message);",
    "options": [
      "تمرير العلم FILE_TEXT",
      "استخدام وضع القراءة r",
      "حذف الملف أولاً ثم الكتابة",
      "تمرير العلم FILE_APPEND"
    ],
    "answer": 3,
    "explanation": "دون FILE_APPEND تستبدل الدالة المحتوى، ومعه تلحق النص بالنهاية."
  },
  {
    "id": "php-11-006",
    "topic": "File handling and uploads",
    "difficulty": "easy",
    "question": "ما الفرق بين وضعي الفتح w وa في fopen؟",
    "code": "$handle = fopen('data.txt', 'w');",
    "options": [
      "w يفرّغ الملف أو ينشئه للكتابة من البداية، وa يكتب ملحقاً بالنهاية",
      "w للقراءة فقط، وa للتنفيذ",
      "w يلحق بالنهاية، وa يفرّغ الملف",
      "لا فرق بينهما"
    ],
    "answer": 0,
    "explanation": "اختيار الوضع الخاطئ قد يمحو بيانات، لذا يُنتبه لدلالة كل وضع."
  },
  {
    "id": "php-11-007",
    "topic": "File handling and uploads",
    "difficulty": "easy",
    "question": "لماذا نغلق مقبض ملف بـ fclose بعد الانتهاء؟",
    "options": [
      "لتشفير الملف تلقائياً",
      "لحذف الملف من القرص",
      "لتحرير المورد وضمان إفراغ المخازن المؤقتة وكتابة البيانات",
      "لمنع أي قراءة مستقبلية للملف"
    ],
    "answer": 2,
    "explanation": "إغلاق المقبض يحرر موارد النظام ويضمن اكتمال الكتابة المعلقة."
  },
  {
    "id": "php-11-008",
    "topic": "File handling and uploads",
    "difficulty": "easy",
    "question": "ما الفرق بين file_exists وis_file؟",
    "options": [
      "is_file تصدق على المجلدات فقط",
      "file_exists تصدق على ملف أو مجلد، وis_file تصدق على ملف عادي فقط",
      "file_exists تتحقق من الصلاحيات فقط",
      "لا فرق بينهما إطلاقاً"
    ],
    "answer": 1,
    "explanation": "عند توقع ملف تحديداً يكون is_file أدق من مجرد وجود المسار."
  },
  {
    "id": "php-11-009",
    "topic": "File handling and uploads",
    "difficulty": "easy",
    "question": "أي دالة تحذف ملفاً من نظام الملفات؟",
    "options": [
      "rmdir للملفات العادية",
      "fclose",
      "basename",
      "unlink"
    ],
    "answer": 3,
    "explanation": "تحذف unlink ملفاً، بينما rmdir مخصصة لمجلد فارغ."
  },
  {
    "id": "php-11-010",
    "topic": "File handling and uploads",
    "difficulty": "easy",
    "question": "ما وظيفة basename عند التعامل مع اسم ملف قادم من مستخدم؟",
    "options": [
      "استخراج اسم الملف الأخير وإسقاط مكوّنات المسار مثل ../",
      "التحقق من نوع MIME الحقيقي",
      "تشفير اسم الملف",
      "إنشاء المجلدات الناقصة"
    ],
    "answer": 0,
    "explanation": "تساعد basename ضد Path Traversal لكنها لا تغني عن توليد اسم آمن خادمياً."
  },
  {
    "id": "php-11-011",
    "topic": "File handling and uploads",
    "difficulty": "medium",
    "question": "لماذا لا نثق بقيمة $_FILES['file']['type'] للتحقق من نوع الملف؟",
    "code": "if ($_FILES['photo']['type'] === 'image/png') { /* قبول */ }",
    "options": [
      "لأنها دائماً فارغة في PHP",
      "لأنها تحمل حجم الملف لا نوعه",
      "لأنها قيمة يرسلها العميل ويمكن تزويرها، فيلزم فحص MIME خادمياً بـ finfo",
      "لأنها مشفرة بمفتاح الخادم"
    ],
    "answer": 2,
    "explanation": "النوع المعلن من المتصفح غير موثوق؛ الفحص الحقيقي يقرأ محتوى الملف على الخادم."
  },
  {
    "id": "php-11-012",
    "topic": "File handling and uploads",
    "difficulty": "medium",
    "question": "ما تركيبة التحقق السليمة لرفع صورة؟",
    "options": [
      "الاعتماد على امتداد الاسم الأصلي فقط",
      "Allowlist للامتدادات مع فحص MIME حقيقي وحدّ للحجم واسم مولّد خادمياً",
      "الاعتماد على type القادم من المتصفح فقط",
      "قبول كل الأنواع ثم حذف الخطر لاحقاً"
    ],
    "answer": 1,
    "explanation": "الدفاع المتعدد الطبقات يمنع تجاوز فحص واحد منفرد."
  },
  {
    "id": "php-11-013",
    "topic": "File handling and uploads",
    "difficulty": "medium",
    "question": "لماذا نولّد اسماً عشوائياً للملف المرفوع بدل حفظ اسمه الأصلي؟",
    "options": [
      "لأن PHP لا يستطيع حفظ أسماء عربية إطلاقاً",
      "لجعل الملف أصغر حجماً",
      "لتشفير محتوى الملف تلقائياً",
      "لمنع الاستبدال والتصادم وتسرب مسارات أو أسماء خبيثة، مع حفظ الأصلي كبيان وصفي عند الحاجة"
    ],
    "answer": 3,
    "explanation": "الاسم المولّد خادمياً يفصل التخزين عن مدخل غير موثوق ويمنع الكتابة فوق ملفات أخرى."
  },
  {
    "id": "php-11-014",
    "topic": "File handling and uploads",
    "difficulty": "medium",
    "question": "أين يُفضَّل تخزين الملفات المرفوعة من جهة الأمان؟",
    "options": [
      "خارج جذر الويب Web Root، وتقديمها عبر سكربت يتحقق من الصلاحية عند الحاجة",
      "داخل مجلد عام قابل لتنفيذ السكربتات",
      "بجانب ملفات إعدادات الخادم الحساسة",
      "في مجلد بصلاحيات 0777 للجميع"
    ],
    "answer": 0,
    "explanation": "إبعادها عن التنفيذ المباشر يمنع تشغيل ملف مرفوع ككود حتى لو تجاوز الفحوص."
  },
  {
    "id": "php-11-015",
    "topic": "File handling and uploads",
    "difficulty": "medium",
    "question": "ملف سجل ضخم بملايين الأسطر، ما طريقة القراءة الأوفر ذاكرة؟",
    "code": "$handle = fopen('big.log', 'r');\nwhile (($line = fgets($handle)) !== false) { /* معالجة */ }",
    "options": [
      "file_get_contents لتحميله كاملاً",
      "file لتحميل كل الأسطر في مصفوفة",
      "فتحه بـ fopen وقراءته سطراً سطراً بـ fgets في حلقة",
      "قراءته داخل Cookie"
    ],
    "answer": 2,
    "explanation": "القراءة المتدفقة تعالج جزءاً صغيراً كل مرة بدل تحميل الملف كله في الذاكرة."
  },
  {
    "id": "php-11-016",
    "topic": "File handling and uploads",
    "difficulty": "medium",
    "question": "ما فائدة العلم LOCK_EX مع file_put_contents؟",
    "options": [
      "تشفير الملف أثناء الكتابة",
      "الحصول على قفل حصري أثناء الكتابة لتقليل تضارب الكتابات المتزامنة",
      "منع قراءة الملف نهائياً بعد الكتابة",
      "ضغط الملف تلقائياً"
    ],
    "answer": 1,
    "explanation": "القفل الحصري ينسّق الوصول المتزامن حتى لا تتداخل كتابتان وتفسدا المحتوى."
  },
  {
    "id": "php-11-017",
    "topic": "File handling and uploads",
    "difficulty": "medium",
    "question": "لماذا نتجنب صلاحيات 0777 لمجلد الرفع؟",
    "options": [
      "لأن PHP يرفض المجلدات بهذه الصلاحيات",
      "لأنها تجعل الملفات غير قابلة للقراءة",
      "لأنها تلغي الحاجة إلى التحقق من النوع",
      "لأنها تمنح قراءة وكتابة وتنفيذاً للجميع، والأصح أقل صلاحية لازمة لحساب خادم الويب"
    ],
    "answer": 3,
    "explanation": "مبدأ أقل امتياز يحدّ أثر اختراق أي حساب آخر على الخادم."
  },
  {
    "id": "php-11-018",
    "topic": "File handling and uploads",
    "difficulty": "medium",
    "question": "نموذج يرفع ملفات متعددة باسم docs[]، كيف تبدو بنية $_FILES؟",
    "code": "<input type=\"file\" name=\"docs[]\" multiple>",
    "options": [
      "مصفوفات متوازية: $_FILES['docs']['name'][0] و['tmp_name'][0] لكل ملف",
      "مصفوفة كائنات جاهزة لكل ملف",
      "نص واحد تفصله فواصل",
      "مفتاح منفصل docs0 وdocs1 تلقائياً"
    ],
    "answer": 0,
    "explanation": "يجمع PHP خصائص الملفات المتعددة في مصفوفات متوازية يجب فحص كل عنصر على حدة."
  },
  {
    "id": "php-11-019",
    "topic": "File handling and uploads",
    "difficulty": "medium",
    "question": "ما الفرق العملي بين UPLOAD_ERR_INI_SIZE وUPLOAD_ERR_NO_FILE؟",
    "options": [
      "الأول ملف فارغ، والثاني ملف كبير",
      "الأول خطأ في الامتداد، والثاني خطأ في الاسم",
      "الأول تجاوز حدّ حجم الخادم، والثاني لم يُختر ملف أصلاً",
      "لا فرق، كلاهما نجاح جزئي"
    ],
    "answer": 2,
    "explanation": "تمييز رموز الخطأ يتيح رسالة دقيقة ومعالجة مختلفة لكل حالة."
  },
  {
    "id": "php-11-020",
    "topic": "File handling and uploads",
    "difficulty": "hard",
    "question": "ما خطر فحص is_uploaded_file ثم استخدام rename بدل move_uploaded_file؟",
    "options": [
      "rename تشفّر الملف أثناء النقل",
      "فجوة زمنية TOCTOU قد يتغير فيها الملف بين الفحص والنقل، وmove_uploaded_file تجمع التحقق والنقل",
      "is_uploaded_file تحذف الملف المؤقت",
      "لا خطر إطلاقاً في أي حال"
    ],
    "answer": 1,
    "explanation": "الدالة المخصصة للرفع تتحقق وتنقل معاً وتقلل فرص التلاعب بالمسار المؤقت."
  },
  {
    "id": "php-11-021",
    "topic": "File handling and uploads",
    "difficulty": "hard",
    "question": "صورة مرفوعة اجتازت فحص الامتداد، ما خطر SVG وPolyglot وكيف نحدّه؟",
    "options": [
      "لا خطر لأن الصور لا تُنفَّذ أبداً",
      "الحل تغيير اسم الملف فقط",
      "الحل حفظه بصلاحيات 0777",
      "قد يحمل SVG سكربت XSS وقد يكون الملف صالحاً بصيغتين، فيلزم رفض SVG أو تعقيمه وإعادة ترميز الصور النقطية"
    ],
    "answer": 3,
    "explanation": "فحص المحتوى وإعادة الترميز والتقديم بترويسات آمنة يحدّ من المحتوى المزدوج والسكربتات المضمّنة."
  },
  {
    "id": "php-11-022",
    "topic": "File handling and uploads",
    "difficulty": "hard",
    "question": "صفحة تنزيل تأخذ اسم ملف من المستخدم، ما التحقق السليم ضد Path Traversal؟",
    "code": "$path = realpath($baseDir . '/' . $_GET['file']);",
    "options": [
      "حلّ المسار بـ realpath والتحقق أن بدايته داخل مجلد التنزيل المسموح قبل القراءة",
      "الاكتفاء بحذف كلمة etc من الاسم",
      "الثقة بالاسم إن انتهى بـ .pdf",
      "استخدام $_GET مباشرة في readfile"
    ],
    "answer": 0,
    "explanation": "التحقق من المسار النهائي المحلول يمنع الخروج بـ ../ أو الروابط الرمزية عن المجلد المسموح."
  },
  {
    "id": "php-11-023",
    "topic": "File handling and uploads",
    "difficulty": "hard",
    "question": "عند تقديم ملف للتنزيل، ما دور ترويسة X-Content-Type-Options: nosniff؟",
    "options": [
      "تشفير الملف أثناء التنزيل",
      "تسريع نقل الملف",
      "منع المتصفح من تخمين نوع محتوى مختلف عن المعلن وتفسيره كـ HTML مثلاً",
      "إخفاء اسم الملف عن المستخدم"
    ],
    "answer": 2,
    "explanation": "منع MIME Sniffing يقلل تحويل ملف مرفوع إلى محتوى نشط في متصفح الضحية."
  },
  {
    "id": "php-11-024",
    "topic": "File handling and uploads",
    "difficulty": "hard",
    "question": "كيف نحسب بصمة ملف ضخم ونعالجه دون استنزاف الذاكرة؟",
    "options": [
      "بتحميله كاملاً بـ file_get_contents دائماً",
      "باستخدام hash_file أو القراءة على دفعات fread مع hash_update تدريجياً",
      "بتحويله إلى Base64 في الذاكرة أولاً",
      "بحفظه في $_SESSION ثم تجزئته"
    ],
    "answer": 1,
    "explanation": "المعالجة المتدفقة على دفعات تبقي استهلاك الذاكرة ثابتاً مهما كبر الملف."
  },
  {
    "id": "php-11-025",
    "topic": "File handling and uploads",
    "difficulty": "hard",
    "question": "كيف نكتب ملف إعدادات كتابة ذرية Atomic تمنع قراءة نسخة نصف مكتوبة؟",
    "options": [
      "الكتابة مباشرة في الهدف ببطء",
      "حذف الهدف ثم الكتابة على مهل",
      "فتح الهدف بوضع r+ فقط",
      "الكتابة في ملف مؤقت على نظام الملفات نفسه ثم rename فوق الهدف"
    ],
    "answer": 3,
    "explanation": "إعادة التسمية على نظام الملفات نفسه عملية ذرية تقريباً، فيرى القارئ القديم كاملاً أو الجديد كاملاً."
  },
  {
    "id": "php-12-001",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "ما الفرق بين include وrequire عند غياب الملف؟",
    "code": "include 'missing.php';\necho 'تابع';",
    "options": [
      "include يطلق تحذيراً ويكمل التنفيذ، وrequire يطلق خطأً قاتلاً ويوقف التنفيذ",
      "include يوقف التنفيذ، وrequire يكمل",
      "كلاهما يتجاهل غياب الملف بصمت",
      "require يعيد false فقط دائماً"
    ],
    "answer": 0,
    "explanation": "الملفات الأساسية التي لا يعمل التطبيق دونها تُحمَّل بـ require."
  },
  {
    "id": "php-12-002",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "ما فائدة require_once مقارنة بـ require؟",
    "options": [
      "تسريع تنفيذ الملف المحمّل",
      "تشفير الملف قبل تحميله",
      "منع تحميل الملف نفسه أكثر من مرة وتجنّب إعادة تعريف الأصناف والدوال",
      "تحميل الملف في خيط منفصل"
    ],
    "answer": 2,
    "explanation": "تتبّع _once الملفات المحمّلة فلا يكررها عند تعدد الاستدعاءات."
  },
  {
    "id": "php-12-003",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "ملف إعدادات ينتهي بـ return ['db' => 'app']; كيف نلتقط قيمته؟",
    "code": "$config = require __DIR__ . '/config.php';",
    "options": [
      "بقراءة $_SESSION بعد التحميل",
      "بتعيين ناتج require إلى متغير لأن الملف يعيد قيمة",
      "باستخدام echo داخل الملف فقط",
      "لا يمكن لملف مُضمَّن أن يعيد قيمة"
    ],
    "answer": 1,
    "explanation": "يمكن للملف المضمّن إعادة قيمة بـ return فتصبح نتيجة عبارة التضمين."
  },
  {
    "id": "php-12-004",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "ملف مُضمَّن داخل دالة يعرّف متغيراً، أين يظهر هذا المتغير؟",
    "options": [
      "في النطاق العام دائماً",
      "داخل $_GLOBALS فقط",
      "لا يظهر في أي مكان",
      "في نطاق الدالة المحلي الذي حدث فيه التضمين"
    ],
    "answer": 3,
    "explanation": "يُنفَّذ الملف المضمّن في نطاق موضع التضمين نفسه كأنه مكتوب هناك."
  },
  {
    "id": "php-12-005",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "أين يوضع تصريح namespace في ملف PHP؟",
    "code": "<?php\nnamespace App\\Controllers;",
    "options": [
      "في أول الملف قبل أي كود آخر، باستثناء declare(strict_types=1) الذي قد يسبقه",
      "بعد تعريف كل الأصناف",
      "داخل جسم الصنف",
      "في نهاية الملف بعد الإخراج"
    ],
    "answer": 0,
    "explanation": "يجب أن يكون namespace أول تصريح حتى لا يسبقه كود أو إخراج."
  },
  {
    "id": "php-12-006",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "ما وظيفة عبارة use App\\Models\\User; في أعلى ملف؟",
    "code": "use App\\Models\\User;\n$user = new User();",
    "options": [
      "تحميل ملف الصنف فعلياً من القرص فوراً",
      "إنشاء كائن من الصنف تلقائياً",
      "استيراد الاسم ليُستخدم مختصراً User بدل الاسم الكامل في كل مرة",
      "نسخ الصنف إلى النطاق الحالي"
    ],
    "answer": 2,
    "explanation": "use اختصار اسمي وقت الترجمة، أما تحميل الملف فيقوم به Autoloader عند الحاجة."
  },
  {
    "id": "php-12-007",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "ماذا يعني بدء اسم صنف بشرطة مائلة عكسية مثل \\DateTime؟",
    "code": "$now = new \\DateTime();",
    "options": [
      "أنه صنف خاص Private",
      "أنه اسم مؤهل كاملاً من النطاق العام Global Namespace",
      "أنه مسار ملف على القرص",
      "أنه اسم نسبي للنطاق الحالي"
    ],
    "answer": 1,
    "explanation": "الشرطة البادئة تمنع تفسير الاسم نسبة إلى namespace الحالي."
  },
  {
    "id": "php-12-008",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "داخل namespace App; كتبنا new Helper() دون استيراد، أين يبحث PHP؟",
    "options": [
      "عن Helper في النطاق العام تلقائياً",
      "عن ملف Helper.php في مجلد العمل فقط",
      "عن متغير اسمه Helper",
      "عن App\\Helper في النطاق الحالي"
    ],
    "answer": 3,
    "explanation": "أسماء الأصناف غير المؤهلة تُحلّ نسبة إلى النطاق الحالي دون رجوع للعام."
  },
  {
    "id": "php-12-009",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "ما فكرة معيار PSR-4 في التحميل التلقائي؟",
    "options": [
      "ربط بادئة Namespace بمجلد أساسي وتحويل بقية الاسم إلى مسار ملف مناظر",
      "حفظ كل الأصناف في ملف واحد كبير",
      "تحميل كل ملفات المشروع عند بدء الطلب",
      "تسمية الأصناف بأرقام متسلسلة"
    ],
    "answer": 0,
    "explanation": "بهذا الربط يستطيع Autoloader اشتقاق مسار ملف الصنف من اسمه الكامل."
  },
  {
    "id": "php-12-010",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "ما الملف الذي نضمّنه مرة واحدة لتفعيل Autoloading الخاص بـ Composer؟",
    "options": [
      "composer.json مباشرة",
      "vendor/composer/installed.json",
      "vendor/autoload.php",
      "index.php في جذر المشروع"
    ],
    "answer": 2,
    "explanation": "يسجّل vendor/autoload.php محمّلات Composer لكل الحزم والمشروع."
  },
  {
    "id": "php-12-011",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "ما وظيفة spl_autoload_register؟",
    "code": "spl_autoload_register(function (string $class): void { /* تحميل ملف الصنف */ });",
    "options": [
      "تسجيل مستخدم جديد في التطبيق",
      "تسجيل دالة تُستدعى عند الحاجة لصنف غير معرّف لتحميل ملفه",
      "حذف الأصناف غير المستخدمة",
      "تحويل الأصناف إلى JSON"
    ],
    "answer": 1,
    "explanation": "بهذه الآلية يُحمَّل ملف الصنف كسولاً عند أول استخدام فعلي له."
  },
  {
    "id": "php-12-012",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "easy",
    "question": "لماذا نفضّل __DIR__ لبناء مسار ملف مُضمَّن؟",
    "options": [
      "لأنه يشفّر المسار تلقائياً",
      "لأنه يبحث في كل مجلدات النظام",
      "لأنه يعيد عنوان URL للموقع",
      "لأنه يعطي مجلد الملف الحالي فلا يعتمد المسار على مجلد العمل الحالي"
    ],
    "answer": 3,
    "explanation": "المسارات النسبية العارية تتأثر بمجلد العمل، أما __DIR__ فثابت بالنسبة للملف."
  },
  {
    "id": "php-12-013",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "medium",
    "question": "داخل Namespace، ما الفرق بين استدعاء دالة غير مؤهلة واسم صنف غير مؤهل؟",
    "code": "use function App\\Helpers\\format_price;\nuse const App\\Config\\MAX_ITEMS;",
    "options": [
      "الدالة ترجع للنطاق العام إن لم توجد محلياً، أما الصنف فلا يرجع",
      "كلاهما يرجع للنطاق العام دائماً",
      "كلاهما لا يرجع أبداً",
      "الصنف يرجع والدالة لا ترجع"
    ],
    "answer": 0,
    "explanation": "رجوع الدوال والثوابت للعام قد يخفي أخطاء، لذا يفضّل بعضهم تأهيلها صراحة."
  },
  {
    "id": "php-12-014",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "medium",
    "question": "كيف نستورد دالة وثابتاً من Namespace آخر صراحة؟",
    "options": [
      "باستخدام use class فقط",
      "بتعريفهما من جديد محلياً",
      "باستخدام use function وuse const قبل الاسم",
      "لا يمكن استيراد الدوال والثوابت"
    ],
    "answer": 2,
    "explanation": "توجد صيغتا use function وuse const لاستيراد الدوال والثوابت بأسماء مختصرة."
  },
  {
    "id": "php-12-015",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "medium",
    "question": "ما معنى use App\\Models\\{User, Order as Purchase};؟",
    "options": [
      "إنشاء صنفين جديدين داخل الملف",
      "استيراد جماعي لصنفين من النطاق نفسه مع اسم مستعار Alias للثاني",
      "تحميل مجلد Models كاملاً فوراً",
      "دمج الصنفين في صنف واحد"
    ],
    "answer": 1,
    "explanation": "الاستيراد الجماعي يختصر تكرار البادئة، وas يعيد تسمية الاسم محلياً."
  },
  {
    "id": "php-12-016",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "medium",
    "question": "أسماء Namespaces غير حساسة لحالة الأحرف في PHP، لماذا نلتزم حالة ثابتة مع PSR-4؟",
    "options": [
      "لأن PHP يرفض اختلاف الحالة دائماً",
      "لأن Composer يحوّل الأسماء لأحرف صغيرة",
      "لأن المتصفح يغيّر حالة الأسماء",
      "لأن مسارات الملفات على أنظمة كثيرة حساسة للحالة، فيفشل التحميل إن خالف الاسم اسم الملف"
    ],
    "answer": 3,
    "explanation": "تطابق حالة الاسم والملف شرط عملي لعمل Autoloader على خوادم لينكس."
  },
  {
    "id": "php-12-017",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "medium",
    "question": "أضفنا صنفاً جديداً ضمن مجلد PSR-4 مسجل أصلاً، هل يلزم dump-autoload عادة؟",
    "options": [
      "لا عادة، لأن المحمّل يشتق المسار من الاسم؛ يلزم عند تغيير خريطة التحميل أو Classmap",
      "نعم بعد كل تعديل على أي ملف",
      "نعم بعد كل طلب HTTP",
      "لا يلزم أبداً حتى عند تغيير composer.json"
    ],
    "answer": 0,
    "explanation": "PSR-4 ديناميكي الاشتقاق، أما تغيير إعدادات التحميل نفسها فيتطلب إعادة توليد."
  },
  {
    "id": "php-12-018",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "medium",
    "question": "ملفان يضمّن كل منهما الآخر بـ require عادية، ما المشكلة؟",
    "options": [
      "يتسارع التنفيذ تلقائياً",
      "يندمج الملفان في ملف واحد",
      "تكرار لا نهائي أو إعادة تعريف، ويعالج بـ _once وبإعادة تصميم التبعيات",
      "لا مشكلة إطلاقاً"
    ],
    "answer": 2,
    "explanation": "التضمين الدائري علامة تبعية متشابكة؛ _once يوقف التكرار لكن التصميم يحتاج فصلاً."
  },
  {
    "id": "php-12-019",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "medium",
    "question": "لماذا يعدّ include $_GET['page'] . '.php' خطراً أمنياً؟",
    "options": [
      "لأنه بطيء فقط",
      "يتيح Local File Inclusion بقراءة أو تنفيذ ملفات خارج المقصود عبر ../",
      "لأنه يمنع استخدام Namespaces",
      "لأنه يحوّل الصفحة إلى JSON"
    ],
    "answer": 1,
    "explanation": "مدخل المستخدم لا يبني مسار تضمين؛ الحل Allowlist تربط مفاتيح ثابتة بملفات معلومة."
  },
  {
    "id": "php-12-020",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "medium",
    "question": "ما التوصية العملية بشأن تعدد Namespaces في ملف واحد بأقواس؟",
    "options": [
      "إلزامية في كل مشروع PSR-4",
      "ممنوعة نحوياً في PHP 8",
      "تجعل التحميل التلقائي أسرع دائماً",
      "ممكنة نحوياً لكن الأفضل Namespace واحد ومسؤولية واحدة لكل ملف وضوحاً وصيانة"
    ],
    "answer": 3,
    "explanation": "وضوح البنية يفضّل ملفاً لكل صنف ونطاقاً واحداً رغم إمكان الأقواس."
  },
  {
    "id": "php-12-021",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "hard",
    "question": "صنف App\\Services\\Mail\\SmtpMailer وفق PSR-4 وبادئة App\\ تقابل src/، أين ملفه؟",
    "code": "namespace App\\Services\\Mail;\nclass SmtpMailer {}",
    "options": [
      "src/Services/Mail/SmtpMailer.php",
      "src/App/Services/Mail/SmtpMailer.php",
      "src/SmtpMailer.php",
      "src/Services_Mail_SmtpMailer.php"
    ],
    "answer": 0,
    "explanation": "تُحذف البادئة وتتحول بقية أجزاء النطاق إلى مجلدات واسم الصنف إلى اسم ملف."
  },
  {
    "id": "php-12-022",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "hard",
    "question": "أي عملية لا تُطلق Autoloading عادة لصنف غير محمّل؟",
    "options": [
      "إنشاء كائن بـ new",
      "الوراثة بـ extends عند تعريف صنف ابن",
      "فحص instanceof على كائن، فهو لا يطلب تحميل الصنف المذكور",
      "استدعاء دالة ساكنة على الصنف"
    ],
    "answer": 2,
    "explanation": "instanceof يجيب بالنفي دون تحميل، بينما الإنشاء والوراثة والاستدعاء الساكن تحتاج تعريف الصنف."
  },
  {
    "id": "php-12-023",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "hard",
    "question": "ما الفرق بين تحميل Composer بنوع files ونوع psr-4؟",
    "options": [
      "psr-4 تُحمَّل دائماً، وfiles عند الحاجة",
      "files تُحمَّل دائماً عند كل طلب، وpsr-4 تُحمَّل كسولاً عند الحاجة للصنف",
      "كلاهما كسول تماماً",
      "files خاصة بالصور فقط"
    ],
    "answer": 1,
    "explanation": "نوع files مناسب لدوال مساعدة عامة، لكنه يكلف تحميلاً في كل طلب."
  },
  {
    "id": "php-12-024",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "hard",
    "question": "داخل namespace App; ما قيمة النص 'Helper' عند استخدامه اسم صنف ديناميكياً، وما بديل ::class؟",
    "code": "$a = 'Helper';\n$b = Helper::class;",
    "options": [
      "النص يعني App\\Helper تلقائياً",
      "Helper::class ينشئ كائناً من الصنف",
      "كلاهما يعطي اسم ملف الصنف",
      "النص لا يُحلّ نسبة للنطاق فيعني Helper العام، بينما Helper::class يعطي App\\Helper كاملاً وقت الترجمة"
    ],
    "answer": 3,
    "explanation": "الأسماء الديناميكية نصوص كاملة كما هي، و::class يبني الاسم المؤهل دون تحميل الصنف."
  },
  {
    "id": "php-12-025",
    "topic": "Include, autoloading and namespaces",
    "difficulty": "hard",
    "question": "لماذا يفضَّل أن يعيد ملف إعدادات مصفوفة بـ return على تعريف متغيرات عامة عند تضمينه؟",
    "options": [
      "لأنه يعزل الإعدادات في قيمة واحدة واضحة ولا يلوّث النطاق ولا يعتمد على أسماء متغيرات متفق عليها",
      "لأن المتغيرات العامة ممنوعة في PHP 8",
      "لأن return يشفّر الإعدادات",
      "لأن المصفوفات تُحمَّل أسرع دائماً"
    ],
    "answer": 0,
    "explanation": "إعادة قيمة صريحة تجعل التبعية واضحة وقابلة للاختبار وإعادة الاستخدام."
  },
  {
    "id": "php-13-001",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما الكلمة المفتاحية المستخدمة لتعريف Class في PHP؟",
    "options": [
      "class",
      "object",
      "define",
      "struct"
    ],
    "answer": 0,
    "explanation": "يُعرَّف الصنف باستخدام الكلمة المفتاحية class متبوعة باسم الصنف."
  },
  {
    "id": "php-13-002",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما ناتج إنشاء كائن من الصنف User في الكود التالي؟",
    "code": "$user = new User();\necho get_class($user);",
    "options": [
      "object",
      "User()",
      "User",
      "null"
    ],
    "answer": 2,
    "explanation": "الكلمة new تنشئ كائناً من User، ودالة get_class تعيد اسم صنفه."
  },
  {
    "id": "php-13-003",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "كيف نصل إلى خاصية عامة name داخل كائن $user؟",
    "options": [
      "$user.name",
      "$user->name",
      "$user::name",
      "$user[name]"
    ],
    "answer": 1,
    "explanation": "يُستخدم عامل السهم -> للوصول إلى خصائص الكائن وطرقه غير الساكنة."
  },
  {
    "id": "php-13-004",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما الصيغة الصحيحة لاستدعاء طريقة greet على كائن $user؟",
    "options": [
      "$user.greet()",
      "User->greet($user)",
      "greet($user)",
      "$user->greet()"
    ],
    "answer": 3,
    "explanation": "تُستدعى طرق الكائن بعامل السهم مع أقواس الاستدعاء."
  },
  {
    "id": "php-13-005",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما اسم طريقة البناء Constructor في PHP؟",
    "options": [
      "__construct",
      "construct",
      "__init",
      "new"
    ],
    "answer": 0,
    "explanation": "طريقة البناء الخاصة في PHP اسمها __construct وتُستدعى عند إنشاء الكائن."
  },
  {
    "id": "php-13-006",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "ماذا تعني رؤية public لخاصية داخل Class؟",
    "options": [
      "يمكن الوصول إليها داخل الصنف فقط",
      "يمكن الوصول إليها في الأصناف الوارثة فقط",
      "يمكن الوصول إليها من داخل الصنف وخارجه",
      "لا يمكن تغيير قيمتها أبداً"
    ],
    "answer": 2,
    "explanation": "public تجعل العضو متاحاً من أي نطاق يملك مرجعاً للكائن أو الصنف."
  },
  {
    "id": "php-13-007",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "أين يمكن الوصول إلى خاصية private؟",
    "options": [
      "من أي مكان",
      "داخل الصنف الذي عرّفها فقط",
      "داخل الصنف والأصناف الوارثة منه",
      "داخل الدوال العامة فقط"
    ],
    "answer": 1,
    "explanation": "private تحصر الوصول في الصنف المعرِّف نفسه، ولا يرث الصنف الابن حق الوصول المباشر."
  },
  {
    "id": "php-13-008",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي لرؤية protected عن private؟",
    "options": [
      "تجعل الخاصية ثابتة القيمة",
      "تجعل الخاصية مشتركة بين كل الكائنات",
      "تمنع توريث الخاصية",
      "تسمح بالوصول من الصنف نفسه والأصناف الوارثة منه"
    ],
    "answer": 3,
    "explanation": "protected متاحة للصنف المعرِّف وللأصناف التي ترث منه، لكنها غير متاحة من الخارج."
  },
  {
    "id": "php-13-009",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "إلى ماذا يشير $this داخل طريقة غير ساكنة؟",
    "options": [
      "إلى الكائن الحالي الذي استُدعيت الطريقة عليه",
      "إلى الصنف الأب دائماً",
      "إلى آخر كائن أُنشئ في البرنامج",
      "إلى مصفوفة وسائط الطريقة"
    ],
    "answer": 0,
    "explanation": "$this مرجع للكائن الحالي، ويُستخدم للوصول إلى خصائصه وطرقه."
  },
  {
    "id": "php-13-010",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما ناتج طباعة خاصية count ذات القيمة الافتراضية في الكود التالي؟",
    "code": "class Counter {\n    public int $count = 5;\n}\n$c = new Counter();\necho $c->count;",
    "options": [
      "0",
      "null",
      "5",
      "خطأ لأن الخاصية غير مهيأة"
    ],
    "answer": 2,
    "explanation": "القيمة الافتراضية 5 تُسند إلى الخاصية عند إنشاء الكائن."
  },
  {
    "id": "php-13-011",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "ماذا يفرض تعريف الخاصية public int $age؟",
    "options": [
      "أن تكون قيمتها نصاً رقمياً دائماً",
      "أن تكون قيمتها عدداً صحيحاً int",
      "أن تكون مشتركة بين كل الكائنات",
      "أن لا تتغير بعد الإنشاء"
    ],
    "answer": 1,
    "explanation": "النوع المعلن int يقيد قيم الخاصية بالأعداد الصحيحة وفق قواعد التحويل في PHP."
  },
  {
    "id": "php-13-012",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما أثر كلمة readonly على خاصية مهيأة؟",
    "options": [
      "تصبح قيمتها مشتركة بين كل الكائنات",
      "لا يمكن قراءتها من خارج الصنف",
      "تتحول إلى ثابت صنف",
      "لا يمكن تغيير قيمتها بعد تهيئتها الأولى"
    ],
    "answer": 3,
    "explanation": "readonly تسمح بتهيئة الخاصية مرة واحدة ثم تمنع إعادة إسنادها."
  },
  {
    "id": "php-13-013",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "كيف نصل إلى خاصية ساكنة public static $total في الصنف Counter من خارج الصنف؟",
    "options": [
      "Counter::$total",
      "Counter->total",
      "$Counter::$total",
      "Counter::total"
    ],
    "answer": 0,
    "explanation": "الأعضاء الساكنة تُستخدم عبر اسم الصنف وعامل ::، وتبقى علامة $ قبل اسم الخاصية."
  },
  {
    "id": "php-13-014",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "ما ناتج قراءة ثابت VERSION من الصنف Config في الكود التالي؟",
    "code": "class Config {\n    public const VERSION = '1.0';\n}\necho Config::VERSION;",
    "options": [
      "VERSION",
      "Config",
      "1.0",
      "خطأ لأن الثوابت تحتاج كائناً"
    ],
    "answer": 2,
    "explanation": "ثوابت الصنف تُقرأ عبر اسم الصنف وعامل :: دون علامة $ ودون كائن."
  },
  {
    "id": "php-13-015",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "easy",
    "question": "متى يعيد عامل instanceof القيمة true؟",
    "options": [
      "عندما تتساوى خصائص كائنين فقط",
      "عندما يكون الكائن من الصنف المحدد أو صنف وارث منه أو منفذ لواجهته",
      "عندما يكون المتغير نصاً يحمل اسم الصنف",
      "عندما يكون للكائن خاصية بالاسم نفسه"
    ],
    "answer": 1,
    "explanation": "instanceof يفحص انتماء الكائن إلى صنف أو واجهة، بما يشمل الوراثة والتنفيذ."
  },
  {
    "id": "php-13-016",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما الذي يفعله Constructor Property Promotion في الكود التالي؟",
    "code": "class User {\n    public function __construct(private string $name) {}\n}",
    "options": [
      "ينشئ ثابتاً باسم name",
      "يجعل name خاصية ساكنة",
      "يحوّل name إلى وسيط اختياري",
      "يعرّف خاصية name ويهيئها من وسيط البناء تلقائياً"
    ],
    "answer": 3,
    "explanation": "وضع الرؤية قبل وسيط البناء يعرّف خاصية بالاسم نفسه ويُسند الوسيط إليها تلقائياً."
  },
  {
    "id": "php-13-017",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "أي تعريف صحيح لخاصية promoted readonly؟",
    "options": [
      "public function __construct(public readonly string $id) {}",
      "public function __construct(readonly public string $id) {}",
      "public readonly function __construct(string $id) {}",
      "public function __construct(public string readonly $id) {}"
    ],
    "answer": 0,
    "explanation": "في promotion تأتي الرؤية ثم readonly ثم النوع ثم اسم الوسيط."
  },
  {
    "id": "php-13-018",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج var_dump لخاصية bio القابلة لـ null في الكود التالي؟",
    "code": "class Profile {\n    public ?string $bio = null;\n}\n$p = new Profile();\nvar_dump($p->bio);",
    "options": [
      "string(0) \"\"",
      "خطأ نوع",
      "NULL",
      "خاصية غير مهيأة"
    ],
    "answer": 2,
    "explanation": "النوع ?string يقبل null، وقد هُيئت الخاصية صراحة بالقيمة null."
  },
  {
    "id": "php-13-019",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "ماذا يحدث عند قراءة خاصية مكتوبة النوع لم تُهيأ بعد؟",
    "code": "class User {\n    public string $name;\n}\n$u = new User();\necho $u->name;",
    "options": [
      "يُطبع نص فارغ",
      "يُرمى Error لأن الخاصية غير مهيأة",
      "يُطبع null",
      "تُهيأ تلقائياً بقيمة افتراضية"
    ],
    "answer": 1,
    "explanation": "الخصائص ذات النوع المعلن لا تملك قيمة ضمنية؛ قراءتها قبل التهيئة ترمي Error."
  },
  {
    "id": "php-13-020",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تعديل $b->v بعد إسناد $b = $a في الكود التالي؟",
    "code": "class Box { public int $v = 1; }\n$a = new Box();\n$b = $a;\n$b->v = 9;\necho $a->v;",
    "options": [
      "1",
      "0",
      "خطأ لأن $b نسخة مستقلة",
      "9"
    ],
    "answer": 3,
    "explanation": "إسناد الكائن ينسخ مقبض الكائن، فيشير المتغيران إلى الكائن نفسه."
  },
  {
    "id": "php-13-021",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج تعديل خاصية النسخة المنسوخة بـ clone في الكود التالي؟",
    "code": "class Box { public int $v = 1; }\n$a = new Box();\n$b = clone $a;\n$b->v = 9;\necho $a->v;",
    "options": [
      "1",
      "9",
      "0",
      "خطأ لأن clone يحتاج طريقة خاصة"
    ],
    "answer": 0,
    "explanation": "clone ينشئ كائناً جديداً بنسخ سطحي، فتعديل خاصية عددية في النسخة لا يغير الأصل."
  },
  {
    "id": "php-13-022",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "ماذا يعني نوع الإرجاع void لطريقة؟",
    "options": [
      "أن الطريقة تعيد null حتماً كقيمة قابلة للاستخدام",
      "أن الطريقة لا تقبل وسائط",
      "أن الطريقة لا تعيد قيمة",
      "أن الطريقة ساكنة"
    ],
    "answer": 2,
    "explanation": "void تعلن أن الطريقة تنتهي دون إعادة قيمة؛ استخدام return مع قيمة فيها خطأ."
  },
  {
    "id": "php-13-023",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "لماذا يسبب استخدام $this داخل طريقة static خطأ؟",
    "options": [
      "لأن $this محجوز للبناء فقط",
      "لأن الطريقة الساكنة لا ترتبط بكائن محدد",
      "لأن الطرق الساكنة لا تقبل أي متغيرات",
      "لأن $this يشير دائماً إلى الصنف الأب"
    ],
    "answer": 1,
    "explanation": "الطريقة الساكنة تُستدعى على الصنف، فلا يوجد كائن حالي يشير إليه $this."
  },
  {
    "id": "php-13-024",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما ناتج استدعاء name() التي تقرأ ثابتاً خاصاً عبر self:: في الكود التالي؟",
    "code": "class App {\n    private const NAME = 'Madar';\n    public function name(): string { return self::NAME; }\n}\necho (new App())->name();",
    "options": [
      "NAME",
      "خطأ لأن الثابت private",
      "نص فارغ",
      "Madar"
    ],
    "answer": 3,
    "explanation": "self:: يشير إلى الصنف الحالي، ويمكنه الوصول إلى ثابت private من داخل الصنف."
  },
  {
    "id": "php-13-025",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "أي وصف صحيح للصنف المجهول Anonymous Class؟",
    "options": [
      "صنف يُعرَّف ويُنشأ كائن منه دون إعطائه اسماً معلناً",
      "صنف لا يمكن أن يحتوي طرقاً",
      "صنف لا يقبل وسيط بناء",
      "كائن من نوع stdClass حتماً"
    ],
    "answer": 0,
    "explanation": "new class { ... } ينشئ كائناً من صنف غير مسمى يمكنه تعريف خصائص وطرق وبناء."
  },
  {
    "id": "php-13-026",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "ما فائدة Named Arguments عند إنشاء كائن في الكود التالي؟",
    "code": "$u = new User(age: 20, name: 'Sara');",
    "options": [
      "إنشاء خاصيتين جديدتين تلقائياً",
      "تجاوز طريقة البناء",
      "تمرير الوسائط بأسماء معاملات البناء دون التقيد بترتيبها",
      "تحويل الوسائط إلى مصفوفة"
    ],
    "answer": 2,
    "explanation": "الوسائط المسماة تربط كل قيمة باسم المعامل، فيمكن تغيير ترتيب التمرير."
  },
  {
    "id": "php-13-027",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "ماذا يسمح به نوع الاتحاد int|string لخاصية؟",
    "options": [
      "قبول int وstring معاً في القيمة نفسها",
      "قبول قيمة int أو string",
      "قبول أي نوع",
      "تحويل string دائماً إلى int"
    ],
    "answer": 1,
    "explanation": "Union Type يعني أن القيمة يمكن أن تنتمي إلى أحد الأنواع المعلنة."
  },
  {
    "id": "php-13-028",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "medium",
    "question": "ماذا يحدث عند محاولة قراءة ثابت private const من خارج صنفه؟",
    "options": [
      "تُعاد قيمته لأن الثوابت عامة دائماً",
      "تُعاد القيمة null",
      "يتحول الثابت إلى public تلقائياً",
      "يُرمى Error لعدم إمكانية الوصول"
    ],
    "answer": 3,
    "explanation": "ثوابت الصنف تخضع للرؤية؛ private const متاح داخل الصنف المعرِّف فقط."
  },
  {
    "id": "php-13-029",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما ناتج مقارنات المساواة والهوية بين كائنات Point وPoint3D في الكود التالي؟",
    "code": "class Point {\n    public function __construct(public int $x) {}\n}\nclass Point3D extends Point {}\n$a = new Point(1);\n$b = new Point(1);\n$c = new Point3D(1);\nvar_dump($a == $b, $a === $b, $a == $c);",
    "options": [
      "true ثم false ثم false",
      "true ثم true ثم true",
      "false ثم false ثم true",
      "true ثم false ثم true"
    ],
    "answer": 0,
    "explanation": "== تساوي كائنين من الصنف نفسه وبقيم الخصائص نفسها، و=== تتطلب الكائن نفسه، وكائن الصنف الابن لا يساوي كائن الأب بـ == لاختلاف الصنف."
  },
  {
    "id": "php-13-030",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "hard",
    "question": "بعد تهيئة خاصية readonly داخل البناء، هل يمكن لطريقة أخرى داخل الصنف نفسه تغييرها؟",
    "options": [
      "نعم، لأن المنع يخص الكود الخارجي فقط",
      "نعم، إذا كانت الطريقة public",
      "لا، فبعد التهيئة الأولى يُمنع إعادة إسنادها حتى من داخل الصنف",
      "نعم، مرة واحدة إضافية فقط"
    ],
    "answer": 2,
    "explanation": "readonly تسمح بالإسناد الأول من نطاق الصنف المعرِّف، ثم تمنع أي إعادة إسناد لاحقة."
  },
  {
    "id": "php-13-031",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما ناتج إنشاء User بوسيط مسمى age فقط في الكود التالي؟",
    "code": "class User {\n    public function __construct(\n        public string $name = 'Guest',\n        public int $age = 0\n    ) {}\n}\n$u = new User(age: 25);\necho $u->name . ':' . $u->age;",
    "options": [
      "25:Guest",
      "Guest:25",
      "Guest:0",
      "خطأ لأن name قبل age"
    ],
    "answer": 1,
    "explanation": "الوسيط المسمى age يتجاوز الترتيب، ويأخذ name قيمته الافتراضية، ويهيئ promotion الخاصيتين."
  },
  {
    "id": "php-13-032",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "hard",
    "question": "كائن يحتوي خاصية تشير إلى كائن داخلي، ونُسخ بـ clone دون __clone. ماذا يحدث للكائن الداخلي؟",
    "options": [
      "يُنسخ الكائن الداخلي تلقائياً نسخاً عميقاً",
      "تتحول الخاصية إلى null",
      "يُرمى Error",
      "يشترك الأصل والنسخة في الكائن الداخلي نفسه لأن النسخ سطحي"
    ],
    "answer": 3,
    "explanation": "clone ينسخ قيم الخصائص سطحياً؛ مقبض الكائن الداخلي يُنسخ فيبقى مشتركاً ما لم يُنسخ في __clone."
  },
  {
    "id": "php-13-033",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "hard",
    "question": "ما ناتج طباعة Counter::$total بعد إنشاء كائنين في الكود التالي؟",
    "code": "class Counter {\n    public static int $total = 0;\n    public function __construct() { self::$total++; }\n}\nnew Counter();\nnew Counter();\necho Counter::$total;",
    "options": [
      "2",
      "0",
      "1",
      "خطأ لأن total لا تتغير"
    ],
    "answer": 0,
    "explanation": "الخاصية الساكنة واحدة على مستوى الصنف، فيزيدها كل إنشاء لكائن جديد."
  },
  {
    "id": "php-13-034",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "hard",
    "question": "هل تستطيع طريقة داخل صنف الوصول إلى خاصية private لكائن آخر من الصنف نفسه؟",
    "options": [
      "لا، لأن private مرتبط بكل كائن على حدة",
      "نعم، فقط إذا كانت الخاصية ساكنة",
      "نعم، لأن private مرتبط بالصنف لا بالكائن المفرد",
      "لا، إلا عبر طريقة عامة في الكائن الآخر"
    ],
    "answer": 2,
    "explanation": "نطاق private هو الصنف؛ كود الصنف يستطيع الوصول إلى الأعضاء الخاصة لأي كائن من الصنف نفسه."
  },
  {
    "id": "php-13-035",
    "topic": "OOP: classes, objects and constructors",
    "difficulty": "hard",
    "question": "صنف له private function __construct وطريقة public static create تعيد new self. ما النتيجة؟",
    "options": [
      "لا يمكن إنشاء الكائن بأي طريقة",
      "لا يمكن إنشاء الكائن مباشرة من الخارج، لكن يمكن إنشاؤه عبر create",
      "يمكن إنشاء الكائن مباشرة لأن create عامة",
      "تصبح كل الطرق private تلقائياً"
    ],
    "answer": 1,
    "explanation": "البناء الخاص يمنع new من الخارج، بينما طريقة المصنع الساكنة داخل الصنف تستطيع استدعاءه."
  },
  {
    "id": "php-14-001",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "easy",
    "question": "ما الكلمة المفتاحية التي تجعل صنفاً يرث من صنف آخر؟",
    "options": [
      "implements",
      "inherits",
      "use",
      "extends"
    ],
    "answer": 3,
    "explanation": "يُستخدم extends لتعريف علاقة الوراثة بين صنف ابن وصنف أب."
  },
  {
    "id": "php-14-002",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "easy",
    "question": "ماذا يفعل parent::__construct() داخل بناء الصنف الابن؟",
    "code": "class A {\n    public function __construct(protected string $name) {}\n}\nclass B extends A {\n    public function __construct() { parent::__construct('Madar'); }\n}",
    "options": [
      "يستدعي طريقة بناء الصنف الأب",
      "ينشئ كائناً جديداً من الأب",
      "يلغي بناء الابن",
      "ينسخ خصائص الأب يدوياً"
    ],
    "answer": 0,
    "explanation": "parent:: يصل إلى أعضاء الصنف الأب، ومنها طريقة بنائه لتهيئة الجزء الموروث."
  },
  {
    "id": "php-14-003",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "easy",
    "question": "ماذا يعني Method Overriding؟",
    "options": [
      "حذف طريقة من الصنف الأب",
      "استدعاء الطريقة نفسها مرتين",
      "إعادة تعريف الابن لطريقة موروثة بتنفيذ خاص به",
      "تعريف طريقتين بالاسم نفسه داخل الصنف نفسه"
    ],
    "answer": 2,
    "explanation": "التجاوز هو تقديم الابن تنفيذاً بديلاً لطريقة موجودة في الأب بالتوقيع المتوافق."
  },
  {
    "id": "php-14-004",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "easy",
    "question": "ما الكلمة المستخدمة لتنفيذ Interface؟",
    "options": [
      "extends",
      "implements",
      "use",
      "instanceof"
    ],
    "answer": 1,
    "explanation": "الصنف ينفذ الواجهة بـ implements ويلتزم بتقديم طرقها المعلنة."
  },
  {
    "id": "php-14-005",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "easy",
    "question": "هل يمكن إنشاء كائن مباشرة من Abstract Class؟",
    "options": [
      "نعم، دائماً",
      "نعم، إذا لم يحتو طرقاً مجردة فقط",
      "نعم، باستخدام clone فقط",
      "لا، يجب إنشاء كائن من صنف ابن ملموس يرثه"
    ],
    "answer": 3,
    "explanation": "الصنف المجرد قالب للوراثة ولا يُنشأ منه كائن مباشرة حتى لو لم يحتو طرقاً مجردة."
  },
  {
    "id": "php-14-006",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "easy",
    "question": "ما واجب الصنف الابن الملموس تجاه Abstract Method موروثة؟",
    "options": [
      "تنفيذها بجسم فعلي",
      "حذفها",
      "جعلها private",
      "استدعاؤها في البناء"
    ],
    "answer": 0,
    "explanation": "الطريقة المجردة تعلن التوقيع دون تنفيذ، وعلى الابن الملموس تنفيذها أو يبقى مجرداً."
  },
  {
    "id": "php-14-007",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "easy",
    "question": "كيف يستخدم صنفٌ Trait داخل جسمه؟",
    "options": [
      "extends TraitName",
      "implements TraitName",
      "use TraitName;",
      "include TraitName;"
    ],
    "answer": 2,
    "explanation": "تُدمج أعضاء Trait في الصنف بعبارة use داخل جسم الصنف."
  },
  {
    "id": "php-14-008",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "easy",
    "question": "هل يستطيع صنف تنفيذ أكثر من Interface؟",
    "options": [
      "لا، واجهة واحدة فقط",
      "نعم، بفصل أسماء الواجهات بفواصل بعد implements",
      "نعم، فقط إذا ورث صنفاً أيضاً",
      "لا، إلا عبر Trait"
    ],
    "answer": 1,
    "explanation": "PHP تسمح بتنفيذ واجهات متعددة، بينما الوراثة من الأصناف أحادية."
  },
  {
    "id": "php-14-009",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "easy",
    "question": "ماذا تمنع كلمة final قبل طريقة في صنف أب؟",
    "options": [
      "استدعاء الطريقة",
      "توريث الطريقة",
      "جعل الطريقة public",
      "تجاوز الطريقة في الأصناف الوارثة"
    ],
    "answer": 3,
    "explanation": "final method تُورث وتُستدعى، لكن لا يجوز للابن إعادة تعريفها."
  },
  {
    "id": "php-14-010",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "easy",
    "question": "هل يستطيع الصنف الابن الوصول مباشرة إلى خاصية protected موروثة عبر $this؟",
    "options": [
      "نعم",
      "لا، لأن protected كـ private تماماً",
      "نعم، فقط إذا كانت ساكنة",
      "لا، إلا من خارج الصنف"
    ],
    "answer": 0,
    "explanation": "protected مصممة للوصول من الصنف المعرِّف وأبنائه، فيصل إليها الابن عبر $this."
  },
  {
    "id": "php-14-011",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "medium",
    "question": "أي عضو لا يمكن تعريفه كخاصية كائن داخل Interface في PHP 8؟",
    "options": [
      "public const TYPE = 'x';",
      "public function name(): string;",
      "public string $name;",
      "public static function create(): static;"
    ],
    "answer": 2,
    "explanation": "الواجهة تعلن طرقاً وثوابت، ولا تعلن خصائص كائن ذات حالة."
  },
  {
    "id": "php-14-012",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "medium",
    "question": "عند تعارض طريقتين بالاسم نفسه من Traitَين، ما دور insteadof؟",
    "code": "trait T1 { public function save(): string { return 'T1'; } }\ntrait T2 { public function save(): string { return 'T2'; } }\nclass Repo {\n    use T1, T2 { T1::save insteadof T2; }\n}",
    "options": [
      "حذف الطريقتين",
      "اختيار تنفيذ أحد الـ Traitَين بدلاً من الآخر",
      "دمج جسمي الطريقتين تلقائياً",
      "تحويل الطريقة إلى مجردة"
    ],
    "answer": 1,
    "explanation": "insteadof يحل التعارض باختيار التنفيذ المعتمد للاسم المتنازع عليه."
  },
  {
    "id": "php-14-013",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "medium",
    "question": "ما فائدة as عند استخدام Trait؟",
    "options": [
      "إعادة تسمية Trait نفسه",
      "إنشاء صنف وارث من Trait",
      "إلغاء طريقة من الصنف الأب",
      "إعطاء طريقة من Trait اسماً بديلاً إضافياً أو تغيير رؤيتها"
    ],
    "answer": 3,
    "explanation": "as ينشئ اسماً مستعاراً لطريقة Trait، ويمكنه أيضاً تعديل رؤية الاسم المستعار."
  },
  {
    "id": "php-14-014",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "medium",
    "question": "هل يمكن أن يحتوي Abstract Class على طرق ملموسة وخصائص مهيأة؟",
    "code": "abstract class Shape {\n    protected string $color = 'red';\n    public function color(): string { return $this->color; }\n    abstract public function area(): float;\n}",
    "options": [
      "نعم، إلى جانب الطرق المجردة إن وجدت",
      "لا، طرق مجردة فقط",
      "نعم، خصائص فقط دون طرق ملموسة",
      "لا، لأنه كالواجهة تماماً"
    ],
    "answer": 0,
    "explanation": "الصنف المجرد قد يقدم تنفيذاً مشتركاً وحالة، ويترك أجزاء مجردة للأبناء."
  },
  {
    "id": "php-14-015",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "medium",
    "question": "أب يعرّف handle(int|string $v)، وابن يتجاوزها بـ handle(mixed $v). هل هذا متوافق؟",
    "options": [
      "لا، يجب تضييق نوع المعامل",
      "لا، لأن mixed غير صالح للمعاملات",
      "نعم، لأن توسيع نوع المعامل Contravariance مسموح",
      "نعم، فقط إذا كانت الطريقة ساكنة"
    ],
    "answer": 2,
    "explanation": "الابن يستطيع قبول نوع أوسع للمعامل لأنه يقبل كل ما يقبله الأب وأكثر."
  },
  {
    "id": "php-14-016",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "medium",
    "question": "أب يعرّف public function run()، فهل يستطيع الابن تجاوزها بـ protected function run()؟",
    "options": [
      "نعم، دائماً",
      "لا، لا يجوز تقليل الرؤية عند التجاوز",
      "نعم، إذا أضاف نوع إرجاع",
      "نعم، لأن protected أوسع من public"
    ],
    "answer": 1,
    "explanation": "تجاوز الطريقة يجب أن يحافظ على الرؤية أو يوسعها، ولا يضيّقها."
  },
  {
    "id": "php-14-017",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "medium",
    "question": "ما ناتج استدعاء hi() على كائن B الذي يستخدم parent::hi() في الكود التالي؟",
    "code": "class A { public function hi(): string { return 'A'; } }\nclass B extends A {\n    public function hi(): string { return parent::hi() . 'B'; }\n}\necho (new B())->hi();",
    "options": [
      "BA",
      "B",
      "A",
      "AB"
    ],
    "answer": 3,
    "explanation": "parent::hi() ينفذ نسخة الأب ثم يلحق الابن الحرف B بالنتيجة."
  },
  {
    "id": "php-14-018",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "medium",
    "question": "إذا عرّف Trait والصنف المستخدم له خاصية بالاسم نفسه وبالتعريف المتوافق نفسه، ماذا يحدث؟",
    "options": [
      "يُقبل التعريف كخاصية واحدة متوافقة",
      "يحدث تعارض قاتل دائماً",
      "تُحذف الخاصية",
      "تتحول الخاصية إلى ساكنة"
    ],
    "answer": 0,
    "explanation": "تعريف الخاصية في الصنف وTrait مقبول إذا تطابقت الرؤية والقيمة الافتراضية والنوع؛ الاختلاف يسبب خطأ."
  },
  {
    "id": "php-14-019",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "medium",
    "question": "كيف ترث Interface من Interface أخرى؟",
    "options": [
      "interface B implements A {}",
      "interface B use A {}",
      "interface B extends A {}",
      "interface B : A {}"
    ],
    "answer": 2,
    "explanation": "الواجهات تستخدم extends لوراثة إعلانات واجهات أخرى، ويمكنها وراثة أكثر من واجهة."
  },
  {
    "id": "php-14-020",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "medium",
    "question": "أي ترتيب صحيح لصنف يرث أباً وينفذ واجهة؟",
    "options": [
      "class B implements I extends A {}",
      "class B extends A implements I {}",
      "class B extends A, I {}",
      "class B implements A extends I {}"
    ],
    "answer": 1,
    "explanation": "يأتي extends للصنف الأب أولاً ثم implements للواجهات في تعريف الصنف."
  },
  {
    "id": "php-14-021",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "medium",
    "question": "ماذا تمنع كلمة final قبل تعريف Class؟",
    "options": [
      "إنشاء كائنات من الصنف",
      "تعريف طرق public فيه",
      "استخدامه في instanceof",
      "وراثة الصنف من أي صنف آخر"
    ],
    "answer": 3,
    "explanation": "final class يمكن إنشاء كائنات منه، لكن لا يمكن أن يكون صنفاً أباً."
  },
  {
    "id": "php-14-022",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "hard",
    "question": "صنف يرث طريقة greet من أب، ويستخدم Trait يعرّف greet، ويعرّف هو نفسه greet. أي تنفيذ يعمل؟",
    "code": "class A { public function greet(): string { return 'A'; } }\ntrait T { public function greet(): string { return 'T'; } }\nclass B extends A {\n    use T;\n    public function greet(): string { return 'B'; }\n}",
    "options": [
      "تنفيذ الصنف نفسه",
      "تنفيذ Trait",
      "تنفيذ الأب",
      "يحدث تعارض قاتل"
    ],
    "answer": 0,
    "explanation": "أولوية الطرق: طريقة الصنف نفسه أولاً، ثم Trait، ثم الطريقة الموروثة من الأب."
  },
  {
    "id": "php-14-023",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "hard",
    "question": "في حل تعارض Traitَين، ماذا يحقق الجمع بين insteadof وas لطريقة save؟",
    "options": [
      "تنفيذ الطريقتين تلقائياً عند كل استدعاء",
      "حذف تنفيذ ونسخ الآخر مرتين",
      "اعتماد تنفيذ لاسم save وإبقاء التنفيذ الآخر متاحاً باسم مستعار",
      "تحويل save إلى طريقة مجردة"
    ],
    "answer": 2,
    "explanation": "insteadof يختار صاحب الاسم الأصلي، وas يمنح التنفيذ المستبعد اسماً بديلاً يمكن استدعاؤه."
  },
  {
    "id": "php-14-024",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "hard",
    "question": "أب مجرد يعرّف abstract protected function run(); فهل يستطيع الابن تنفيذها public؟",
    "options": [
      "لا، يجب إبقاؤها protected",
      "نعم، لأن توسيع الرؤية مسموح",
      "لا، لأن الطرق المجردة لا تُنفذ",
      "نعم، فقط بجعلها private"
    ],
    "answer": 1,
    "explanation": "تنفيذ الطريقة المجردة يخضع لقاعدة عدم تقليل الرؤية؛ الانتقال من protected إلى public توسيع مسموح."
  },
  {
    "id": "php-14-025",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "hard",
    "question": "أب يعرّف make(): Animal، وابن يتجاوزها بـ make(): Dog حيث Dog يرث Animal. هل هذا صحيح؟",
    "options": [
      "لا، يجب توسيع نوع الإرجاع",
      "لا، لأن أنواع الإرجاع لا تتغير أبداً",
      "نعم، فقط إذا كانت Dog واجهة",
      "نعم، لأن تضييق نوع الإرجاع Covariance مسموح"
    ],
    "answer": 3,
    "explanation": "الابن يستطيع إعادة نوع أخص من نوع إرجاع الأب لأنه يحقق عقد الأب."
  },
  {
    "id": "php-14-026",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "hard",
    "question": "أب يعرّف save(mixed $v)، وابن يتجاوزها بـ save(string $v). ما الحكم؟",
    "options": [
      "غير متوافق، لأن الابن ضيّق نوع المعامل",
      "متوافق، لأن string أخص من mixed",
      "متوافق إذا كانت الطريقة public",
      "غير متوافق فقط عند الاستدعاء بعدد صحيح"
    ],
    "answer": 0,
    "explanation": "تضييق المعامل يكسر العقد؛ فقد يمرر مستدعي الأب قيمة ليست string إلى كائن الابن."
  },
  {
    "id": "php-14-027",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "hard",
    "question": "واجهة تعلن public static function create(): static; فما شرط تنفيذها في صنف؟",
    "options": [
      "تنفيذها كطريقة كائن private",
      "تنفيذها كخاصية ساكنة",
      "تنفيذها كطريقة public static بالتوقيع المتوافق",
      "تجاهلها لأنها ساكنة"
    ],
    "answer": 2,
    "explanation": "طرق الواجهة، بما فيها الساكنة، يجب تنفيذها علناً وبما يتوافق مع إعلانها."
  },
  {
    "id": "php-14-028",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "hard",
    "question": "ماذا يعني وجود abstract public function log(string $m); داخل Trait؟",
    "options": [
      "يُنشأ تنفيذ تلقائي فارغ",
      "على الصنف المستخدم للـ Trait تقديم تنفيذ log أو أن يكون مجرداً",
      "تصبح log طريقة ساكنة",
      "يُمنع استخدام Trait في أي صنف"
    ],
    "answer": 1,
    "explanation": "الطريقة المجردة في Trait تفرض متطلباً على الصنف المضيف كأنه عرّفها مجردة بنفسه."
  },
  {
    "id": "php-14-029",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "hard",
    "question": "صنف ينفذ واجهتين تعلنان الطريقة نفسها بالتوقيع المتوافق نفسه. كم تنفيذاً يحتاج؟",
    "options": [
      "تنفيذان منفصلان بالاسم نفسه",
      "لا يحتاج أي تنفيذ",
      "تنفيذ ساكن وآخر غير ساكن",
      "تنفيذ واحد يفي بالواجهتين"
    ],
    "answer": 3,
    "explanation": "إذا تطابقت الإعلانات توافقاً، فتنفيذ واحد بالاسم والتوقيع يلبي الواجهتين."
  },
  {
    "id": "php-14-030",
    "topic": "Inheritance, interfaces, traits and abstract classes",
    "difficulty": "hard",
    "question": "أب فيه private function secret() وpublic function reveal() تستدعي $this->secret()، وابن يعرّف public function secret(). عند استدعاء reveal على كائن الابن، أي secret تعمل؟",
    "code": "class A {\n    private function secret(): string { return 'A'; }\n    public function reveal(): string { return $this->secret(); }\n}\nclass B extends A {\n    public function secret(): string { return 'B'; }\n}",
    "options": [
      "secret الخاصة بالأب",
      "secret العامة في الابن",
      "كلتاهما بالترتيب",
      "يحدث خطأ تعارض"
    ],
    "answer": 0,
    "explanation": "الطريقة private لا تُتجاوز؛ استدعاؤها من داخل الأب يرتبط بتنفيذ الأب نفسه."
  },
  {
    "id": "php-15-001",
    "topic": "Magic methods and late static binding",
    "difficulty": "easy",
    "question": "متى تُستدعى __get في PHP؟",
    "options": [
      "عند قراءة أي خاصية عامة موجودة",
      "عند إنشاء الكائن",
      "عند قراءة خاصية غير موجودة أو غير قابلة للوصول من النطاق الحالي",
      "عند تحويل الكائن إلى نص"
    ],
    "answer": 2,
    "explanation": "__get تعالج قراءة الخصائص غير المعلنة أو غير المتاحة للنطاق المستدعي."
  },
  {
    "id": "php-15-002",
    "topic": "Magic methods and late static binding",
    "difficulty": "easy",
    "question": "متى تُستدعى __set؟",
    "options": [
      "عند قراءة خاصية عامة",
      "عند الكتابة إلى خاصية غير موجودة أو غير قابلة للوصول",
      "عند حذف كائن",
      "عند استدعاء الكائن كدالة"
    ],
    "answer": 1,
    "explanation": "__set تستقبل اسم الخاصية والقيمة عند محاولة إسناد لخاصية غير متاحة أو غير موجودة."
  },
  {
    "id": "php-15-003",
    "topic": "Magic methods and late static binding",
    "difficulty": "easy",
    "question": "ما شرط طريقة __toString؟",
    "code": "class Money {\n    public function __construct(private int $amount) {}\n    public function __toString(): string { return $this->amount . ' SYP'; }\n}\necho new Money(500);",
    "options": [
      "أن تطبع النص مباشرة وتعيد void",
      "أن تعيد مصفوفة خصائص",
      "أن تكون ساكنة",
      "أن تعيد قيمة string تمثل الكائن نصياً"
    ],
    "answer": 3,
    "explanation": "__toString يجب أن تعيد نصاً يُستخدم عند تحويل الكائن إلى string مثل echo."
  },
  {
    "id": "php-15-004",
    "topic": "Magic methods and late static binding",
    "difficulty": "easy",
    "question": "ماذا تتيح __invoke للكائن؟",
    "code": "class Greeter {\n    public function __invoke(string $name): string { return 'Hi ' . $name; }\n}\n$g = new Greeter();\necho $g('Sara');",
    "options": [
      "استدعاء الكائن كأنه دالة مثل $obj()",
      "تحويل الكائن إلى مصفوفة",
      "نسخ الكائن تلقائياً",
      "منع إنشاء الكائن"
    ],
    "answer": 0,
    "explanation": "وجود __invoke يجعل الكائن قابلاً للاستدعاء Callable بصيغة الدالة."
  },
  {
    "id": "php-15-005",
    "topic": "Magic methods and late static binding",
    "difficulty": "easy",
    "question": "متى تُستدعى __call؟",
    "options": [
      "عند استدعاء أي طريقة عامة موجودة",
      "عند إنشاء كائن جديد",
      "عند استدعاء طريقة كائن غير موجودة أو غير قابلة للوصول",
      "عند مقارنة كائنين"
    ],
    "answer": 2,
    "explanation": "__call تستقبل اسم الطريقة ووسائطها عند استدعاء طريقة غير متاحة على كائن."
  },
  {
    "id": "php-15-006",
    "topic": "Magic methods and late static binding",
    "difficulty": "easy",
    "question": "ما الفرق بين __call و__callStatic؟",
    "options": [
      "الأولى للخصائص، والثانية للطرق",
      "الأولى لطرق الكائن غير المتاحة، والثانية للاستدعاءات الساكنة غير المتاحة",
      "لا فرق بينهما",
      "الثانية تعمل فقط داخل البناء"
    ],
    "answer": 1,
    "explanation": "__callStatic تعالج الاستدعاءات بصيغة Class::method() لطرق غير موجودة أو غير متاحة."
  },
  {
    "id": "php-15-007",
    "topic": "Magic methods and late static binding",
    "difficulty": "medium",
    "question": "أي زوج من الطرق السحرية يعالج isset($obj->x) وunset($obj->x) لخاصية غير متاحة؟",
    "options": [
      "__get و__set فقط",
      "__call و__callStatic",
      "__sleep و__wakeup",
      "__isset و__unset"
    ],
    "answer": 3,
    "explanation": "فحص isset أو empty لخاصية غير متاحة يستدعي __isset، وحذفها بـ unset يستدعي __unset."
  },
  {
    "id": "php-15-008",
    "topic": "Magic methods and late static binding",
    "difficulty": "medium",
    "question": "عند تعريف __serialize و__sleep معاً في صنف، أيهما تستخدمه serialize()؟",
    "options": [
      "__serialize لأن لها الأولوية الحديثة",
      "__sleep دائماً",
      "كلتيهما بالترتيب",
      "لا تستخدم أيّاً منهما"
    ],
    "answer": 0,
    "explanation": "__serialize هي الآلية الحديثة وتتقدم على __sleep عند وجودهما معاً."
  },
  {
    "id": "php-15-009",
    "topic": "Magic methods and late static binding",
    "difficulty": "medium",
    "question": "متى تُستدعى __clone؟",
    "options": [
      "على الكائن الأصلي قبل النسخ فقط",
      "عند إنشاء أي كائن بـ new",
      "على الكائن الجديد بعد إتمام النسخ السطحي بـ clone",
      "عند حذف النسخة"
    ],
    "answer": 2,
    "explanation": "بعد نسخ الخصائص سطحياً، تُستدعى __clone على النسخة لضبط ما يحتاج نسخاً عميقاً."
  },
  {
    "id": "php-15-010",
    "topic": "Magic methods and late static binding",
    "difficulty": "medium",
    "question": "ما وظيفة __debugInfo؟",
    "options": [
      "إخفاء الكائن من كل أدوات التصحيح",
      "التحكم في الخصائص التي يعرضها var_dump للكائن",
      "تحويل الكائن إلى JSON",
      "تسجيل الأخطاء تلقائياً"
    ],
    "answer": 1,
    "explanation": "__debugInfo تعيد مصفوفة تحدد ما يظهر عند تفريغ الكائن بـ var_dump."
  },
  {
    "id": "php-15-011",
    "topic": "Magic methods and late static binding",
    "difficulty": "medium",
    "question": "ما ناتج B::test() مع static::who() في الكود التالي؟",
    "code": "class A {\n    public static function who(): string { return 'A'; }\n    public static function test(): string { return static::who(); }\n}\nclass B extends A {\n    public static function who(): string { return 'B'; }\n}\necho B::test();",
    "options": [
      "A",
      "AB",
      "خطأ لأن test موروثة",
      "B"
    ],
    "answer": 3,
    "explanation": "static:: يستخدم Late Static Binding فيحل إلى الصنف المستدعي فعلياً وهو B."
  },
  {
    "id": "php-15-012",
    "topic": "Magic methods and late static binding",
    "difficulty": "medium",
    "question": "في المثال نفسه لو استُخدم self::who() بدل static::who() داخل A::test، ما الناتج عند B::test()؟",
    "options": [
      "A",
      "B",
      "AB",
      "خطأ"
    ],
    "answer": 0,
    "explanation": "self:: يرتبط بالصنف الذي عُرّفت فيه الطريقة وهو A، لا بالصنف المستدعي."
  },
  {
    "id": "php-15-013",
    "topic": "Magic methods and late static binding",
    "difficulty": "medium",
    "question": "طريقة مصنع في أب تعيد new static. عند استدعائها عبر ابن، ما نوع الكائن المعاد؟",
    "options": [
      "كائن من الأب دائماً",
      "كائن من stdClass",
      "كائن من الصنف الابن المستدعي",
      "لا يمكن إعادة كائن من طريقة ساكنة"
    ],
    "answer": 2,
    "explanation": "new static ينشئ كائناً من الصنف الذي جرى الاستدعاء عبره بفضل Late Static Binding."
  },
  {
    "id": "php-15-014",
    "topic": "Magic methods and late static binding",
    "difficulty": "medium",
    "question": "خاصية public معلنة قيمتها null. هل قراءتها تستدعي __get؟",
    "options": [
      "نعم، لأن null تعني غير موجودة",
      "لا، لأنها موجودة وقابلة للوصول رغم أن قيمتها null",
      "نعم، عند كل قراءة",
      "لا، بل تستدعي __isset"
    ],
    "answer": 1,
    "explanation": "__get للخصائص غير الموجودة أو غير المتاحة؛ الخاصية العامة المعلنة تُقرأ مباشرة."
  },
  {
    "id": "php-15-015",
    "topic": "Magic methods and late static binding",
    "difficulty": "medium",
    "question": "ماذا يحدث عند إسناد قيمة لخاصية public معلنة في صنف يعرّف __set؟",
    "options": [
      "تُستدعى __set دائماً",
      "يُرمى Error",
      "تتحول الخاصية إلى private",
      "يُسند مباشرة دون استدعاء __set"
    ],
    "answer": 3,
    "explanation": "الكتابة إلى خاصية متاحة ومعلنة لا تمر عبر __set."
  },
  {
    "id": "php-15-016",
    "topic": "Magic methods and late static binding",
    "difficulty": "medium",
    "question": "ماذا يحدث إذا أعادت __toString قيمة int بدل string؟",
    "options": [
      "يُرمى TypeError لمخالفة نوع الإرجاع المطلوب",
      "يُحوَّل الرقم تلقائياً إلى نص دون خطأ",
      "يُطبع الرقم مع تحذير فقط",
      "تُتجاهل الطريقة"
    ],
    "answer": 0,
    "explanation": "__toString ملزمة بإعادة string؛ إعادة نوع آخر ترمي TypeError في PHP الحديث."
  },
  {
    "id": "php-15-017",
    "topic": "Magic methods and late static binding",
    "difficulty": "hard",
    "question": "A يعرّف test تستدعي static::who، وB يرث A ويتجاوز who، وC يرث B دون تجاوز. ما ناتج C::test() إذا أعادت نسخة B الحرف B؟",
    "options": [
      "C",
      "A",
      "B",
      "خطأ لأن C لم يتجاوز who"
    ],
    "answer": 2,
    "explanation": "الاستدعاء عبر C يحل static إلى C، وأقرب تنفيذ موروث لـ who هو تنفيذ B."
  },
  {
    "id": "php-15-018",
    "topic": "Magic methods and late static binding",
    "difficulty": "hard",
    "question": "ما ناتج B::name() مع static::NAME في الكود التالي؟",
    "code": "class A {\n    protected const NAME = 'A';\n    public static function name(): string { return static::NAME; }\n}\nclass B extends A { protected const NAME = 'B'; }\necho B::name();",
    "options": [
      "A",
      "B",
      "NAME",
      "خطأ لأن الثابت protected"
    ],
    "answer": 1,
    "explanation": "static::NAME يخضع لـ Late Static Binding فيقرأ ثابت الصنف المستدعي B."
  },
  {
    "id": "php-15-019",
    "topic": "Magic methods and late static binding",
    "difficulty": "hard",
    "question": "داخل __get لخاصية data، كتب المبرمج return $this->data; دون خاصية معلنة بهذا الاسم. ما الخطر؟",
    "options": [
      "تحويل data إلى خاصية ساكنة",
      "إعادة null دائماً بأمان",
      "استدعاء __set بدلاً منها",
      "استدعاء __get لنفسها تكرارياً بلا نهاية"
    ],
    "answer": 3,
    "explanation": "قراءة الخاصية غير المعلنة نفسها داخل __get تعيد تشغيل __get، فيحدث تكرار لا نهائي."
  },
  {
    "id": "php-15-020",
    "topic": "Magic methods and late static binding",
    "difficulty": "hard",
    "question": "صنف يعرّف private function run() و__call، واستُدعي $obj->run() من خارج الصنف. ماذا يحدث؟",
    "code": "class Service {\n    private function run(): string { return 'run'; }\n    public function __call(string $name, array $args): string { return 'call:' . $name; }\n}\necho (new Service())->run();",
    "options": [
      "تُستدعى __call لأن run غير قابلة للوصول من الخارج",
      "تعمل run الخاصة مباشرة",
      "يحدث خطأ قاتل دون أي معالجة",
      "تُستدعى __callStatic"
    ],
    "answer": 0,
    "explanation": "الطريقة الخاصة غير متاحة للنطاق الخارجي، فيُحوَّل الاستدعاء إلى __call إن وُجدت."
  },
  {
    "id": "php-15-021",
    "topic": "Magic methods and late static binding",
    "difficulty": "hard",
    "question": "صنف يعرّف __serialize و__unserialize. ماذا يحدث لبنائه عند unserialize؟",
    "options": [
      "يُستدعى البناء بوسائط فارغة حتماً",
      "يُستدعى البناء قبل __unserialize",
      "لا يُستدعى البناء؛ تتولى __unserialize استعادة الحالة",
      "يُمنع فك التسلسل"
    ],
    "answer": 2,
    "explanation": "فك التسلسل ينشئ الكائن دون بناء، ثم تستعيد __unserialize حالته من البيانات."
  },
  {
    "id": "php-15-022",
    "topic": "Magic methods and late static binding",
    "difficulty": "hard",
    "question": "ما الفرق بين static::class وself::class داخل طريقة موروثة استُدعيت عبر ابن؟",
    "options": [
      "كلتاهما اسم الابن دائماً",
      "الأولى اسم الصنف المستدعي، والثانية اسم الصنف المعرِّف للطريقة",
      "كلتاهما اسم الأب دائماً",
      "الأولى كائن والثانية نص"
    ],
    "answer": 1,
    "explanation": "static::class يخضع للربط المتأخر، بينما self::class ثابت عند صنف التعريف."
  },
  {
    "id": "php-15-023",
    "topic": "Magic methods and late static binding",
    "difficulty": "hard",
    "question": "أي قاعدة صحيحة لتعريف الطرق السحرية مثل __get و__call؟",
    "options": [
      "يجب أن تكون private",
      "يجب أن تكون static",
      "لا يجوز تعريفها في صنف يرث غيره",
      "يجب أن تكون public وغير ساكنة"
    ],
    "answer": 3,
    "explanation": "الطرق السحرية للكائن تُعرَّف public وغير ساكنة، ويستثنى __callStatic فهو public static."
  },
  {
    "id": "php-15-024",
    "topic": "Magic methods and late static binding",
    "difficulty": "hard",
    "question": "طريقة في أب تستدعي static::create()، والابن يتجاوز create كطريقة protected بينما نسخة الأب public. ما المشكلة المحتملة؟",
    "options": [
      "تقليل رؤية create في الابن غير متوافق أصلاً مع تجاوز الطريقة العامة",
      "لا مشكلة لأن static:: يتجاوز الرؤية",
      "تصبح create خاصة بالأب فقط",
      "يُستدعى بناء الابن مرتين"
    ],
    "answer": 0,
    "explanation": "لا يجوز للابن تقليل رؤية طريقة عامة موروثة، سواء استُدعيت بـ static:: أم غيره."
  },
  {
    "id": "php-15-025",
    "topic": "Magic methods and late static binding",
    "difficulty": "hard",
    "question": "ما ناتج get_class(B::make()) مع new static في الكود التالي؟",
    "code": "class A {\n    public static function make(): object { return new static(); }\n}\nclass B extends A {}\necho get_class(B::make());",
    "options": [
      "A",
      "object",
      "B",
      "خطأ لأن make لا تعرف B"
    ],
    "answer": 2,
    "explanation": "new static داخل الطريقة الموروثة ينشئ كائناً من الصنف المستدعي B."
  },
  {
    "id": "php-16-001",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "ما دور كتلة catch بعد try؟",
    "options": [
      "تنفيذ الكود قبل try دائماً",
      "معالجة الاستثناء المرمى من كتلة try إذا طابق نوعه",
      "إعادة تشغيل try تلقائياً",
      "تحويل كل الأخطاء إلى نص"
    ],
    "answer": 1,
    "explanation": "إذا رُمي استثناء داخل try، تنتقل السيطرة إلى أول catch يطابق نوعه."
  },
  {
    "id": "php-16-002",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "ما الصيغة الصحيحة لرمي استثناء عام برسالة؟",
    "options": [
      "throw Exception('خطأ');",
      "raise new Exception('خطأ');",
      "return throw 'خطأ';",
      "throw new Exception('خطأ');"
    ],
    "answer": 3,
    "explanation": "يُرمى كائن الاستثناء بكلمة throw، ويُنشأ الكائن بـ new."
  },
  {
    "id": "php-16-003",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "أي طريقة تعيد رسالة الاستثناء؟",
    "options": [
      "getMessage()",
      "getCode()",
      "getTrace()",
      "getFile()"
    ],
    "answer": 0,
    "explanation": "getMessage تعيد الرسالة التي مُررت عند إنشاء الاستثناء."
  },
  {
    "id": "php-16-004",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "متى تُنفذ كتلة finally؟",
    "options": [
      "فقط عند رمي استثناء",
      "فقط عند نجاح try دون return",
      "سواء انتهت try طبيعياً أم رُمي استثناء أم حدث return",
      "فقط إذا لم توجد catch"
    ],
    "answer": 2,
    "explanation": "finally مخصصة لتنظيف الموارد وتُنفذ في كل مسارات الخروج تقريباً من try/catch."
  },
  {
    "id": "php-16-005",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "عند وجود catch لاستثناء خاص وآخر لاستثناء أعم، ما الترتيب الصحيح؟",
    "code": "try {\n    throw new InvalidArgumentException('bad');\n} catch (InvalidArgumentException $e) {\n    echo 'specific';\n} catch (Exception $e) {\n    echo 'general';\n}",
    "options": [
      "الأعم أولاً ثم الخاص",
      "الخاص أولاً ثم الأعم",
      "الترتيب لا يؤثر أبداً",
      "الأعم فقط ويُحذف الخاص"
    ],
    "answer": 1,
    "explanation": "يُفحص catch بالترتيب، فلو جاء الأعم أولاً لالتقط الخاص أيضاً وجعل اللاحق غير قابل للوصول."
  },
  {
    "id": "php-16-006",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "ما العلاقة بين Exception وError في PHP؟",
    "options": [
      "Error يرث Exception دائماً",
      "Exception يرث Error",
      "لا علاقة بينهما ولا يمكن التقاطهما معاً",
      "كلاهما ينفذ واجهة Throwable"
    ],
    "answer": 3,
    "explanation": "Throwable هي الواجهة الجامعة، وتحتها فرعا Exception وError."
  },
  {
    "id": "php-16-007",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "تمرير نص إلى معامل معلن int في وضع strict_types يرمي عادة أي نوع؟",
    "options": [
      "TypeError",
      "ValueError",
      "ParseError",
      "Exception عام فقط"
    ],
    "answer": 0,
    "explanation": "عدم تطابق نوع الوسيط مع النوع المعلن في الوضع الصارم يرمي TypeError."
  },
  {
    "id": "php-16-008",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ intdiv(1, 0) دون معالجة؟",
    "options": [
      "يُعاد 0",
      "يُعاد null",
      "يُرمى DivisionByZeroError",
      "يُطبع تحذير ويكمل بقيمة 1"
    ],
    "answer": 2,
    "explanation": "القسمة الصحيحة على صفر ترمي DivisionByZeroError وهو من فرع Error."
  },
  {
    "id": "php-16-009",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "ماذا يلتقط catch (Throwable $e)؟",
    "options": [
      "الاستثناءات فقط دون Error",
      "كل الاستثناءات والأخطاء القابلة للرمي من فرعي Exception وError",
      "الأخطاء فقط دون Exception",
      "التحذيرات كلها تلقائياً"
    ],
    "answer": 1,
    "explanation": "لأن Exception وError ينفذان Throwable، فإن التقاطه يشملهما معاً."
  },
  {
    "id": "php-16-010",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "كيف نعرّف استثناءً مخصصاً بسيطاً؟",
    "code": "class InvalidAgeException extends Exception {}\ntry {\n    throw new InvalidAgeException('age');\n} catch (InvalidAgeException $e) {\n    echo $e->getMessage();\n}",
    "options": [
      "class InvalidAgeException implements Exception {}",
      "exception InvalidAgeException {}",
      "class InvalidAgeException extends Throwable {}",
      "class InvalidAgeException extends Exception {}"
    ],
    "answer": 3,
    "explanation": "الاستثناء المخصص يرث Exception أو أحد أبنائها، ولا ينفذ Throwable مباشرة من كود المستخدم."
  },
  {
    "id": "php-16-011",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "ماذا تعيد getPrevious() لاستثناء؟",
    "options": [
      "الاستثناء السابق الذي سبّب هذا الاستثناء إن وُجد",
      "رسالة الاستثناء التالي",
      "آخر سطر نُفذ",
      "كود الخطأ السابق في النظام"
    ],
    "answer": 0,
    "explanation": "تُستخدم سلسلة الاستثناءات لحفظ السبب الأصلي، وتعيده getPrevious أو null إن لم يوجد."
  },
  {
    "id": "php-16-012",
    "topic": "Exceptions and error handling",
    "difficulty": "easy",
    "question": "ماذا يفعل throw $e; داخل catch؟",
    "options": [
      "يلغي الاستثناء نهائياً",
      "ينشئ نسخة جديدة برسالة فارغة",
      "يعيد رمي الاستثناء نفسه إلى مستوى معالجة أعلى",
      "يعيد تنفيذ try من البداية"
    ],
    "answer": 2,
    "explanation": "إعادة الرمي تمرر الاستثناء نفسه إلى catch خارجي أو معالج عام بعد تنفيذ معالجة محلية."
  },
  {
    "id": "php-16-013",
    "topic": "Exceptions and error handling",
    "difficulty": "medium",
    "question": "ما ناتج f() عند وجود return في try وfinally معاً في الكود التالي؟",
    "code": "function f(): string {\n    try { return 'try'; }\n    finally { return 'finally'; }\n}\necho f();",
    "options": [
      "try",
      "finally",
      "نص فارغ",
      "خطأ لأن finally لا تعيد"
    ],
    "answer": 1,
    "explanation": "return داخل finally يتجاوز قيمة الإرجاع المعلقة من try، وهو سلوك يجب تجنبه لالتباسه."
  },
  {
    "id": "php-16-014",
    "topic": "Exceptions and error handling",
    "difficulty": "medium",
    "question": "ماذا يعني catch (InvalidArgumentException | LogicException $e)؟",
    "code": "try {\n    throw new LogicException('logic');\n} catch (InvalidArgumentException | LogicException $e) {\n    echo get_class($e);\n}",
    "options": [
      "التقاط النوعين معاً في اللحظة نفسها",
      "إنشاء استثناء جديد من النوعين",
      "التقاط النوع الأول فقط",
      "التقاط أي من النوعين في الكتلة نفسها"
    ],
    "answer": 3,
    "explanation": "يدعم PHP أنواع الاتحاد في catch لمعالجة عدة أنواع بمعالجة مشتركة."
  },
  {
    "id": "php-16-015",
    "topic": "Exceptions and error handling",
    "difficulty": "medium",
    "question": "ملف مضمّن بـ include يحتوي خطأ صياغة، ويحيط بالتضمين try/catch (ParseError). ماذا يحدث؟",
    "options": [
      "يُرمى ParseError ويمكن التقاطه",
      "ينهار البرنامج دائماً دون إمكانية التقاط",
      "يُتجاهل الملف بصمت",
      "يتحول الخطأ إلى تحذير فقط"
    ],
    "answer": 0,
    "explanation": "أخطاء صياغة الكود المضمّن أو المقيّم تُرمى كـ ParseError قابلة للالتقاط."
  },
  {
    "id": "php-16-016",
    "topic": "Exceptions and error handling",
    "difficulty": "medium",
    "question": "ما وظيفة set_error_handler؟",
    "options": [
      "التقاط الاستثناءات غير المعالجة",
      "إيقاف كل الأخطاء نهائياً",
      "تسجيل دالة مخصصة لمعالجة أخطاء PHP مثل التحذيرات",
      "تحويل Error إلى Exception تلقائياً دون كود"
    ],
    "answer": 2,
    "explanation": "المعالج المخصص يستقبل مستوى الخطأ ورسالته وموضعه، ويمكنه مثلاً تحويله إلى ErrorException."
  },
  {
    "id": "php-16-017",
    "topic": "Exceptions and error handling",
    "difficulty": "medium",
    "question": "في PHP 8، ماذا يفعل عامل @ قبل تعبير يسبب تحذيراً؟",
    "options": [
      "يحوّل التحذير إلى استثناء",
      "يكتم عرض التحذير مؤقتاً مع بقاء إمكانية رصده بمعالج أخطاء",
      "يمنع تنفيذ التعبير",
      "يصلح سبب التحذير"
    ],
    "answer": 1,
    "explanation": "@ يكتم إخراج الخطأ لذلك التعبير، لكنه لا يعالج السبب ولا يوقف التنفيذ."
  },
  {
    "id": "php-16-018",
    "topic": "Exceptions and error handling",
    "difficulty": "medium",
    "question": "كيف نربط استثناءً جديداً بسببه الأصلي عند إنشائه؟",
    "options": [
      "تمرير السبب في الرسالة فقط حتماً",
      "استدعاء setPrevious بعد الرمي",
      "إلحاق السبب بكود الاستثناء",
      "تمرير السبب وسيطاً ثالثاً previous لبناء Exception"
    ],
    "answer": 3,
    "explanation": "بناء Exception يقبل الرسالة والكود ثم الاستثناء السابق previous لبناء السلسلة."
  },
  {
    "id": "php-16-019",
    "topic": "Exceptions and error handling",
    "difficulty": "medium",
    "question": "ما وظيفة set_exception_handler؟",
    "options": [
      "تسجيل معالج أخير للاستثناءات التي لم تلتقطها أي catch",
      "التقاط التحذيرات العادية",
      "إعادة تنفيذ الكود بعد كل استثناء",
      "منع رمي الاستثناءات"
    ],
    "answer": 0,
    "explanation": "المعالج العام يستقبل الاستثناء غير المعالج، وبعده ينتهي التنفيذ عادة."
  },
  {
    "id": "php-16-020",
    "topic": "Exceptions and error handling",
    "difficulty": "medium",
    "question": "استدعاء str_repeat('a', -1) في PHP 8 يرمي أي نوع؟",
    "options": [
      "TypeError",
      "DivisionByZeroError",
      "ValueError",
      "ParseError"
    ],
    "answer": 2,
    "explanation": "النوع صحيح لكن القيمة سالبة غير مقبولة للدالة، فيُرمى ValueError."
  },
  {
    "id": "php-16-021",
    "topic": "Exceptions and error handling",
    "difficulty": "hard",
    "question": "ما ناتج f() عند تغيير $x داخل finally بعد return $x في الكود التالي؟",
    "code": "function f(): int {\n    $x = 1;\n    try { return $x; }\n    finally { $x = 2; }\n}\necho f();",
    "options": [
      "2",
      "1",
      "0",
      "خطأ لأن finally غيّرت $x"
    ],
    "answer": 1,
    "explanation": "قيمة return تُقيّم قبل تنفيذ finally، فتغيير المتغير لاحقاً لا يغير القيمة المعادة."
  },
  {
    "id": "php-16-022",
    "topic": "Exceptions and error handling",
    "difficulty": "hard",
    "question": "catch (Exception $e) يسبق catch (InvalidArgumentException $e). ما أثر ذلك؟",
    "code": "try {\n    throw new InvalidArgumentException('bad');\n} catch (Exception $e) {\n    echo 'general';\n} catch (InvalidArgumentException $e) {\n    echo 'specific';\n}",
    "options": [
      "يعمل الثاني أولاً لأنه أخص",
      "يحدث خطأ صياغة حتماً",
      "يُلتقط الاستثناء في الكتلتين معاً",
      "الثاني غير قابل للوصول لأن الأول يلتقط الابن أيضاً"
    ],
    "answer": 3,
    "explanation": "InvalidArgumentException ابن لـ Exception، فالكتلة الأعم السابقة تلتقطه قبل الوصول إلى الأخص."
  },
  {
    "id": "php-16-023",
    "topic": "Exceptions and error handling",
    "difficulty": "hard",
    "question": "أي تسلسل وراثة صحيح؟",
    "options": [
      "DivisionByZeroError يرث ArithmeticError الذي يرث Error",
      "DivisionByZeroError يرث Exception مباشرة",
      "ArithmeticError يرث TypeError",
      "Error يرث ArithmeticError"
    ],
    "answer": 0,
    "explanation": "أخطاء الحساب فرع من Error، وDivisionByZeroError نوع أخص من ArithmeticError."
  },
  {
    "id": "php-16-024",
    "topic": "Exceptions and error handling",
    "difficulty": "hard",
    "question": "إذا رمت try استثناءً أول ثم رمت finally استثناءً ثانياً، أيهما يصل إلى catch الخارجي؟",
    "options": [
      "الاستثناء الأول دائماً",
      "كلاهما في مصفوفة",
      "الاستثناء الثاني، ويضيع الأول ما لم يُحفظ صراحة",
      "لا يصل أي منهما"
    ],
    "answer": 2,
    "explanation": "استثناء finally يحل محل الاستثناء الجاري انتشارُه، لذلك يجب تجنب الرمي من finally."
  },
  {
    "id": "php-16-025",
    "topic": "Exceptions and error handling",
    "difficulty": "hard",
    "question": "استثناء مخصص يعرّف بناءً يستدعي parent::__construct($message, $code, $previous). ما نوع $previous الصحيح؟",
    "options": [
      "?Exception فقط",
      "?Throwable",
      "string",
      "int"
    ],
    "answer": 1,
    "explanation": "السابق في سلسلة الاستثناءات يقبل أي Throwable، أي Exception أو Error، أو null."
  },
  {
    "id": "php-17-001",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "easy",
    "question": "ما الوظيفة الأساسية لـ PDO في PHP؟",
    "options": [
      "واجهة موحّدة للوصول إلى قواعد بيانات مختلفة",
      "محرك قواعد بيانات مستقل",
      "أداة لإنشاء جداول HTML",
      "مكتبة لتشفير كلمات المرور"
    ],
    "answer": 0,
    "explanation": "PDO أي PHP Data Objects توفر واجهة موحدة للتعامل مع قواعد بيانات متعددة عبر drivers مختلفة."
  },
  {
    "id": "php-17-002",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "easy",
    "question": "ماذا يحتوي DSN عند إنشاء اتصال PDO؟",
    "code": "$dsn = 'mysql:host=localhost;dbname=app;charset=utf8mb4';",
    "options": [
      "اسم المستخدم وكلمة المرور فقط",
      "اسم الـ driver ومعلومات الاتصال مثل host وdbname",
      "نص الاستعلام SQL",
      "أسماء الجداول والأعمدة"
    ],
    "answer": 1,
    "explanation": "DSN يحدد الـ driver وبيانات الاتصال، بينما يُمرَّر اسم المستخدم وكلمة المرور وسيطين منفصلين عادة."
  },
  {
    "id": "php-17-003",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "easy",
    "question": "ما فائدة placeholder مثل ? داخل prepared statement؟",
    "code": "$stmt = $pdo->prepare('SELECT * FROM users WHERE id = ?');",
    "options": [
      "تسريع عرض النتائج في المتصفح",
      "حذف الحاجة إلى قاعدة بيانات",
      "فصل قيمة البيانات عن بنية الاستعلام SQL",
      "تحويل النتيجة إلى JSON"
    ],
    "answer": 2,
    "explanation": "يُرسَل الاستعلام ببنيته أولاً ثم تُربط القيم به، فلا تُفسَّر القيم كجزء من أوامر SQL."
  },
  {
    "id": "php-17-004",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "easy",
    "question": "أي صيغة تمثل named placeholder صحيحاً في PDO؟",
    "options": [
      "$id",
      "{id}",
      "@id",
      ":id"
    ],
    "answer": 3,
    "explanation": "تبدأ named placeholders بنقطتين رأسيتين مثل :id وتُربط بالاسم نفسه عند التنفيذ."
  },
  {
    "id": "php-17-005",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "easy",
    "question": "ما ناتج تنفيذ الكود من حيث ربط القيمة؟",
    "code": "$stmt = $pdo->prepare('SELECT name FROM users WHERE id = :id');\n$stmt->execute(['id' => 5]);",
    "options": [
      "تُربط القيمة 5 بالـ placeholder ‏:id ثم يُنفَّذ الاستعلام",
      "يُنشأ جدول جديد باسم id",
      "تُطبع القيمة 5 مباشرة",
      "يُلغى الاستعلام لأن المفتاح بلا نقطتين"
    ],
    "answer": 0,
    "explanation": "عند تمرير مصفوفة إلى execute يجوز كتابة المفتاح id أو :id، وتُربط القيمة بالـ placeholder المقابل."
  },
  {
    "id": "php-17-006",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "easy",
    "question": "ماذا تُعيد fetch() افتراضياً عند وجود صف تالٍ؟",
    "options": [
      "كل الصفوف دفعة واحدة",
      "صفاً واحداً كمصفوفة تجمع مفاتيح رقمية واسمية",
      "عدد الصفوف فقط",
      "كائن PDOStatement جديداً"
    ],
    "answer": 1,
    "explanation": "fetch() تجلب الصف التالي واحداً، ووضع الجلب الافتراضي FETCH_BOTH يجمع المفاتيح الرقمية والاسمية."
  },
  {
    "id": "php-17-007",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "easy",
    "question": "متى تكون fetchAll() مناسبة؟",
    "options": [
      "عند حذف الاتصال",
      "عند ربط قيمة واحدة",
      "عند جلب كل الصفوف المتبقية في مصفوفة واحدة",
      "عند بدء transaction"
    ],
    "answer": 2,
    "explanation": "fetchAll() تجلب جميع الصفوف المتبقية دفعة واحدة، لذا يناسب النتائج محدودة الحجم."
  },
  {
    "id": "php-17-008",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "easy",
    "question": "ماذا يفعل PDO::FETCH_ASSOC؟",
    "options": [
      "يُعيد كل صف ككائن",
      "يُعيد العمود الأول فقط",
      "يُعيد الصفوف كمفاتيح رقمية فقط",
      "يُعيد كل صف كمصفوفة مفاتيحها أسماء الأعمدة"
    ],
    "answer": 3,
    "explanation": "FETCH_ASSOC يجعل أسماء الأعمدة مفاتيح للمصفوفة دون مفاتيح رقمية مكررة."
  },
  {
    "id": "php-17-009",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "easy",
    "question": "كيف تصل إلى عمود name عند استخدام PDO::FETCH_OBJ؟",
    "code": "$row = $stmt->fetch(PDO::FETCH_OBJ);",
    "options": [
      "$row->name",
      "$row['name']",
      "$row::name",
      "name($row)"
    ],
    "answer": 0,
    "explanation": "FETCH_OBJ يُعيد الصف ككائن stdClass خصائصه هي أسماء الأعمدة."
  },
  {
    "id": "php-17-010",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "easy",
    "question": "لماذا لا يُعتمد على rowCount() لعدّ صفوف SELECT في كل قواعد البيانات؟",
    "options": [
      "لأنه يغلق الاتصال دائماً",
      "لأن سلوكه مع SELECT غير مضمون بين الـ drivers",
      "لأنه يعمل مع JSON فقط",
      "لأنه يحتاج إلى كلمة مرور"
    ],
    "answer": 1,
    "explanation": "rowCount() مضمون أساساً لعمليات التعديل، وقد لا يعطي عدد صفوف SELECT بشكل موثوق في كل driver."
  },
  {
    "id": "php-17-011",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "easy",
    "question": "ما أثر ضبط PDO::ATTR_ERRMODE على PDO::ERRMODE_EXCEPTION؟",
    "code": "$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);",
    "options": [
      "إخفاء كل الأخطاء نهائياً",
      "تحويل الأخطاء إلى تحذيرات HTML",
      "رمي PDOException عند حدوث خطأ في قاعدة البيانات",
      "إعادة تنفيذ الاستعلام تلقائياً"
    ],
    "answer": 2,
    "explanation": "هذا الوضع يجعل أخطاء PDO ترمي استثناءات يمكن التقاطها ومعالجتها بدلاً من فحص كل عملية يدوياً."
  },
  {
    "id": "php-17-012",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "ما الفرق الجوهري بين bindValue() وbindParam()؟",
    "options": [
      "bindValue للقراءة وbindParam للحذف",
      "bindParam تعمل مع JSON فقط",
      "لا فرق إطلاقاً",
      "bindValue تربط القيمة الحالية، وbindParam تربط المتغير بالمرجع"
    ],
    "answer": 3,
    "explanation": "bindParam تحتفظ بمرجع المتغير وتقرأ قيمته وقت execute، بينما bindValue تأخذ القيمة وقت الربط."
  },
  {
    "id": "php-17-013",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "ما القيمة التي سيبحث عنها الاستعلام؟",
    "code": "$id = 1;\n$stmt->bindParam(':id', $id, PDO::PARAM_INT);\n$id = 9;\n$stmt->execute();",
    "options": [
      "9",
      "1",
      "0",
      "null"
    ],
    "answer": 0,
    "explanation": "لأن bindParam تربط المتغير بالمرجع، تُستخدم قيمته الأخيرة 9 عند التنفيذ."
  },
  {
    "id": "php-17-014",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "لماذا قد يلزم PDO::PARAM_INT عند ربط قيمة LIMIT مع بعض الإعدادات؟",
    "options": [
      "لتحويل LIMIT إلى نص JSON",
      "لضمان إرسال القيمة عدداً صحيحاً لا سلسلة مقتبسة",
      "لتشفير قيمة LIMIT",
      "لجعل الاستعلام يعمل دون جدول"
    ],
    "answer": 1,
    "explanation": "بعض قواعد البيانات ترفض LIMIT كسلسلة مقتبسة، وتحديد النوع PARAM_INT يضمن معاملتها كعدد."
  },
  {
    "id": "php-17-015",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "ماذا يعني ضبط PDO::ATTR_EMULATE_PREPARES على false؟",
    "options": [
      "تعطيل prepared statements كلياً",
      "تنفيذ الاستعلام في المتصفح",
      "طلب prepared statements حقيقية من خادم قاعدة البيانات إن دعمها الـ driver",
      "حذف الـ placeholders من الاستعلام"
    ],
    "answer": 2,
    "explanation": "عندها يجهّز الخادم الاستعلام فعلياً بدلاً من محاكاة الربط داخل PDO، متى دعم الـ driver ذلك."
  },
  {
    "id": "php-17-016",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "ما استخدام lastInsertId() بعد عملية INSERT ناجحة؟",
    "options": [
      "معرفة آخر استعلام SELECT",
      "حذف آخر صف",
      "عدّ كل الصفوف",
      "الحصول على معرّف الصف المُدخل أخيراً"
    ],
    "answer": 3,
    "explanation": "lastInsertId() تُعيد معرّف آخر صف أُدخل، وهو مفيد مع أعمدة auto-increment."
  },
  {
    "id": "php-17-017",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "ما التسلسل الصحيح لتنفيذ عمليتين كوحدة واحدة؟",
    "options": [
      "beginTransaction ثم العمليات ثم commit، أو rollBack عند الخطأ",
      "commit ثم beginTransaction ثم العمليات",
      "rollBack ثم commit ثم العمليات",
      "العمليات فقط دون أي ضبط"
    ],
    "answer": 0,
    "explanation": "تبدأ transaction، ثم تُنفَّذ العمليات، فإما تُثبَّت بـ commit أو تُلغى بـ rollBack."
  },
  {
    "id": "php-17-018",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "ماذا تخبرك inTransaction()؟",
    "options": [
      "عدد الجداول المقفلة",
      "هل توجد transaction نشطة حالياً على الاتصال",
      "سرعة الاتصال",
      "عدد الصفوف المعدّلة"
    ],
    "answer": 1,
    "explanation": "تُعيد true إذا كان الاتصال داخل transaction لم تُثبَّت أو تُلغَ بعد، وتفيد قبل rollBack في معالج الأخطاء."
  },
  {
    "id": "php-17-019",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "ما الذي تُعيده fetchColumn() دون وسائط؟",
    "options": [
      "كل أعمدة كل الصفوف",
      "اسم العمود الأول",
      "قيمة العمود الأول من الصف التالي",
      "عدد الأعمدة"
    ],
    "answer": 2,
    "explanation": "fetchColumn() تجلب قيمة عمود واحد من الصف التالي، والافتراضي هو العمود الأول ذو الفهرس 0."
  },
  {
    "id": "php-17-020",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "ماذا يحقق PDO::FETCH_CLASS؟",
    "options": [
      "إنشاء جدول من class",
      "تحويل الاستعلام إلى class",
      "تشفير النتائج",
      "تعبئة خصائص كائن من class محدد بقيم الأعمدة"
    ],
    "answer": 3,
    "explanation": "FETCH_CLASS ينشئ كائناً من الـ class المطلوب ويضع قيم الأعمدة في خصائصه المقابلة."
  },
  {
    "id": "php-17-021",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "ما ميزة تجهيز statement مرة وتنفيذه مرات بقيم مختلفة؟",
    "options": [
      "إعادة استخدام الاستعلام المجهز وتقليل كلفة التحليل المتكرر",
      "إلغاء الحاجة إلى فهارس",
      "منع كل أخطاء SQL",
      "تحويل البيانات إلى ملفات"
    ],
    "answer": 0,
    "explanation": "prepare مرة واحدة ثم execute بقيم مختلفة يعيد استخدام خطة الاستعلام ويبقي القيم منفصلة عن بنيته."
  },
  {
    "id": "php-17-022",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "أي عنصر لا يمكن ربطه بـ placeholder في prepared statement؟",
    "options": [
      "قيمة عددية في WHERE",
      "اسم جدول أو عمود",
      "قيمة نصية في INSERT",
      "قيمة تاريخ في شرط"
    ],
    "answer": 1,
    "explanation": "الـ placeholders تمثل قيم بيانات فقط، لا معرّفات مثل أسماء الجداول والأعمدة؛ هذه تُختار من قائمة مسموحة."
  },
  {
    "id": "php-17-023",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "كيف تُمرَّر قائمة قيم بأمان إلى شرط IN باستخدام PDO؟",
    "options": [
      "ربط المصفوفة كلها بـ placeholder واحد دائماً",
      "دمج القيم في نص SQL مباشرة",
      "إنشاء placeholder مستقل لكل قيمة في القائمة",
      "استخدام علامة استفهام واحدة لكل القائمة"
    ],
    "answer": 2,
    "explanation": "كل قيمة تحتاج placeholder خاصاً بها، فيُبنى عدد علامات الاستفهام بحسب عدد عناصر القائمة."
  },
  {
    "id": "php-17-024",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "medium",
    "question": "ماذا تحتوي errorInfo() في PDO؟",
    "options": [
      "كلمة مرور الاتصال",
      "نص الاستعلام فقط",
      "أسماء الجداول",
      "رمز SQLSTATE ورمز خطأ الـ driver ورسالة الخطأ"
    ],
    "answer": 3,
    "explanation": "errorInfo() تُعيد مصفوفة فيها SQLSTATE ورمز الخطأ الخاص بالـ driver ورسالته."
  },
  {
    "id": "php-17-025",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "hard",
    "question": "ماذا يحدث عند استدعاء beginTransaction() مرة ثانية داخل transaction نشطة في PDO؟",
    "options": [
      "يُرمي PDOException لأن PDO لا يدعم nested transactions حقيقية",
      "تُنشأ transaction فرعية مستقلة تلقائياً",
      "تُلغى الأولى بصمت",
      "تُثبَّت الأولى تلقائياً"
    ],
    "answer": 0,
    "explanation": "PDO لا يدعم التداخل الحقيقي؛ لمحاكاته تُستخدم savepoints عبر أوامر SQL مباشرة."
  },
  {
    "id": "php-17-026",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "hard",
    "question": "ما التصرف السليم عند حدوث deadlock أثناء transaction؟",
    "options": [
      "تجاهل الخطأ ومتابعة العمليات",
      "إلغاء الـ transaction وإعادة محاولتها كاملة عند الاقتضاء",
      "تنفيذ commit فوراً",
      "حذف الجدول المتأثر"
    ],
    "answer": 1,
    "explanation": "الـ deadlock يجهض الـ transaction، والحل المعتاد هو rollBack ثم إعادة تنفيذ الوحدة كاملة بعدد محاولات محدود."
  },
  {
    "id": "php-17-027",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "hard",
    "question": "ما أثر PDO::ATTR_STRINGIFY_FETCHES عند ضبطه على true؟",
    "options": [
      "تحويل أسماء الأعمدة إلى أعداد",
      "تشفير كل القيم",
      "تحويل القيم المجلوبة إلى سلاسل نصية",
      "إلغاء fetchAll"
    ],
    "answer": 2,
    "explanation": "هذا الخيار يجعل PDO يحوّل القيم المجلوبة إلى strings بدلاً من أنواعها الأصلية."
  },
  {
    "id": "php-17-028",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "hard",
    "question": "ما مقايضة استخدام unbuffered queries مع MySQL عبر PDO؟",
    "options": [
      "تُخزَّن كل النتائج في الذاكرة دائماً",
      "تلغي الحاجة إلى الاتصال",
      "تمنع استخدام placeholders",
      "تقلل استهلاك الذاكرة لكنها تشغل الاتصال حتى استهلاك النتائج"
    ],
    "answer": 3,
    "explanation": "النتائج غير المخزنة مؤقتاً تصل تدريجياً وتوفر الذاكرة، لكن لا يمكن تنفيذ استعلام آخر على الاتصال نفسه قبل إنهائها."
  },
  {
    "id": "php-17-029",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "hard",
    "question": "كيف تُربط قيمة NULL صراحة في PDO؟",
    "code": "$stmt->bindValue(':note', null, PDO::PARAM_NULL);",
    "options": [
      "باستخدام PDO::PARAM_NULL مع القيمة null",
      "بتمرير السلسلة 'NULL'",
      "بحذف الـ placeholder من الاستعلام",
      "باستخدام PDO::PARAM_STR دائماً"
    ],
    "answer": 0,
    "explanation": "PARAM_NULL يخبر PDO أن القيمة NULL فعلية لا سلسلة نصية، وهو مهم خاصة في شروط المقارنة والتحديث."
  },
  {
    "id": "php-17-030",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "hard",
    "question": "ماذا تُنتج fetchAll(PDO::FETCH_KEY_PAIR) من استعلام بعمودين؟",
    "options": [
      "مصفوفة كائنات",
      "مصفوفة مفاتيحها قيم العمود الأول وقيمها قيم العمود الثاني",
      "سلسلة JSON",
      "عدد الصفوف فقط"
    ],
    "answer": 1,
    "explanation": "FETCH_KEY_PAIR يبني مصفوفة ارتباطية من عمودين: الأول مفتاح والثاني قيمة."
  },
  {
    "id": "php-17-031",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "hard",
    "question": "ما وظيفة PDO::FETCH_GROUP مع fetchAll()؟",
    "options": [
      "حذف الصفوف المكررة",
      "ترتيب النتائج أبجدياً",
      "تجميع الصفوف تحت مفاتيح هي قيم العمود الأول",
      "تحويل الصفوف إلى كائنات"
    ],
    "answer": 2,
    "explanation": "FETCH_GROUP يجمع الصفوف في مصفوفات فرعية مفهرسة بقيمة العمود الأول."
  },
  {
    "id": "php-17-032",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "hard",
    "question": "ما شرط استخدام scrollable cursor عبر PDO::ATTR_CURSOR؟",
    "options": [
      "يعمل مع كل الـ drivers دون استثناء",
      "يحتاج إلى JSON",
      "يحتاج إلى اتصال دائم",
      "يعتمد على دعم الـ driver وقاعدة البيانات له"
    ],
    "answer": 3,
    "explanation": "التنقل الحر داخل النتائج بـ FETCH_ORI_* يعتمد على دعم الـ driver، وكثير من الـ drivers لا تدعمه."
  },
  {
    "id": "php-17-033",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "hard",
    "question": "ما خطر persistent connections في PDO إذا لم تُدار جيداً؟",
    "options": [
      "بقاء حالة مثل transaction مفتوحة أو إعدادات جلسة لتطلب لاحق",
      "بطء إنشاء الاتصال دائماً",
      "منع استخدام prepared statements",
      "حذف البيانات عند كل طلب"
    ],
    "answer": 0,
    "explanation": "الاتصال الدائم يُعاد استخدامه بين الطلبات، فأي حالة متبقية كـ transaction غير منتهية قد تتسرب للطلب التالي."
  },
  {
    "id": "php-17-034",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "hard",
    "question": "لماذا قد يفشل تكرار named placeholder نفسه مرتين في استعلام واحد مع native prepares في MySQL؟",
    "options": [
      "لأن MySQL لا يعرف WHERE",
      "لأن كل موضع يحتاج placeholder مميزاً عند التجهيز الحقيقي",
      "لأن الأسماء يجب أن تكون أعداداً",
      "لأن الاستعلام يصبح JSON"
    ],
    "answer": 1,
    "explanation": "مع التجهيز الحقيقي لا يُسمح عادة بإعادة استخدام الاسم نفسه؛ يُستخدم اسمان مختلفان بالقيمة نفسها."
  },
  {
    "id": "php-17-035",
    "topic": "PDO, prepared statements and database security",
    "difficulty": "hard",
    "question": "ما فائدة SELECT ... FOR UPDATE داخل transaction؟",
    "options": [
      "تحديث الصفوف دون قراءتها",
      "إنشاء نسخة احتياطية",
      "قفل الصفوف المختارة حتى نهاية الـ transaction لمنع تعارض التعديل",
      "تسريع كل الاستعلامات اللاحقة"
    ],
    "answer": 2,
    "explanation": "FOR UPDATE يقفل الصفوف المقروءة بغرض تعديلها، فيمنع transactions أخرى من تعديلها حتى commit أو rollBack."
  },
  {
    "id": "php-18-001",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "ماذا تفعل json_encode()؟",
    "options": [
      "تحول JSON إلى مصفوفة",
      "تتحقق من كلمة المرور",
      "ترسل HTTP header",
      "تحول قيمة PHP إلى سلسلة JSON"
    ],
    "answer": 3,
    "explanation": "json_encode() تسلسل قيمة PHP مثل مصفوفة أو كائن إلى نص JSON."
  },
  {
    "id": "php-18-002",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "ما ناتج فك ترميز JSON إلى مصفوفة ترابطية في الكود؟",
    "code": "$data = json_decode('{\"name\":\"Sara\"}', true);\necho $data['name'];",
    "options": [
      "Sara",
      "null",
      "خطأ لأن true ممنوعة",
      "{\"name\":\"Sara\"}"
    ],
    "answer": 0,
    "explanation": "الوسيط الثاني true يجعل json_decode تُعيد مصفوفة ارتباطية بدلاً من كائن."
  },
  {
    "id": "php-18-003",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "ماذا تُعيد json_decode() لكائن JSON دون الوسيط الثاني؟",
    "options": [
      "مصفوفة ارتباطية",
      "كائن stdClass",
      "سلسلة نصية",
      "قيمة bool"
    ],
    "answer": 1,
    "explanation": "افتراضياً تتحول كائنات JSON إلى كائنات stdClass في PHP."
  },
  {
    "id": "php-18-004",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "ما فائدة العلم JSON_THROW_ON_ERROR؟",
    "options": [
      "حذف الأخطاء من JSON",
      "تحويل JSON إلى XML",
      "رمي JsonException عند فشل الترميز أو فك الترميز",
      "تسريع الشبكة"
    ],
    "answer": 2,
    "explanation": "بدلاً من فحص json_last_error() يدوياً، يرمي هذا العلم استثناء عند أي خطأ JSON."
  },
  {
    "id": "php-18-005",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "أي header يعلن أن جسم الاستجابة JSON؟",
    "options": [
      "Accept: text/html",
      "Content-Type: text/plain",
      "X-JSON: yes",
      "Content-Type: application/json"
    ],
    "answer": 3,
    "explanation": "Content-Type يصف نوع جسم الاستجابة، وقيمة JSON القياسية هي application/json."
  },
  {
    "id": "php-18-006",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "ماذا تفعل http_response_code(404)؟",
    "options": [
      "تضبط رمز حالة الاستجابة على 404 Not Found",
      "تحذف الصفحة",
      "ترسل 404 بايت",
      "تفتح 404 اتصالاً"
    ],
    "answer": 0,
    "explanation": "http_response_code() تضبط أو تقرأ رمز حالة HTTP للاستجابة الحالية."
  },
  {
    "id": "php-18-007",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "أين تجد طريقة طلب HTTP الحالية مثل GET أو POST؟",
    "options": [
      "$_GET['method'] دائماً",
      "$_SERVER['REQUEST_METHOD']",
      "$_POST['method'] دائماً",
      "header('method')"
    ],
    "answer": 1,
    "explanation": "يضع خادم الويب طريقة الطلب في $_SERVER['REQUEST_METHOD']."
  },
  {
    "id": "php-18-008",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "ما رمز الحالة الأنسب بعد إنشاء مورد جديد بنجاح عبر API؟",
    "options": [
      "200 فقط ولا غيره",
      "204 دائماً",
      "201 Created",
      "301 Moved Permanently"
    ],
    "answer": 2,
    "explanation": "201 Created يعني أن الطلب نجح وأُنشئ مورد جديد، وغالباً يرافقه header ‏Location."
  },
  {
    "id": "php-18-009",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "ما الفرق بين 401 و403؟",
    "options": [
      "لا فرق بينهما",
      "401 للخادم و403 للمتصفح",
      "403 تعني نجاح الطلب",
      "401 غياب مصادقة صالحة، و403 مصادقة موجودة لكن الوصول ممنوع"
    ],
    "answer": 3,
    "explanation": "401 يطلب إثبات الهوية، بينما 403 يعني أن الخادم فهم الطلب لكنه يرفض السماح به."
  },
  {
    "id": "php-18-010",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "أي وصف صحيح لطريقتي GET وPOST؟",
    "options": [
      "GET لجلب البيانات وPOST لإرسال بيانات قد تنشئ أو تعدّل مورداً",
      "GET لحذف البيانات دائماً",
      "POST للقراءة فقط",
      "كلتاهما بلا جسم أبداً"
    ],
    "answer": 0,
    "explanation": "GET مخصصة للاسترجاع الآمن، بينما POST ترسل جسماً قد يغيّر حالة الخادم."
  },
  {
    "id": "php-18-011",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "متى يجب استدعاء header()؟",
    "options": [
      "بعد طباعة كل المحتوى",
      "قبل إرسال أي مخرجات إلى العميل",
      "داخل قاعدة البيانات فقط",
      "بعد إغلاق الاتصال"
    ],
    "answer": 1,
    "explanation": "الـ headers تسبق جسم الاستجابة، فأي مخرجات سابقة قد تمنع إرسالها وتسبب تحذيراً."
  },
  {
    "id": "php-18-012",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "ماذا يفعل JSON_UNESCAPED_UNICODE؟",
    "options": [
      "يحذف الحروف العربية",
      "يشفّر JSON",
      "يبقي حروف Unicode كما هي بدلاً من تسلسلات \\uXXXX",
      "يحول JSON إلى مصفوفة"
    ],
    "answer": 2,
    "explanation": "هذا العلم يمنع تحويل الحروف غير اللاتينية إلى تسلسلات هروب، فيبقى النص العربي مقروءاً."
  },
  {
    "id": "php-18-013",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "easy",
    "question": "لماذا لا يكفي فحص أن json_decode() أعادت null للحكم بفشل فك الترميز؟",
    "options": [
      "لأنها لا تُعيد null أبداً",
      "لأن null تعني نجاحاً دائماً",
      "لأنها تُعيد مصفوفة عند الخطأ",
      "لأن نص JSON الصالح \"null\" يُعيد null أيضاً"
    ],
    "answer": 3,
    "explanation": "القيمة null قد تكون نتيجة صالحة، لذا يُفحص الخطأ بـ json_last_error() أو JSON_THROW_ON_ERROR."
  },
  {
    "id": "php-18-014",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "medium",
    "question": "ماذا يغيّر JSON_UNESCAPED_SLASHES في المخرجات؟",
    "options": [
      "يبقي الشرطة المائلة / دون هروب \\/",
      "يحذف كل الشرطات",
      "يضيف شرطات جديدة",
      "يحوّل الروابط إلى أعداد"
    ],
    "answer": 0,
    "explanation": "افتراضياً تُهرب الشرطة المائلة في JSON، وهذا العلم يبقي الروابط بصورتها الطبيعية."
  },
  {
    "id": "php-18-015",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "medium",
    "question": "ماذا يحدث عند تجاوز عمق التداخل المحدد في json_decode() مع JSON_THROW_ON_ERROR؟",
    "options": [
      "يُحذف العمق الزائد بصمت",
      "يُرمي JsonException",
      "يتحول الناتج إلى XML",
      "تتوقف قاعدة البيانات"
    ],
    "answer": 1,
    "explanation": "وسيط depth يحد أقصى تداخل مسموح، وتجاوزه خطأ يرمي استثناء مع هذا العلم."
  },
  {
    "id": "php-18-016",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "medium",
    "question": "كيف تقرأ جسم طلب JSON خاماً مرسلاً إلى API؟",
    "code": "$raw = file_get_contents('php://input');",
    "options": [
      "من $_GET حصراً",
      "من $_COOKIE",
      "من php://input ثم json_decode()",
      "من header()"
    ],
    "answer": 2,
    "explanation": "جسم JSON لا يملأ $_POST، فيُقرأ الخام من php://input ثم يُفك ترميزه."
  },
  {
    "id": "php-18-017",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "medium",
    "question": "ما الكود الصحيح لإعادة توجيه مؤقتة إلى صفحة أخرى؟",
    "options": [
      "echo 'Location: /login';",
      "header('Redirect: /login');",
      "http_response_code(200);",
      "header('Location: /login', true, 302);"
    ],
    "answer": 3,
    "explanation": "header ‏Location مع رمز 302 يطلب من العميل الانتقال مؤقتاً إلى العنوان الجديد."
  },
  {
    "id": "php-18-018",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "medium",
    "question": "ماذا تخبرك headers_sent()؟",
    "options": [
      "هل أُرسلت headers الاستجابة فعلاً فلا يمكن تعديلها",
      "عدد headers الطلب",
      "عنوان IP للعميل",
      "هل نجح تسجيل الدخول"
    ],
    "answer": 0,
    "explanation": "تُعيد true إذا بدأ إرسال المخرجات، وعندها يفشل أي header() لاحق."
  },
  {
    "id": "php-18-019",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "medium",
    "question": "ما قاعدة الاستجابة 204 No Content؟",
    "options": [
      "يجب أن تحتوي JSON كبيراً",
      "نجاح بلا جسم استجابة",
      "تعني خطأ في الخادم",
      "تتطلب إعادة توجيه"
    ],
    "answer": 1,
    "explanation": "204 تعني نجاح الطلب دون محتوى يُعاد، فلا يُرسل جسم معها."
  },
  {
    "id": "php-18-020",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "medium",
    "question": "ما دور header ‏Accept في طلب العميل؟",
    "options": [
      "إرسال كلمة المرور",
      "تحديد لغة قاعدة البيانات",
      "إعلان أنواع المحتوى التي يقبلها العميل في الاستجابة",
      "حذف ملفات تعريف الارتباط"
    ],
    "answer": 2,
    "explanation": "Accept يتيح التفاوض على المحتوى، فيختار الخادم صيغة يقبلها العميل مثل application/json."
  },
  {
    "id": "php-18-021",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "medium",
    "question": "أي عبارة صحيحة عن idempotency في HTTP؟",
    "options": [
      "POST دائماً idempotent",
      "GET يغيّر الحالة دائماً",
      "PATCH مضمونة الـ idempotency دائماً",
      "PUT idempotent عادة، بينما PATCH ليست مضمونة دائماً"
    ],
    "answer": 3,
    "explanation": "تكرار PUT نفسه يعطي الحالة نفسها، أما PATCH فقد تعتمد على الحالة الحالية فلا تُضمن."
  },
  {
    "id": "php-18-022",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "medium",
    "question": "ما فائدة JSON_BIGINT_AS_STRING في json_decode()؟",
    "options": [
      "الحفاظ على الأعداد الصحيحة الضخمة كنص دون فقدان دقة",
      "تحويل كل الأعداد إلى نصوص",
      "تشفير الأعداد",
      "حذف الأعداد الكبيرة"
    ],
    "answer": 0,
    "explanation": "الأعداد التي تتجاوز نطاق int تتحول افتراضياً إلى float فاقدة الدقة، وهذا العلم يبقيها نصاً."
  },
  {
    "id": "php-18-023",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "medium",
    "question": "كيف يتحكم class في تمثيله عند json_encode()؟",
    "options": [
      "بتنفيذ Iterator فقط",
      "بتنفيذ JsonSerializable وتوفير jsonSerialize()",
      "بتعريف __toString() فقط",
      "باستخدام header خاص"
    ],
    "answer": 1,
    "explanation": "json_encode تستدعي jsonSerialize() للكائنات المنفذة JsonSerializable لتحديد بياناتها الممثلة."
  },
  {
    "id": "php-18-024",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "hard",
    "question": "ماذا يفعل JSON_PRESERVE_ZERO_FRACTION؟",
    "options": [
      "يحذف الكسور",
      "يحوّل الأعداد إلى نصوص",
      "يبقي 1.0 عدداً عشرياً في JSON بدلاً من 1",
      "يضيف أصفاراً لكل الأعداد"
    ],
    "answer": 2,
    "explanation": "دون هذا العلم قد يُرمَّز 1.0 على أنه 1، فيفقد النوع العشري عند فك الترميز."
  },
  {
    "id": "php-18-025",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "hard",
    "question": "ماذا تفعل json_encode() افتراضياً عند وجود UTF-8 غير صالح في سلسلة؟",
    "options": [
      "تصلحه تلقائياً دائماً",
      "ترسل header خطأ",
      "تحوله إلى صورة",
      "تفشل وتُعيد false ما لم يُستخدم علم معالجة مثل JSON_INVALID_UTF8_SUBSTITUTE"
    ],
    "answer": 3,
    "explanation": "JSON يتطلب UTF-8 صالحاً، والعلم SUBSTITUTE يستبدل التسلسلات الفاسدة بحرف الاستبدال بدلاً من الفشل."
  },
  {
    "id": "php-18-026",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "hard",
    "question": "كيف يعمل التخزين المؤقت الشرطي بـ ETag؟",
    "options": [
      "يرسل العميل If-None-Match، فإذا لم يتغير المورد يرد الخادم 304 بلا جسم",
      "يُرسل الخادم كلمة المرور",
      "يُحذف المورد عند كل طلب",
      "يتحول الرد إلى POST"
    ],
    "answer": 0,
    "explanation": "ETag بصمة لنسخة المورد، ومطابقتها تعني أن نسخة العميل حديثة فيكفي رد 304 Not Modified."
  },
  {
    "id": "php-18-027",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "hard",
    "question": "ما طلب CORS preflight ومتى يرسله المتصفح؟",
    "options": [
      "طلب GET بلا headers",
      "طلب OPTIONS تلقائي قبل طلبات cross-origin غير البسيطة للتحقق من السماح",
      "طلب حذف ملفات",
      "طلب تسجيل دخول"
    ],
    "answer": 1,
    "explanation": "قبل طلبات مثل PUT أو headers مخصصة عبر أصل مختلف، يتحقق المتصفح بـ OPTIONS من headers ‏Access-Control-Allow-*."
  },
  {
    "id": "php-18-028",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "hard",
    "question": "لماذا يجب التحقق من قيم مدخلة توضع داخل header مثل Location؟",
    "options": [
      "لمنع بطء قاعدة البيانات",
      "لتحسين SEO",
      "لمنع header injection عبر أحرف CRLF",
      "لتحويلها إلى JSON"
    ],
    "answer": 2,
    "explanation": "قيمة تحتوي أسطراً جديدة قد تحقن headers إضافية أو جسماً مزيفاً، لذا تُنقّى وتُتحقق قبل الإرسال."
  },
  {
    "id": "php-18-029",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "hard",
    "question": "متى يكون 422 أنسب من 400 في API؟",
    "options": [
      "عند انقطاع الشبكة",
      "عند نجاح الإنشاء",
      "عند إعادة التوجيه",
      "عند صحة صيغة الطلب لكن فشل التحقق الدلالي من الحقول"
    ],
    "answer": 3,
    "explanation": "400 لطلب مشوّه الصياغة، بينما 422 Unprocessable Content لبيانات مفهومة لكنها تخالف قواعد التحقق."
  },
  {
    "id": "php-18-030",
    "topic": "JSON, HTTP, APIs and headers",
    "difficulty": "hard",
    "question": "لماذا يُمرَّر false وسيطاً ثانياً إلى header() عند إرسال عدة Set-Cookie؟",
    "options": [
      "لمنع استبدال header السابق من النوع نفسه وإضافة واحد جديد",
      "لإلغاء كل الـ headers",
      "لتشفير ملفات تعريف الارتباط",
      "لجعل الاستجابة 404"
    ],
    "answer": 0,
    "explanation": "الوسيط الثاني replace افتراضياً true فيستبدل السابق، وضبطه false يسمح بتكرار header نفسه."
  },
  {
    "id": "php-19-001",
    "topic": "Composer and modern PHP",
    "difficulty": "easy",
    "question": "ما الوظيفة الأساسية لـ Composer؟",
    "options": [
      "تشغيل خادم ويب",
      "إدارة اعتماديات PHP وتثبيتها وتحديثها",
      "تصميم قواعد البيانات",
      "تحويل PHP إلى JavaScript"
    ],
    "answer": 1,
    "explanation": "Composer يدير مكتبات المشروع واعتمادياتها ويولّد الـ autoloader الخاص بها."
  },
  {
    "id": "php-19-002",
    "topic": "Composer and modern PHP",
    "difficulty": "easy",
    "question": "ما الفرق بين composer.json وcomposer.lock؟",
    "options": [
      "لا فرق بينهما",
      "الأول للصور والثاني للنصوص",
      "الأول يعلن الاعتماديات المطلوبة، والثاني يثبّت الإصدارات الدقيقة المثبتة",
      "الأول يُحذف بعد التثبيت"
    ],
    "answer": 2,
    "explanation": "composer.json يصف متطلبات المشروع، وcomposer.lock يسجل الإصدارات المحلولة بدقة لتثبيت قابل للتكرار."
  },
  {
    "id": "php-19-003",
    "topic": "Composer and modern PHP",
    "difficulty": "easy",
    "question": "أين توضع مكتبة اختبار لا تلزم في بيئة الإنتاج؟",
    "options": [
      "require",
      "autoload",
      "scripts",
      "require-dev"
    ],
    "answer": 3,
    "explanation": "require-dev مخصص لأدوات التطوير والاختبار، ويمكن استبعاده عند التثبيت للإنتاج."
  },
  {
    "id": "php-19-004",
    "topic": "Composer and modern PHP",
    "difficulty": "easy",
    "question": "ما الفرق بين composer install وcomposer update؟",
    "options": [
      "install يثبّت من composer.lock، وupdate يعيد حل الإصدارات ويحدّث الـ lock",
      "install يحذف المشروع",
      "update يثبّت من الـ lock فقط",
      "كلاهما يغيّر كود PHP"
    ],
    "answer": 0,
    "explanation": "install يلتزم بالإصدارات المقفلة، بينما update يبحث عن إصدارات أحدث ضمن القيود ويعيد كتابة الـ lock."
  },
  {
    "id": "php-19-005",
    "topic": "Composer and modern PHP",
    "difficulty": "easy",
    "question": "ماذا يعني إعداد autoload من نوع PSR-4؟",
    "options": [
      "تحميل كل الملفات عند بدء التشغيل",
      "ربط namespace prefix بمجلد بحيث يُشتق مسار الـ class من اسمه",
      "تشفير أسماء الـ classes",
      "حذف الحاجة إلى namespaces"
    ],
    "answer": 1,
    "explanation": "PSR-4 يطابق بادئة namespace مع مجلد أساسي، فيُحمَّل الـ class من مسار يعكس اسمه الكامل."
  },
  {
    "id": "php-19-006",
    "topic": "Composer and modern PHP",
    "difficulty": "easy",
    "question": "أي ملف يُضمَّن لتفعيل autoloading الذي يولّده Composer؟",
    "options": [
      "composer.json",
      "vendor/composer/installed.json",
      "vendor/autoload.php",
      "index.php دائماً"
    ],
    "answer": 2,
    "explanation": "تضمين vendor/autoload.php يسجل الـ autoloader للمكتبات وكود المشروع المعرّف في composer.json."
  },
  {
    "id": "php-19-007",
    "topic": "Composer and modern PHP",
    "difficulty": "easy",
    "question": "ما enum في PHP 8.1؟",
    "options": [
      "نوع مصفوفة جديد",
      "دالة لتشفير النصوص",
      "بديل عن قاعدة البيانات",
      "نوع يعرّف مجموعة ثابتة من الحالات المسماة"
    ],
    "answer": 3,
    "explanation": "enum يمثل مجموعة قيم ثابتة محدودة مثل حالات الطلب، بدلاً من ثوابت مبعثرة أو سلاسل حرة."
  },
  {
    "id": "php-19-008",
    "topic": "Composer and modern PHP",
    "difficulty": "easy",
    "question": "ماذا تعني خاصية readonly في PHP 8.1؟",
    "options": [
      "تُهيَّأ مرة واحدة ثم لا يمكن تعديلها",
      "لا يمكن قراءتها",
      "تُحذف بعد أول قراءة",
      "تتغير تلقائياً كل طلب"
    ],
    "answer": 0,
    "explanation": "readonly تسمح بالتهيئة مرة واحدة فقط، عادة في الـ constructor، ثم تمنع أي تعديل لاحق."
  },
  {
    "id": "php-19-009",
    "topic": "Composer and modern PHP",
    "difficulty": "easy",
    "question": "ما صيغة attribute في PHP 8؟",
    "options": [
      "@Route('/home')",
      "#[Route('/home')]",
      "/* Route */",
      "<Route>"
    ],
    "answer": 1,
    "explanation": "تُكتب attributes بين #[ و ] فوق class أو method أو خاصية لتقديم بيانات وصفية منظمة."
  },
  {
    "id": "php-19-010",
    "topic": "Composer and modern PHP",
    "difficulty": "medium",
    "question": "ماذا يسمح قيد الإصدار ^1.2.3 في Composer؟",
    "options": [
      "الإصدار 1.2.3 فقط",
      "أي إصدار حتى 3.0.0",
      "إصدارات >=1.2.3 وأقل من 2.0.0",
      "إصدارات أقل من 1.2.3"
    ],
    "answer": 2,
    "explanation": "علامة caret تسمح بتحديثات لا تكسر التوافق وفق semantic versioning، أي حتى قبل الإصدار الرئيسي التالي."
  },
  {
    "id": "php-19-011",
    "topic": "Composer and modern PHP",
    "difficulty": "medium",
    "question": "ماذا يسمح قيد الإصدار ~1.2.3 في Composer؟",
    "options": [
      "حتى 2.0.0",
      "أي إصدار إطلاقاً",
      "الإصدار 1.2.3 فقط",
      "إصدارات >=1.2.3 وأقل من 1.3.0"
    ],
    "answer": 3,
    "explanation": "علامة tilde تسمح بتحديثات patch فقط عندما يُحدد الرقم الثالث، فلا تتجاوز 1.3.0."
  },
  {
    "id": "php-19-012",
    "topic": "Composer and modern PHP",
    "difficulty": "medium",
    "question": "متى تحتاج إلى composer dump-autoload؟",
    "options": [
      "بعد تعديل إعدادات autoload في composer.json لإعادة توليد خريطة التحميل",
      "عند حذف قاعدة البيانات",
      "عند تغيير كلمة المرور",
      "قبل كل طلب HTTP"
    ],
    "answer": 0,
    "explanation": "الأمر يعيد توليد ملفات الـ autoloader دون تغيير الاعتماديات، ويلزم بعد تعديل قسم autoload."
  },
  {
    "id": "php-19-013",
    "topic": "Composer and modern PHP",
    "difficulty": "medium",
    "question": "ما فائدة خيار --classmap-authoritative عند التثبيت للإنتاج؟",
    "options": [
      "تحميل المكتبات من الإنترنت",
      "الاعتماد على classmap مولّدة فقط وتسريع البحث عن الـ classes",
      "حذف vendor",
      "تشفير الكود"
    ],
    "answer": 1,
    "explanation": "يجعل الـ autoloader يثق بالخريطة المولّدة دون فحص نظام الملفات، ما يحسّن الأداء في الإنتاج."
  },
  {
    "id": "php-19-014",
    "topic": "Composer and modern PHP",
    "difficulty": "medium",
    "question": "ما backed enum؟",
    "options": [
      "enum بلا حالات",
      "enum يرث class",
      "enum ترتبط كل حالة فيه بقيمة int أو string",
      "enum مخزن في قاعدة بيانات"
    ],
    "answer": 2,
    "explanation": "في backed enum تحمل كل حالة قيمة عددية أو نصية تصلح للحفظ أو الإرسال عبر API."
  },
  {
    "id": "php-19-015",
    "topic": "Composer and modern PHP",
    "difficulty": "medium",
    "question": "ما الفرق بين from() وtryFrom() في backed enum؟",
    "options": [
      "لا فرق بينهما",
      "from تُعيد null وtryFrom ترمي خطأ",
      "كلتاهما تحذفان الحالة",
      "from ترمي ValueError عند قيمة غير صالحة، وtryFrom تُعيد null"
    ],
    "answer": 3,
    "explanation": "tryFrom آمنة للمدخلات الخارجية لأنها تُعيد null بدلاً من رمي استثناء عند قيمة مجهولة."
  },
  {
    "id": "php-19-016",
    "topic": "Composer and modern PHP",
    "difficulty": "medium",
    "question": "ماذا يفعل readonly class في PHP 8.2؟",
    "options": [
      "يجعل كل خصائص الـ class ‏readonly ضمنياً",
      "يمنع إنشاء كائنات منه",
      "يحذف الـ constructor",
      "يجعل كل الـ methods ثابتة"
    ],
    "answer": 0,
    "explanation": "readonly class يطبق readonly على جميع خصائصه المعلنة دفعة واحدة."
  },
  {
    "id": "php-19-017",
    "topic": "Composer and modern PHP",
    "difficulty": "medium",
    "question": "ماذا تنشئ صيغة strlen(...) في PHP 8.1؟",
    "options": [
      "مصفوفة من الأحرف",
      "Closure من الدالة strlen عبر first-class callable syntax",
      "استدعاء فورياً للدالة",
      "ثابتاً جديداً"
    ],
    "answer": 1,
    "explanation": "صيغة (...) بعد اسم الدالة تنشئ Closure تمثلها دون استدعائها فوراً."
  },
  {
    "id": "php-19-018",
    "topic": "Composer and modern PHP",
    "difficulty": "medium",
    "question": "ما فائدة named arguments في استدعاء الدوال؟",
    "options": [
      "إخفاء أسماء الوسائط",
      "تسريع قاعدة البيانات",
      "تمرير الوسائط بأسمائها وتخطي الوسائط الاختيارية ذات القيم الافتراضية",
      "إلغاء أنواع الوسائط"
    ],
    "answer": 2,
    "explanation": "named arguments توضح معنى كل قيمة وتتيح تمرير وسيط اختياري متأخر دون تمرير ما قبله."
  },
  {
    "id": "php-19-019",
    "topic": "Composer and modern PHP",
    "difficulty": "medium",
    "question": "ماذا يعني intersection type مثل Countable&Iterator؟",
    "options": [
      "قيمة من أحد النوعين",
      "مصفوفة من النوعين",
      "نوع نصي جديد",
      "قيمة يجب أن تحقق النوعين معاً"
    ],
    "answer": 3,
    "explanation": "intersection type يشترط أن ينفذ الكائن الواجهتين معاً، بخلاف union type الذي يقبل أحدهما."
  },
  {
    "id": "php-19-020",
    "topic": "Composer and modern PHP",
    "difficulty": "medium",
    "question": "كيف تعمل Fiber أساساً في PHP 8.1؟",
    "options": [
      "تبدأ بـ start وتتوقف عند Fiber::suspend ثم تُستأنف بـ resume",
      "تعمل كخيط نظام مستقل دائماً",
      "تحذف الـ stack",
      "تستبدل قاعدة البيانات"
    ],
    "answer": 0,
    "explanation": "Fibers تتيح إيقاف التنفيذ واستئنافه تعاونياً داخل الطلب نفسه، وهي أساس لبناء async دون خيوط."
  },
  {
    "id": "php-19-021",
    "topic": "Composer and modern PHP",
    "difficulty": "hard",
    "question": "كيف تحصل على قيمة إرجاع Fiber بعد انتهائه؟",
    "options": [
      "من Fiber::suspend()",
      "باستدعاء getReturn() بعد أن يصبح منتهياً",
      "من $_SERVER",
      "بقراءة composer.lock"
    ],
    "answer": 1,
    "explanation": "getReturn() تُعيد قيمة return داخل الـ Fiber، ولا تُستدعى إلا بعد انتهائه وإلا رمت FiberError."
  },
  {
    "id": "php-19-022",
    "topic": "Composer and modern PHP",
    "difficulty": "hard",
    "question": "ما قاعدة تعديل خاصية readonly عند clone الكائن؟",
    "options": [
      "يمكن تعديلها بحرية دائماً",
      "تُحذف عند النسخ",
      "لا يمكن إعادة تهيئتها في النسخة لأنها مهيأة أصلاً، إلا ضمن قيود PHP 8.3 في __clone",
      "تتحول إلى static"
    ],
    "answer": 2,
    "explanation": "النسخة ترث القيمة المهيأة، وPHP 8.3 سمح بإعادة التهيئة داخل __clone فقط لدعم النسخ المعدّل."
  },
  {
    "id": "php-19-023",
    "topic": "Composer and modern PHP",
    "difficulty": "hard",
    "question": "أي عبارة صحيحة عن وراثة enums؟",
    "options": [
      "يمكن أن ترث class عادياً",
      "يمكن أن يرثها class آخر",
      "لا يمكنها تنفيذ أي interface",
      "لا ترث ولا تُورَث، لكنها تستطيع تنفيذ interfaces وتعريف methods"
    ],
    "answer": 3,
    "explanation": "enums مغلقة أمام الوراثة، لكنها تستطيع تنفيذ interfaces وإضافة methods وثوابت."
  },
  {
    "id": "php-19-024",
    "topic": "Composer and modern PHP",
    "difficulty": "hard",
    "question": "كيف تُقرأ attributes برمجياً في PHP؟",
    "options": [
      "عبر Reflection مثل ReflectionClass::getAttributes() ثم newInstance() عند الحاجة",
      "بقراءة التعليقات نصياً",
      "من composer.json",
      "عبر $_GET"
    ],
    "answer": 0,
    "explanation": "Reflection يكشف attributes ووسائطها، وnewInstance() ينشئ كائن الـ attribute فعلياً."
  },
  {
    "id": "php-19-025",
    "topic": "Composer and modern PHP",
    "difficulty": "hard",
    "question": "ما فائدة config.platform.php في composer.json؟",
    "options": [
      "تثبيت PHP على الخادم",
      "حل الاعتماديات كما لو أن إصدار PHP المستهدف هو المحدد",
      "حذف متطلبات PHP",
      "تشغيل الاختبارات"
    ],
    "answer": 1,
    "explanation": "توجيه platform يجعل Composer يحل الاعتماديات وفق إصدار PHP بيئة النشر لا إصدار جهاز التطوير."
  },
  {
    "id": "php-19-026",
    "topic": "Composer and modern PHP",
    "difficulty": "hard",
    "question": "ما الفرق بين autoload من نوع files وPSR-4؟",
    "options": [
      "لا فرق بينهما",
      "files للصور فقط",
      "files يحمّل ملفات محددة دائماً عند بدء الـ autoloader، وPSR-4 يحمّل الـ class عند الحاجة",
      "PSR-4 يحمّل كل شيء دائماً"
    ],
    "answer": 2,
    "explanation": "files مناسب لملفات دوال مساعدة تُحمَّل فوراً، بينما PSR-4 تحميل كسول عند أول استخدام للـ class."
  },
  {
    "id": "php-19-027",
    "topic": "Composer and modern PHP",
    "difficulty": "hard",
    "question": "كيف تختلف match عن switch في المقارنة؟",
    "options": [
      "match تستخدم مقارنة مرنة ==",
      "switch أسرع دائماً",
      "match لا تُعيد قيمة",
      "match تستخدم مقارنة صارمة === وتُعيد قيمة"
    ],
    "answer": 3,
    "explanation": "match تعبير يُعيد نتيجة ويقارن بصرامة دون سقوط بين الحالات كما في switch."
  },
  {
    "id": "php-19-028",
    "topic": "Composer and modern PHP",
    "difficulty": "hard",
    "question": "ماذا يحقق الجمع بين constructor promotion وreadonly؟",
    "options": [
      "تعريف الخاصية وتهيئتها من وسيط الـ constructor وجعلها غير قابلة للتعديل في سطر واحد",
      "حذف الـ constructor",
      "جعل الخاصية static",
      "إخفاء الخاصية عن Reflection"
    ],
    "answer": 0,
    "explanation": "مثل public readonly string $name داخل الـ constructor يعرّف الخاصية ويهيئها ويقفلها بعد التهيئة."
  },
  {
    "id": "php-19-029",
    "topic": "Composer and modern PHP",
    "difficulty": "hard",
    "question": "ماذا يتيح DNF type في PHP 8.2 مثل (A&B)|C؟",
    "options": [
      "دمج قواعد بيانات",
      "الجمع بين intersection وunion في نوع واحد",
      "حذف الأنواع",
      "تحويل الأنواع إلى نصوص"
    ],
    "answer": 1,
    "explanation": "DNF types تسمح بتركيب union وintersection معاً مع أقواس لتوضيح التجميع."
  },
  {
    "id": "php-19-030",
    "topic": "Composer and modern PHP",
    "difficulty": "hard",
    "question": "ما وظيفة composer audit؟",
    "options": [
      "حذف الاعتماديات القديمة",
      "تحديث كل المكتبات",
      "فحص الاعتماديات المثبتة بحثاً عن ثغرات أمنية معروفة",
      "إنشاء composer.lock جديد"
    ],
    "answer": 2,
    "explanation": "composer audit يقارن الإصدارات المثبتة بقاعدة تنبيهات أمنية ويبلغ عن الحزم المصابة."
  },
  {
    "id": "php-20-001",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما هجوم XSS أساساً؟",
    "options": [
      "تخمين كلمة المرور",
      "حذف قاعدة البيانات",
      "إبطاء الخادم",
      "حقن سكربت خبيث يُنفَّذ في متصفح مستخدم آخر"
    ],
    "answer": 3,
    "explanation": "XSS يحدث عندما تصل بيانات غير مُنقّاة إلى صفحة HTML فتُنفَّذ ككود في متصفح الضحية."
  },
  {
    "id": "php-20-002",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما الدفاع الأساسي ضد SQL injection؟",
    "options": [
      "prepared statements مع ربط القيم",
      "إخفاء نموذج البحث",
      "استخدام GET بدلاً من POST",
      "تقصير الاستعلامات"
    ],
    "answer": 0,
    "explanation": "ربط القيم كبيانات منفصلة عن بنية SQL يمنع المدخلات من تغيير منطق الاستعلام."
  },
  {
    "id": "php-20-003",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "لماذا تُستخدم password_hash() بدلاً من md5() لكلمات المرور؟",
    "options": [
      "لأنها أسرع",
      "لأنها مصممة بطيئة مع salt تلقائي لمقاومة التخمين",
      "لأنها قابلة للعكس",
      "لأنها أقصر"
    ],
    "answer": 1,
    "explanation": "password_hash تستخدم خوارزميات بطيئة مخصصة لكلمات المرور مع salt عشوائي لكل كلمة."
  },
  {
    "id": "php-20-004",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "كيف تتحقق من كلمة مرور عند تسجيل الدخول؟",
    "options": [
      "فك تشفير الـ hash المخزن",
      "مقارنة md5 مباشرة",
      "باستخدام password_verify() مقابل الـ hash المخزن",
      "بقراءة ملف تعريف الارتباط"
    ],
    "answer": 2,
    "explanation": "password_verify تقارن كلمة المرور المدخلة بالـ hash بطريقة آمنة دون الحاجة لعكس الـ hash."
  },
  {
    "id": "php-20-005",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما هجوم CSRF؟",
    "options": [
      "سرقة قاعدة البيانات",
      "تشفير الملفات",
      "إغراق الخادم بالطلبات",
      "خداع متصفح مستخدم مسجل لإرسال طلب غير مقصود بصلاحياته"
    ],
    "answer": 3,
    "explanation": "CSRF يستغل إرسال المتصفح لملفات تعريف الارتباط تلقائياً لتنفيذ إجراء لم يقصده المستخدم."
  },
  {
    "id": "php-20-006",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "لماذا تُستخدم random_bytes() لتوليد tokens أمنية؟",
    "options": [
      "لأنها تولّد عشوائية آمنة تشفيرياً لا يمكن توقعها",
      "لأنها أسرع من كل الدوال",
      "لأنها تُعيد أعداداً متسلسلة",
      "لأنها تحفظ الـ token في قاعدة البيانات"
    ],
    "answer": 0,
    "explanation": "random_bytes تستخدم مصدر عشوائية آمناً تشفيرياً، بخلاف rand() القابلة للتوقع."
  },
  {
    "id": "php-20-007",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ماذا يمنع خيار HttpOnly في ملف تعريف ارتباط الجلسة؟",
    "options": [
      "إرساله عبر HTTPS",
      "وصول JavaScript إليه عبر document.cookie",
      "انتهاء صلاحيته",
      "حفظه في المتصفح"
    ],
    "answer": 1,
    "explanation": "HttpOnly يحجب ملف تعريف الارتباط عن JavaScript فيقلل أثر XSS على سرقة الجلسة."
  },
  {
    "id": "php-20-008",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "ما مبدأ allowlist في التحقق من المدخلات؟",
    "options": [
      "قبول كل شيء وحذف الخطر لاحقاً",
      "حظر قائمة سوداء فقط",
      "قبول القيم المطابقة لما هو متوقع ورفض ما عداها",
      "تشفير كل المدخلات"
    ],
    "answer": 2,
    "explanation": "allowlist أأمن من blocklist لأنها تقبل المعروف الصالح فقط وترفض كل ما لم يُتوقع."
  },
  {
    "id": "php-20-009",
    "topic": "Security and best practices",
    "difficulty": "easy",
    "question": "أي قاعدة أساسية في التعامل مع بيانات المستخدم؟",
    "options": [
      "الثقة بها إذا جاءت من نموذج الموقع",
      "الثقة بها بعد تسجيل الدخول",
      "حذفها دائماً",
      "عدم الثقة بها والتحقق منها وترميزها بحسب سياق الإخراج"
    ],
    "answer": 3,
    "explanation": "كل مدخل خارجي غير موثوق؛ يُتحقق منه عند الدخول ويُرمَّز بما يناسب سياق عرضه."
  },
  {
    "id": "php-20-010",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما الاستخدام الصحيح لـ htmlspecialchars() عند عرض اسم مستخدم داخل HTML؟",
    "code": "echo htmlspecialchars($name, ENT_QUOTES, 'UTF-8');",
    "options": [
      "ترميز الأحرف الخاصة بما فيها علامتا الاقتباس وفق ترميز الصفحة",
      "تشفير الاسم في قاعدة البيانات",
      "حذف الاسم",
      "تحويل الاسم إلى JSON"
    ],
    "answer": 0,
    "explanation": "ENT_QUOTES يرمّز علامتي الاقتباس المفردة والمزدوجة، وتحديد UTF-8 يطابق ترميز الصفحة."
  },
  {
    "id": "php-20-011",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "كيف يساعد خيار SameSite في ملفات تعريف الارتباط ضد CSRF؟",
    "options": [
      "يشفّر كلمة المرور",
      "يحدّ من إرسال ملف تعريف الارتباط مع طلبات cross-site",
      "يحذف الجلسة عند كل طلب",
      "يمنع HTTPS"
    ],
    "answer": 1,
    "explanation": "SameSite=Lax أو Strict يقيّد إرسال ملفات تعريف الارتباط من مواقع أخرى فيقلل فرص CSRF."
  },
  {
    "id": "php-20-012",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "لماذا يُستدعى session_regenerate_id(true) بعد تسجيل الدخول؟",
    "options": [
      "لحذف بيانات المستخدم",
      "لتسريع الصفحة",
      "لاستبدال معرّف الجلسة ومنع session fixation",
      "لإنشاء كلمة مرور جديدة"
    ],
    "answer": 2,
    "explanation": "تجديد معرّف الجلسة عند رفع الصلاحية يبطل أي معرّف زرعه مهاجم قبل الدخول."
  },
  {
    "id": "php-20-013",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما وظيفة password_needs_rehash()؟",
    "options": [
      "فك الـ hash",
      "حذف كلمة المرور",
      "توليد token",
      "فحص ما إذا كان الـ hash يحتاج إعادة حساب بخوارزمية أو كلفة أحدث"
    ],
    "answer": 3,
    "explanation": "تتيح ترقية hashes القديمة شفافاً عند تسجيل الدخول الناجح دون إزعاج المستخدم."
  },
  {
    "id": "php-20-014",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "لماذا تُستخدم hash_equals() لمقارنة tokens؟",
    "options": [
      "لأنها تقارن بزمن ثابت فلا تسرب معلومات عبر timing attack",
      "لأنها أسرع دائماً",
      "لأنها تشفّر الـ token",
      "لأنها تتجاهل الفروق"
    ],
    "answer": 0,
    "explanation": "المقارنة العادية تتوقف عند أول اختلاف فيتسرب طول البادئة الصحيحة زمنياً، وhash_equals تتجنب ذلك."
  },
  {
    "id": "php-20-015",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "أي ممارسة آمنة لرفع الملفات؟",
    "options": [
      "الوثوق بامتداد اسم الملف فقط",
      "التحقق من نوع MIME الحقيقي وحفظ الملف باسم عشوائي خارج جذر الويب",
      "تنفيذ الملف المرفوع للتحقق منه",
      "حفظه باسمه الأصلي في مجلد عام"
    ],
    "answer": 1,
    "explanation": "التحقق من المحتوى والاسم العشوائي والتخزين خارج web root يمنع تنفيذ ملف خبيث مرفوع."
  },
  {
    "id": "php-20-016",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "كيف تمنع directory traversal عند قراءة ملف يحدده المستخدم؟",
    "options": [
      "دمج الاسم في المسار مباشرة",
      "استخدام $_GET كما هو",
      "التحقق أن realpath للملف داخل المجلد المسموح",
      "إخفاء رسائل الخطأ فقط"
    ],
    "answer": 2,
    "explanation": "مقارنة المسار الحقيقي بعد حل ../ بالمجلد المسموح تضمن عدم الخروج عنه."
  },
  {
    "id": "php-20-017",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما دفاع أساسي ضد SSRF عند جلب رابط يحدده المستخدم؟",
    "options": [
      "جلب أي رابط دون فحص",
      "إخفاء الرابط في JavaScript",
      "استخدام POST فقط",
      "allowlist للمضيفين المسموحين وحظر العناوين الداخلية"
    ],
    "answer": 3,
    "explanation": "SSRF يجعل الخادم يطلب عناوين داخلية، فتقييد المضيفين وحظر النطاقات الخاصة يقطع الهجوم."
  },
  {
    "id": "php-20-018",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "أي header يحمي من clickjacking؟",
    "options": [
      "X-Frame-Options أو CSP frame-ancestors",
      "Content-Type",
      "Accept-Language",
      "Cache-Control وحده"
    ],
    "answer": 0,
    "explanation": "منع تضمين الصفحة في iframe بمواقع أخرى يوقف خداع المستخدم للنقر على عناصر مخفية."
  },
  {
    "id": "php-20-019",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ما إعداد الأخطاء السليم في بيئة الإنتاج؟",
    "options": [
      "عرض كل التفاصيل للمستخدم",
      "إيقاف display_errors وتسجيل الأخطاء في log آمن",
      "حذف كل السجلات",
      "عرض stack trace في JSON"
    ],
    "answer": 1,
    "explanation": "تفاصيل الأخطاء تسرب بنية النظام للمهاجم، فتُخفى عن المستخدم وتُحفظ في سجلات داخلية."
  },
  {
    "id": "php-20-020",
    "topic": "Security and best practices",
    "difficulty": "medium",
    "question": "ماذا يعني مبدأ least privilege لحساب قاعدة بيانات التطبيق؟",
    "options": [
      "منحه كل الصلاحيات لتسهيل العمل",
      "استخدام حساب root دائماً",
      "منحه فقط الصلاحيات اللازمة لعمله على قاعدته",
      "حذف كلمة مروره"
    ],
    "answer": 2,
    "explanation": "تقييد الصلاحيات يحدّ الضرر إذا اختُرق التطبيق، فلا يستطيع حذف قواعد أو جداول لا يحتاجها."
  },
  {
    "id": "php-20-021",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "أي كود JavaScript يفتح باب DOM XSS إذا احتوى name على HTML خبيث؟",
    "options": [
      "element.textContent = name;",
      "element.setAttribute('title', name);",
      "document.createTextNode(name);",
      "element.innerHTML = name;"
    ],
    "answer": 3,
    "explanation": "innerHTML يفسر السلسلة كـ HTML فينفذ عناصر وسكربتات محقونة، بينما textContent يعرضها نصاً آمناً."
  },
  {
    "id": "php-20-022",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "ما ممارسة قوية لرموز CSRF في النماذج الحساسة؟",
    "options": [
      "token عشوائي لكل جلسة أو نموذج يُتحقق منه على الخادم بمقارنة آمنة",
      "token ثابت لكل المستخدمين",
      "وضع الـ token في URL دائماً",
      "الاعتماد على إخفاء النموذج"
    ],
    "answer": 0,
    "explanation": "token غير قابل للتوقع مرتبط بالجلسة ويُفحص خادمياً يجعل طلب المهاجم المزور بلا token صالح."
  },
  {
    "id": "php-20-023",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "ما ميزة Argon2id عند تمريره إلى password_hash()؟",
    "options": [
      "سرعة قصوى",
      "مقاومة هجمات GPU والذاكرة بكلفة ذاكرة وزمن قابلين للضبط",
      "قابلية عكس الـ hash",
      "حجم hash أصغر دائماً"
    ],
    "answer": 1,
    "explanation": "Argon2id يستهلك ذاكرة كبيرة عمداً فيجعل التخمين المتوازي على GPU مكلفاً جداً."
  },
  {
    "id": "php-20-024",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "كيف يعمل هجوم session fixation؟",
    "options": [
      "تخمين كلمة المرور",
      "حذف ملفات تعريف الارتباط",
      "يزرع المهاجم معرّف جلسة معروفاً ثم يستخدمه بعد دخول الضحية",
      "تشفير الجلسة"
    ],
    "answer": 2,
    "explanation": "إذا لم يُجدَّد معرّف الجلسة بعد الدخول، يستطيع المهاجم استخدام المعرّف الذي زرعه للوصول لحساب الضحية."
  },
  {
    "id": "php-20-025",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "كيف يسمح CSP nonce بتشغيل سكربتات مشروعة مع حظر المحقونة؟",
    "options": [
      "بتشفير كل السكربتات",
      "بحذف JavaScript",
      "بوضع كلمة المرور في الصفحة",
      "بتوليد قيمة عشوائية لكل استجابة توضع في header وفي وسم السكربت المشروع فقط"
    ],
    "answer": 3,
    "explanation": "المهاجم لا يعرف nonce العشوائي للاستجابة، فلا يستطيع وسم سكربته المحقون بقيمة يقبلها المتصفح."
  },
  {
    "id": "php-20-026",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "ما خطر XXE عند تحليل XML من مصدر غير موثوق؟",
    "options": [
      "توسيع external entities قد يقرأ ملفات محلية أو يطلب عناوين داخلية",
      "بطء التحليل فقط",
      "تغيير لون الصفحة",
      "حذف XML"
    ],
    "answer": 0,
    "explanation": "كيانات XML الخارجية قد تسرب ملفات الخادم، لذا تُعطَّل معالجة الكيانات الخارجية للمدخلات غير الموثوقة."
  },
  {
    "id": "php-20-027",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "لماذا يُمنع unserialize() على بيانات من المستخدم؟",
    "options": [
      "لأنه بطيء فقط",
      "لأنه قد ينشئ كائنات تستدعي magic methods خطيرة في object injection",
      "لأنه يحذف البيانات",
      "لأنه يعمل مع JSON فقط"
    ],
    "answer": 1,
    "explanation": "بيانات مسلسلة خبيثة قد تبني كائنات بأي خصائص وتطلق __wakeup أو __unserialize بآثار خطيرة."
  },
  {
    "id": "php-20-028",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "كيف تمنع open redirect في بارامتر next بعد تسجيل الدخول؟",
    "options": [
      "قبول أي URL خارجي",
      "تشفير الرابط",
      "قبول مسارات داخلية نسبية فقط أو allowlist للمضيفين",
      "إخفاء البارامتر"
    ],
    "answer": 2,
    "explanation": "التحقق أن وجهة التوجيه داخلية يمنع استغلال ثقة موقعك لتحويل الضحايا لمواقع تصيد."
  },
  {
    "id": "php-20-029",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "ما فحوص JWT الأساسية على الخادم؟",
    "options": [
      "الوثوق بـ alg من الـ token نفسه دون فحص",
      "قراءة payload فقط",
      "قبول token منتهي الصلاحية",
      "التحقق من التوقيع بخوارزمية متوقعة ومن exp وiss وaud"
    ],
    "answer": 3,
    "explanation": "قبول alg الذي يفرضه المهاجم يفتح alg confusion، ويجب فحص التوقيع والصلاحية والمُصدِر والجمهور."
  },
  {
    "id": "php-20-030",
    "topic": "Security and best practices",
    "difficulty": "hard",
    "question": "ما مشكلة TOCTOU في فحص ملف ثم استخدامه لاحقاً؟",
    "options": [
      "قد يتغير الملف بين لحظة الفحص ولحظة الاستخدام فيُلغى أثر الفحص",
      "الملف يصبح أكبر دائماً",
      "الفحص يحذف الملف",
      "لا توجد مشكلة"
    ],
    "answer": 0,
    "explanation": "سباق بين الفحص والاستخدام قد يستبدل الملف بعد التحقق، والحل عمليات ذرية أو العمل على مقبض مفتوح."
  }
];
