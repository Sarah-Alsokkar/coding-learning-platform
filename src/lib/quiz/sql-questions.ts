// بنك أسئلة SQL — بيانات فقط، منفصلة عن واجهة الاختبار.
// كل سؤال بهدف تعليمي فريد، والإجابة الصحيحة فهرسها في answer قبل أي خلط في الواجهة.

export type SqlDifficulty = "easy" | "medium" | "hard";

export type SqlQuestion = {
  id: string;
  topic: string;
  difficulty: SqlDifficulty;
  question: string;
  code?: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
};

export const sqlQuestions: SqlQuestion[] = [
  {
    "id": "sql-01-001",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "ما المقصود بـ Database (قاعدة البيانات)؟",
    "options": [
      "مجموعة منظمة من البيانات المترابطة تُخزَّن وتُدار لاسترجاعها وتحديثها بكفاءة",
      "ملف نصي واحد لا يحتوي إلا على أرقام",
      "لغة برمجة تُستخدم لبناء واجهات المستخدم",
      "برنامج لكتابة الاستعلامات فقط دون تخزين أي بيانات"
    ],
    "answer": 0,
    "explanation": "Database هي البيانات المنظمة نفسها، بينما البرنامج الذي يديرها هو DBMS، وSQL هي لغة التعامل معها."
  },
  {
    "id": "sql-01-002",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "ما الدور الأساسي لنظام DBMS (Database Management System)؟",
    "options": [
      "حذف البيانات المكررة تلقائياً من كل الجداول دون أي إعداد",
      "تحويل صفحات الويب إلى صور ثابتة",
      "إدارة إنشاء البيانات وتخزينها واسترجاعها وتحديثها وحمايتها والتحكم في الوصول إليها",
      "تنفيذ عمليات المعالج الحسابية بدل نظام التشغيل"
    ],
    "answer": 2,
    "explanation": "DBMS هو الوسيط الذي يدير البيانات ويوفر الاستعلام والأمان والتزامن والاسترداد، وليس مجرد مكان للتخزين."
  },
  {
    "id": "sql-01-003",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "في Relational Model (النموذج العلائقي)، كيف تُمثَّل البيانات أساساً؟",
    "options": [
      "في ملفات صوتية مرتبة زمنياً",
      "في جداول (Relations) مكوّنة من صفوف وأعمدة",
      "في شجرة واحدة لها جذر وفرع واحد فقط",
      "في متغيرات مؤقتة داخل ذاكرة البرنامج فقط"
    ],
    "answer": 1,
    "explanation": "النموذج العلائقي ينظم البيانات في Relations أي جداول، وكل جدول له صفوف تمثل سجلات وأعمدة تمثل خصائص."
  },
  {
    "id": "sql-01-004",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "ماذا يمثل Row (الصف) الواحد داخل جدول Customers؟",
    "options": [
      "قاعدة تمنع تكرار العملاء",
      "نوع بيانات العمود الأول في الجدول",
      "اسم خاصية واحدة مثل الاسم أو البريد",
      "سجلاً واحداً يصف عميلاً واحداً بقيم خصائصه"
    ],
    "answer": 3,
    "explanation": "كل Row هو Tuple يمثل كياناً أو حدثاً واحداً، بينما الأعمدة تصف خصائص هذا الكيان."
  },
  {
    "id": "sql-01-005",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "ماذا يمثل Column (العمود) في جدول Products؟",
    "options": [
      "علاقة بين جدولين مختلفين",
      "خاصية واحدة مشتركة لكل المنتجات مثل السعر أو الاسم",
      "منتجاً واحداً بكل بياناته",
      "عملية حذف منتج من الجدول"
    ],
    "answer": 1,
    "explanation": "Column يمثل Attribute، أي خاصية لها اسم ونوع، وتحتوي قيم هذه الخاصية لكل الصفوف."
  },
  {
    "id": "sql-01-006",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "ما المقصود بـ Domain (مجال القيم) لعمود ما؟",
    "options": [
      "اسم الجدول الذي ينتمي إليه العمود",
      "عدد الصفوف الموجودة حالياً في الجدول",
      "ترتيب ظهور العمود في نتيجة الاستعلام",
      "مجموعة القيم المسموح بها لهذا العمود"
    ],
    "answer": 3,
    "explanation": "Domain يحدد القيم المشروعة للعمود، مثل أعداد موجبة أو مجموعة حالات محددة، فيمنع قيماً خارج النطاق المقصود."
  },
  {
    "id": "sql-01-007",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "ماذا تعني قيمة NULL في عمود ما؟",
    "options": [
      "القيمة مجهولة أو غير متاحة حالياً، وهي ليست صفراً ولا نصاً فارغاً",
      "القيمة نص فارغ طوله صفر حتماً",
      "العمود محذوف من بنية الجدول",
      "القيمة تساوي صفراً دائماً"
    ],
    "answer": 0,
    "explanation": "NULL علامة لغياب قيمة معروفة، لذلك لا تُعامل كصفر أو سلسلة فارغة عند المقارنة والحساب."
  },
  {
    "id": "sql-01-008",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "تُوصف SQL غالباً بأنها لغة Declarative (تصريحية). ماذا يعني ذلك؟",
    "options": [
      "تُنفَّذ التعليمات فيها بترتيب ظهورها الحرفي دائماً",
      "نكتب خطوات الوصول إلى كل صف يدوياً واحدة تلو الأخرى",
      "نصف النتيجة المطلوبة، ويقرر DBMS كيفية تنفيذها داخلياً",
      "لا يمكن استخدامها إلا لتعريف الجداول دون الاستعلام"
    ],
    "answer": 2,
    "explanation": "في SQL نحدد «ماذا نريد» مثل الأعمدة والشروط، ويختار محرك قواعد البيانات خطة التنفيذ المناسبة."
  },
  {
    "id": "sql-01-009",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "أي أمر ينتمي إلى DDL (Data Definition Language)؟",
    "options": [
      "INSERT INTO",
      "UPDATE",
      "CREATE TABLE",
      "DELETE FROM"
    ],
    "answer": 2,
    "explanation": "DDL يعرّف بنية قاعدة البيانات مثل إنشاء الجداول وتعديلها، بينما أوامر إدخال البيانات وتعديلها وحذفها من DML."
  },
  {
    "id": "sql-01-010",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "أي مجموعة أوامر تُستخدم لتعديل البيانات المخزنة نفسها؟",
    "options": [
      "INSERT وUPDATE وDELETE",
      "GRANT وREVOKE فقط",
      "COMMIT وROLLBACK فقط",
      "CREATE وALTER وDROP"
    ],
    "answer": 0,
    "explanation": "INSERT يضيف صفوفاً وUPDATE يعدّلها وDELETE يحذفها، فهي أوامر معالجة البيانات DML، أما CREATE وALTER وDROP فتغيّر البنية."
  },
  {
    "id": "sql-01-011",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "ما المقصود بـ Schema (مخطط قاعدة البيانات)؟",
    "options": [
      "اسم المستخدم الذي اتصل بقاعدة البيانات",
      "الصفوف الحالية المخزنة في جدول واحد فقط",
      "نسخة احتياطية مضغوطة من البيانات",
      "وصف بنية قاعدة البيانات: الجداول والأعمدة والأنواع والقيود والعلاقات"
    ],
    "answer": 3,
    "explanation": "Schema هي تعريف البنية الذي يحدد شكل البيانات المسموح به، بينما الصفوف الفعلية هي حالة البيانات في لحظة معينة."
  },
  {
    "id": "sql-01-012",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "ما معنى Atomicity (الذرّية) في Transaction (المعاملة)؟",
    "options": [
      "تُنفَّذ العمليات بسرعة أكبر من المعتاد",
      "تُنفَّذ كل عمليات المعاملة معاً بنجاح أو تُلغى كلها كأنها لم تحدث",
      "يُسمح بتنفيذ نصف العمليات عند حدوث خطأ",
      "تُخزَّن كل عملية في جدول مستقل"
    ],
    "answer": 1,
    "explanation": "Atomicity تمنع الحالات الجزئية، ففي تحويل مبلغ لا يصح خصمه من حساب دون إضافته إلى الحساب الآخر."
  },
  {
    "id": "sql-01-013",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "جدول Orders يكرر اسم العميل ورقم هاتفه في كل طلب. ما الخطر المباشر لهذا التكرار Redundancy؟",
    "options": [
      "يمنع DBMS إدخال أي طلب جديد",
      "تتحول كل الطلبات إلى طلب واحد",
      "تصبح أسماء الأعمدة أطول تلقائياً",
      "قد تتحدث نسخة من الهاتف وتبقى نسخ أخرى قديمة فتتعارض البيانات"
    ],
    "answer": 3,
    "explanation": "تكرار المعلومة نفسها في أماكن كثيرة يخلق Update Anomaly، إذ يجب تحديث كل النسخ وإلا ظهرت قيم متناقضة."
  },
  {
    "id": "sql-01-014",
    "topic": "Database and relational fundamentals",
    "difficulty": "easy",
    "question": "في تصميم قاعدة بيانات مكتبة، أي عنصر يُعد Entity (كياناً) مناسباً لتمثيله بجدول؟",
    "options": [
      "ترتيب الصفوف على الشاشة",
      "الكتاب، لأنه شيء واقعي نريد تخزين بياناته",
      "لون غلاف كتاب واحد فقط كخاصية منفصلة عن أي كتاب",
      "عملية طباعة تقرير يومي"
    ],
    "answer": 1,
    "explanation": "Entity هو شيء من العالم الحقيقي أو مفهوم نريد تتبع بياناته، وخصائصه تصبح أعمدة في جدوله."
  },
  {
    "id": "sql-01-015",
    "topic": "Database and relational fundamentals",
    "difficulty": "medium",
    "question": "ما الفرق الصحيح بين Database وDBMS؟",
    "options": [
      "Database برنامج، وDBMS ملف بيانات واحد",
      "لا يوجد فرق؛ المصطلحان اسمان للغة SQL",
      "Database هي البيانات المنظمة، وDBMS هو البرنامج الذي يدير تخزينها والوصول إليها",
      "DBMS هو جدول داخل Database مخصص للأسماء فقط"
    ],
    "answer": 2,
    "explanation": "الخلط بينهما شائع: البيانات نفسها شيء، ونظام إدارتها الذي ينفذ الاستعلامات ويحميها شيء آخر."
  },
  {
    "id": "sql-01-016",
    "topic": "Database and relational fundamentals",
    "difficulty": "medium",
    "question": "لماذا يُعد تخزين أرقام هواتف متعددة في خلية واحدة مفصولة بفواصل تصميماً ضعيفاً؟",
    "code": "phones = '0791111111,0792222222,0793333333'",
    "options": [
      "لأن القيمة ليست ذرّية، فيصعب البحث عن رقم واحد والتحقق منه وتحديثه دون معالجة نصية",
      "لأن الفاصلة ممنوعة في كل أنواع البيانات النصية",
      "لأن الخلية الواحدة لا تستطيع احتواء أكثر من رقمين",
      "لأن أرقام الهواتف لا يجوز تخزينها في قاعدة بيانات أصلاً"
    ],
    "answer": 0,
    "explanation": "القيم الذرّية Atomic Values تعني قيمة واحدة في كل خلية، والأرقام المتعددة تُحفظ عادة في جدول مرتبط منفصل."
  },
  {
    "id": "sql-01-017",
    "topic": "Database and relational fundamentals",
    "difficulty": "medium",
    "question": "جدول بلا أي مفتاح يحتوي صفين متطابقين تماماً في كل الأعمدة. ما المشكلة العملية الأهم؟",
    "options": [
      "لا توجد وسيلة موثوقة لتمييز أحد الصفين وتحديثه أو حذفه وحده",
      "يمنع SQL قراءة الجدول نهائياً",
      "يصبح الجدول أسرع دائماً في كل الاستعلامات",
      "يتحول الصفان تلقائياً إلى عمودين"
    ],
    "answer": 0,
    "explanation": "غياب معرّف فريد يجعل الصفين غير قابلين للتمييز، لذلك تحتاج الجداول العملية إلى مفتاح يعرّف كل صف."
  },
  {
    "id": "sql-01-018",
    "topic": "Database and relational fundamentals",
    "difficulty": "medium",
    "question": "استعلام بلا ORDER BY أعاد الصفوف بترتيب معين اليوم. ماذا نستنتج عن ترتيبها غداً؟",
    "options": [
      "سيبقى الترتيب نفسه حتماً لأنه ترتيب الإدخال",
      "ستظهر الصفوف مرتبة أبجدياً تلقائياً",
      "الترتيب غير مضمون وقد يتغير ما لم يُطلب صراحة بـ ORDER BY",
      "ستنعكس الصفوف كل يوم بالتناوب"
    ],
    "answer": 2,
    "explanation": "الجدول العلائقي مجموعة صفوف بلا ترتيب أصيل، والترتيب الوحيد المضمون في النتيجة هو ما يفرضه ORDER BY."
  },
  {
    "id": "sql-01-019",
    "topic": "Database and relational fundamentals",
    "difficulty": "medium",
    "question": "ما المقصود بـ Physical Data Independence (استقلال البيانات الفيزيائي)؟",
    "options": [
      "نسخ قاعدة البيانات إلى جهاز آخر دون أي إعداد",
      "تغيير طريقة التخزين الداخلية أو الفهارس دون الحاجة لتغيير التطبيقات التي تستخدم البيانات",
      "منع كل المستخدمين من الوصول إلى البيانات",
      "حذف البيانات من القرص والاحتفاظ بها في الذاكرة فقط"
    ],
    "answer": 1,
    "explanation": "استقلال البيانات يفصل الاستخدام المنطقي عن التخزين الفيزيائي، فيمكن تحسين التخزين دون كسر التطبيقات."
  },
  {
    "id": "sql-01-020",
    "topic": "Database and relational fundamentals",
    "difficulty": "medium",
    "question": "معاملتان متزامنتان تعدّلان رصيد الحساب نفسه. أي خاصية من ACID تعنى بأن النتيجة تعادل تنفيذاً متسلسلاً سليماً؟",
    "options": [
      "Redundancy (التكرار)",
      "Atomicity (الذرّية)",
      "Durability (الديمومة)",
      "Isolation (العزل)"
    ],
    "answer": 3,
    "explanation": "Isolation تمنع تداخل المعاملات المتزامنة بصورة تفسد النتيجة، بينما Atomicity تعنى الكل أو لا شيء وDurability ببقاء البيانات بعد الالتزام."
  },
  {
    "id": "sql-01-021",
    "topic": "Database and relational fundamentals",
    "difficulty": "medium",
    "question": "عمود salary فيه قيمة NULL لموظف. ما نتيجة المقارنة salary = 0 لهذا الصف في SQL؟",
    "options": [
      "TRUE لأن NULL يساوي صفراً",
      "UNKNOWN، فلا تُعد المقارنة صحيحة ولا خاطئة",
      "FALSE لأن NULL نص فارغ",
      "خطأ يوقف الاستعلام دائماً"
    ],
    "answer": 1,
    "explanation": "أي مقارنة عادية مع NULL تنتج UNKNOWN لأن القيمة مجهولة، ولفحص الغياب نستخدم IS NULL."
  },
  {
    "id": "sql-01-022",
    "topic": "Database and relational fundamentals",
    "difficulty": "hard",
    "question": "مكتبة تملك ثلاث نسخ فيزيائية من الكتاب نفسه، لكل نسخة Barcode وحالة إعارة مختلفة. ما التصميم الأصح؟",
    "options": [
      "تكرار عنوان الكتاب ومؤلفه في كل صف نسخة دون أي ربط",
      "جدول واحد يخلط بيانات العنوان والنسخة والإعارة في صفوف مكررة",
      "صف واحد للكتاب يخزن حالات النسخ الثلاث في خلية واحدة",
      "جدول Books لبيانات العنوان وجدول Copies لكل نسخة فيزيائية مرتبطة بالكتاب"
    ],
    "answer": 3,
    "explanation": "العنوان والنسخة الفيزيائية كيانان مختلفان: بيانات العنوان مشتركة، أما Barcode والحالة فيخصان كل نسخة على حدة."
  },
  {
    "id": "sql-01-023",
    "topic": "Database and relational fundamentals",
    "difficulty": "hard",
    "question": "جدول واحد يدمج بيانات الطلاب والمقررات، وحذف آخر طالب مسجل في مقرر أدى إلى فقدان اسم المقرر ووصفه. ما اسم هذه المشكلة؟",
    "options": [
      "Deletion Anomaly (شذوذ الحذف)",
      "Data Independence (استقلال البيانات)",
      "Atomicity (الذرّية)",
      "Referential Integrity (السلامة المرجعية)"
    ],
    "answer": 0,
    "explanation": "Deletion Anomaly تحدث عندما يضيع وصف كيان لمجرد حذف آخر صف يذكره، وحلها فصل المقررات في جدولها الخاص."
  },
  {
    "id": "sql-01-024",
    "topic": "Database and relational fundamentals",
    "difficulty": "hard",
    "question": "فاتورة لها بنود بكميات وأسعار، والأولوية القصوى هي منع أي تعارض بين المجموع وبنوده. ما القرار الأصح؟",
    "options": [
      "تخزين المجموع وتحديثه يدوياً من التطبيق دون أي قيد",
      "تخزين المجموع في كل بند من بنود الفاتورة",
      "حساب المجموع من البنود عند الحاجة بدل تخزينه قيمة مستقلة قابلة للانحراف عنها",
      "حذف أسعار البنود والاحتفاظ بالمجموع فقط"
    ],
    "answer": 2,
    "explanation": "القيمة المشتقة المخزنة قد تتعارض مع مصدرها عند أي تحديث منسي، وحسابها من البنود يضمن الاتساق ما لم توجد حاجة أداء موثقة."
  },
  {
    "id": "sql-01-025",
    "topic": "Database and relational fundamentals",
    "difficulty": "hard",
    "question": "أي مجموعة خصائص تصف Relation في النموذج العلائقي النظري بصورة صحيحة؟",
    "options": [
      "أعمدة بلا أسماء، وصف واحد فقط في كل جدول",
      "ترتيب ثابت للأعمدة يحدد معنى البيانات دون أسماء",
      "صفوف غير مرتبة، وقيم ذرّية، ولا صفوف مكررة متماثلة",
      "صفوف مرتبة دائماً بترتيب الإدخال، وقوائم داخل الخلايا"
    ],
    "answer": 2,
    "explanation": "Relation نظرياً مجموعة Tuples بلا ترتيب وبلا تكرار، وقيمها ذرّية، ومعنى كل قيمة يأتي من اسم عمودها لا موضعه."
  },
  {
    "id": "sql-02-001",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "أي تعريف ينشئ جدولاً بصورة صحيحة في Standard SQL؟",
    "options": [
      "CREATE TABLE students (id INTEGER, name VARCHAR(50));",
      "CREATE TABLE students id INTEGER, name VARCHAR(50);",
      "CREATE students TABLE (id INTEGER, name VARCHAR(50));",
      "TABLE CREATE students (id INTEGER, name VARCHAR(50));"
    ],
    "answer": 0,
    "explanation": "صيغة الإنشاء هي CREATE TABLE ثم اسم الجدول ثم قائمة الأعمدة وأنواعها بين قوسين."
  },
  {
    "id": "sql-02-002",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "ماذا يعني النوع VARCHAR(50) لعمود name؟",
    "options": [
      "نص طوله 50 حرفاً حتماً في كل صف",
      "عدد صحيح قيمته القصوى 50",
      "50 عموداً نصياً داخل الجدول",
      "نص متغير الطول بحد أقصى 50 حرفاً"
    ],
    "answer": 3,
    "explanation": "VARCHAR يخزن نصاً حتى الحد المذكور دون اشتراط بلوغه، فالرقم حد أقصى للطول لا طول ثابت."
  },
  {
    "id": "sql-02-003",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين CHAR(3) وVARCHAR(3)؟",
    "options": [
      "VARCHAR طوله ثابت دائماً وCHAR متغير",
      "CHAR طوله ثابت ويُستكمل بحشو، وVARCHAR طوله متغير حتى الحد الأقصى",
      "لا فرق بينهما في أي محرك قواعد بيانات",
      "CHAR للأرقام فقط وVARCHAR للنصوص فقط"
    ],
    "answer": 1,
    "explanation": "CHAR مناسب لقيم ثابتة الطول مثل رموز من ثلاث خانات، بينما VARCHAR أوفر لقيم متفاوتة الأطوال كالأسماء."
  },
  {
    "id": "sql-02-004",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "أي نوع هو الأنسب لعمود quantity يمثل عدد وحدات كاملة بلا كسور؟",
    "options": [
      "BOOLEAN",
      "VARCHAR(10)",
      "DATE",
      "INTEGER"
    ],
    "answer": 3,
    "explanation": "الكمية عدد صحيح يُحسب ويُقارن عددياً، فالنوع INTEGER يعبر عن معناها ويمنع قيماً نصية أو كسرية غير مقصودة."
  },
  {
    "id": "sql-02-005",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "لماذا يُفضَّل DECIMAL(10,2) لعمود price بدل FLOAT؟",
    "options": [
      "لأنه يخزن السعر كنص لا يمكن حسابه",
      "لأنه يمثل القيم العشرية بدقة ثابتة مناسبة للمبالغ المالية",
      "لأنه يضيف عملة تلقائياً إلى كل قيمة",
      "لأنه أسرع دائماً في كل العمليات دون استثناء"
    ],
    "answer": 1,
    "explanation": "DECIMAL دقة عشرية مضبوطة بعدد خانات محدد، بينما FLOAT تقريبي قد ينتج فروقاً صغيرة غير مقبولة في المال."
  },
  {
    "id": "sql-02-006",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "ماذا يخزن النوع DATE؟",
    "options": [
      "عدد الثواني منذ بداية اليوم فقط",
      "نصاً حراً بأي صيغة تاريخ يكتبها المستخدم",
      "تاريخاً بسنة وشهر ويوم دون وقت",
      "وقتاً بساعات ودقائق دون تاريخ"
    ],
    "answer": 2,
    "explanation": "DATE مخصص للتاريخ فقط، وإذا احتجنا التاريخ والوقت معاً نستخدم TIMESTAMP."
  },
  {
    "id": "sql-02-007",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "ما القيم التي يمثلها النوع BOOLEAN في Standard SQL؟",
    "options": [
      "TRUE وFALSE، وقد يكون NULL إذا سُمح بغياب القيمة",
      "تواريخ صحيحة وخاطئة",
      "أي عدد صحيح موجب أو سالب",
      "نصوصاً من حرف واحد فقط"
    ],
    "answer": 0,
    "explanation": "BOOLEAN يعبر عن حالة منطقية بثنائية صح/خطأ، وNULL يبقى احتمالاً ثالثاً عند السماح به ليعني غير معروف."
  },
  {
    "id": "sql-02-008",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "ما وظيفة الأمر التالي؟",
    "code": "ALTER TABLE students ADD COLUMN email VARCHAR(100);",
    "options": [
      "إضافة عمود email جديد إلى جدول students القائم",
      "إضافة صف طالب جديد ببريده الإلكتروني",
      "إنشاء جدول جديد اسمه email",
      "حذف عمود email من الجدول"
    ],
    "answer": 0,
    "explanation": "ALTER TABLE يعدّل بنية جدول موجود، وADD COLUMN يضيف عموداً جديداً دون إعادة إنشاء الجدول."
  },
  {
    "id": "sql-02-009",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "ماذا يفعل DROP TABLE products؟",
    "options": [
      "يحذف عموداً واحداً من الجدول",
      "يفرّغ عمود السعر ويبقي بقية البيانات",
      "يحذف الجدول نفسه ببنيته وكل صفوفه",
      "يحذف الصفوف فقط ويبقي بنية الجدول"
    ],
    "answer": 2,
    "explanation": "DROP TABLE يزيل تعريف الجدول وبياناته معاً، بخلاف حذف الصفوف الذي يبقي البنية قائمة."
  },
  {
    "id": "sql-02-010",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "أي اسم يُعد Regular Identifier (معرّفاً عادياً) صالحاً لعمود في Standard SQL؟",
    "options": [
      "student-name",
      "student_name",
      "student name",
      "2student"
    ],
    "answer": 1,
    "explanation": "المعرّف العادي يبدأ بحرف ويتكون من حروف وأرقام وشرطة سفلية، أما المسافة والبدء برقم والشرطة العادية فتحتاج معالجة خاصة أو تسبب خطأ."
  },
  {
    "id": "sql-02-011",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "أي نوع يناسب تخزين مقال طويل جداً داخل قاعدة البيانات؟",
    "options": [
      "CHAR(1)",
      "INTEGER",
      "BOOLEAN",
      "CLOB (CHARACTER LARGE OBJECT)"
    ],
    "answer": 3,
    "explanation": "CLOB مخصص للنصوص الطويلة جداً التي تتجاوز حدود VARCHAR المعتادة، مثل المقالات والمحتوى الوصفي المطوّل."
  },
  {
    "id": "sql-02-012",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "أي نوع يناسب تخزين محتوى ملف صورة كبيانات ثنائية؟",
    "options": [
      "DECIMAL(10,2)",
      "BLOB (BINARY LARGE OBJECT)",
      "DATE",
      "VARCHAR(10)"
    ],
    "answer": 1,
    "explanation": "BLOB يخزن بيانات ثنائية خام كالصور والملفات، بينما الأنواع النصية والعددية لا تعبر عن هذا المحتوى."
  },
  {
    "id": "sql-02-013",
    "topic": "Tables and data types",
    "difficulty": "easy",
    "question": "متى نختار TIMESTAMP بدل DATE لعمود created_at؟",
    "options": [
      "عندما نريد منع إدخال أي قيمة في العمود",
      "عندما نحتاج السنة فقط دون شهر أو يوم",
      "عندما تكون القيمة نصاً وصفياً حراً",
      "عندما نحتاج لحظة الإنشاء بالتاريخ والوقت معاً"
    ],
    "answer": 3,
    "explanation": "TIMESTAMP يحفظ التاريخ والوقت، وهو ما يلزم لمعرفة لحظة إنشاء السجل وترتيب الأحداث زمنياً."
  },
  {
    "id": "sql-02-014",
    "topic": "Tables and data types",
    "difficulty": "medium",
    "question": "عمود من نوع DECIMAL(5,2). ما أكبر قيمة موجبة يمكن أن يمثلها؟",
    "options": [
      "999.99",
      "99.999",
      "99999.00",
      "5.20"
    ],
    "answer": 0,
    "explanation": "في DECIMAL(5,2) مجموع الخانات 5 منها 2 بعد الفاصلة، فيتبقى 3 خانات قبلها وأكبر قيمة 999.99."
  },
  {
    "id": "sql-02-015",
    "topic": "Tables and data types",
    "difficulty": "medium",
    "question": "لماذا يُخزَّن رقم الهاتف عادة في VARCHAR لا في INTEGER؟",
    "options": [
      "لأن VARCHAR يتحقق تلقائياً من صحة رقم الهاتف",
      "لأن أرقام الهواتف تُجمع وتُطرح في التقارير",
      "لأنه قد يبدأ بصفر أو يحتوي + ولا تُجرى عليه عمليات حسابية",
      "لأن INTEGER لا يستطيع تخزين أي أرقام طويلة إطلاقاً"
    ],
    "answer": 2,
    "explanation": "رقم الهاتف معرّف نصي الشكل لا كمية حسابية، فتخزينه عدداً يفقد الصفر البادئ وعلامة + ويمنع رموزاً مشروعة."
  },
  {
    "id": "sql-02-016",
    "topic": "Tables and data types",
    "difficulty": "medium",
    "question": "ما مشكلة استخدام FLOAT أو REAL لتمثيل مبالغ مالية دقيقة؟",
    "options": [
      "يمنعان استخدام المبلغ في أي عملية حسابية",
      "لا يستطيعان تخزين أي قيمة فيها كسر عشري",
      "تمثيلهما تقريبي، فقد تظهر فروق صغيرة عند الجمع والمقارنة",
      "يحوّلان المبلغ إلى تاريخ تلقائياً"
    ],
    "answer": 2,
    "explanation": "الأنواع التقريبية مصممة للقياسات العلمية، أما المال فيحتاج DECIMAL بدقة عشرية مضبوطة حتى لا تتراكم فروق التقريب."
  },
  {
    "id": "sql-02-017",
    "topic": "Tables and data types",
    "difficulty": "medium",
    "question": "وفق Standard SQL، ماذا يحدث عند إدخال نص من 11 حرفاً في عمود VARCHAR(10) دون أي إعداد تساهلي؟",
    "options": [
      "تُرفض القيمة بخطأ لأنها تتجاوز الحد الأقصى المعلن",
      "تُخزَّن كاملة ويتمدد العمود تلقائياً",
      "يُحذف الحرف الأول بصمت وتُخزَّن البقية",
      "تتحول القيمة إلى NULL تلقائياً"
    ],
    "answer": 0,
    "explanation": "الحد في VARCHAR(10) قيد على الطول، وتجاوزه خطأ في السلوك القياسي الصارم، وإن تساهلت بعض المحركات بالاقتطاع فذلك سلوك خاص بها."
  },
  {
    "id": "sql-02-018",
    "topic": "Tables and data types",
    "difficulty": "medium",
    "question": "ماذا يحدث لبيانات عمود عند تنفيذ ALTER TABLE ... DROP COLUMN عليه؟",
    "options": [
      "تنتقل القيم تلقائياً إلى العمود المجاور",
      "يُحذف الصف الأول فقط من الجدول",
      "تبقى القيم مخفية ويمكن إظهارها باستعلام عادي",
      "يُحذف العمود وقيمه في كل الصفوف نهائياً من الجدول"
    ],
    "answer": 3,
    "explanation": "DROP COLUMN يزيل تعريف العمود وبياناته معاً، لذلك هو تغيير بنيوي خطير لا مجرد إخفاء من العرض."
  },
  {
    "id": "sql-02-019",
    "topic": "Tables and data types",
    "difficulty": "medium",
    "question": "أي أمر يعيد تسمية عمود full_name إلى display_name في Standard SQL؟",
    "options": [
      "ALTER COLUMN users full_name display_name;",
      "ALTER TABLE users RENAME COLUMN full_name TO display_name;",
      "UPDATE users SET full_name = display_name;",
      "RENAME users.full_name display_name;"
    ],
    "answer": 1,
    "explanation": "إعادة تسمية عمود تعديل بنيوي يتم بـ ALTER TABLE ... RENAME COLUMN، بينما UPDATE يغيّر قيم الصفوف لا أسماء الأعمدة."
  },
  {
    "id": "sql-02-020",
    "topic": "Tables and data types",
    "difficulty": "medium",
    "question": "جدول منتجات فيه stock_count وunit_price. ما الزوج الأنسب من الأنواع؟",
    "options": [
      "كلاهما VARCHAR لأن الأرقام تُعرض نصاً في الواجهة",
      "stock_count من نوع DATE وunit_price من نوع BOOLEAN",
      "كلاهما BLOB لحمايتهما من التعديل",
      "stock_count من نوع INTEGER وunit_price من نوع DECIMAL"
    ],
    "answer": 3,
    "explanation": "المخزون عدد وحدات صحيح فيناسبه INTEGER، والسعر مبلغ عشري دقيق فيناسبه DECIMAL، واختيار النوع يتبع معنى القيمة وعملياتها."
  },
  {
    "id": "sql-02-021",
    "topic": "Tables and data types",
    "difficulty": "medium",
    "question": "قاعدة بيانات ستخزن أسماء عربية. ما العامل الحاسم لضمان حفظها واسترجاعها سليمة؟",
    "options": [
      "أن يكون نوع العمود INTEGER كبيراً بما يكفي",
      "أن يدعم ترميز قاعدة البيانات والاتصال Unicode مثل UTF-8",
      "أن تُرتَّب الصفوف أبجدياً قبل الإدخال",
      "أن يكون اسم العمود مكتوباً بالعربية"
    ],
    "answer": 1,
    "explanation": "سلامة الحروف العربية تعتمد على Character Set يدعم Unicode في التخزين والاتصال، لا على اسم العمود أو ترتيب الصفوف."
  },
  {
    "id": "sql-02-022",
    "topic": "Tables and data types",
    "difficulty": "hard",
    "question": "منتج له SKU يبدأ بأصفار، وسعر، ولحظة إنشاء، وصورة. ما مجموعة الأنواع الأصح على الترتيب؟",
    "options": [
      "DECIMAL للرمز، وINTEGER للسعر، وBLOB للإنشاء، وTIMESTAMP للصورة",
      "INTEGER للرمز، وFLOAT للسعر، وDATE للإنشاء، وVARCHAR قصير للصورة",
      "VARCHAR للرمز، وDECIMAL للسعر، وTIMESTAMP للإنشاء، وBLOB للصورة",
      "BOOLEAN للرمز، وVARCHAR للسعر، وINTEGER للإنشاء، وDATE للصورة"
    ],
    "answer": 2,
    "explanation": "كل نوع يتبع طبيعة قيمته: الرمز نصي الشكل بأصفار بادئة، والسعر عشري دقيق، والإنشاء لحظة زمنية، والصورة بيانات ثنائية."
  },
  {
    "id": "sql-02-023",
    "topic": "Tables and data types",
    "difficulty": "hard",
    "question": "أين الخطأ في تعريف الجدول التالي؟",
    "code": "CREATE TABLE orders (id INTEGER, total DECIMAL(10,2),);",
    "options": [
      "فاصلة زائدة بعد آخر عمود قبل قوس الإغلاق",
      "استخدام DECIMAL لعمود total",
      "تسمية الجدول orders بصيغة الجمع",
      "وجود عمودين فقط في الجدول"
    ],
    "answer": 0,
    "explanation": "قائمة الأعمدة لا تنتهي بفاصلة، فالفاصلة بعد total تجعل المحرك ينتظر تعريف عمود آخر ثم يصطدم بقوس الإغلاق."
  },
  {
    "id": "sql-02-024",
    "topic": "Tables and data types",
    "difficulty": "hard",
    "question": "عمود من نوع DECIMAL(4,2). ماذا يحدث عند محاولة إدخال القيمة 123.4 وفق السلوك القياسي الصارم؟",
    "options": [
      "تُرفض لأنها تحتاج 3 خانات قبل الفاصلة بينما المتاح خانتان فقط",
      "تُخزَّن 23.40 بعد حذف الرقم الأول بصمت",
      "تتحول إلى 123 لأن الكسور تُهمل دائماً",
      "تُخزَّن كما هي ويتمدد النوع تلقائياً"
    ],
    "answer": 0,
    "explanation": "DECIMAL(4,2) يسمح بخانتين قبل الفاصلة وخانتين بعدها، وقيمة 123.4 تتجاوز سعة الجزء الصحيح فتحدث Overflow."
  },
  {
    "id": "sql-02-025",
    "topic": "Tables and data types",
    "difficulty": "hard",
    "question": "عمود code نصي يحتوي قيماً مثل 'A-102'، وطُلب تغيير نوعه إلى INTEGER. ما النتيجة المتوقعة؟",
    "options": [
      "ينجح لأن تغيير النوع لا يفحص البيانات الموجودة أبداً",
      "ينجح ويحوّل 'A-102' إلى 102 تلقائياً",
      "يفشل التغيير لأن قيماً موجودة لا يمكن تحويلها إلى أعداد صحيحة",
      "ينجح ويحذف كل الصفوف المخالفة بصمت"
    ],
    "answer": 2,
    "explanation": "تغيير نوع عمود مأهول يتطلب تحويل قيمه الحالية، والقيم غير القابلة للتحويل توقف العملية حتى تُنظَّف البيانات أولاً."
  },
  {
    "id": "sql-03-001",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "ما الوظيفة الأساسية لـ Primary Key (المفتاح الأساسي)؟",
    "options": [
      "تسريع كل الاستعلامات مهما كانت شروطها",
      "تعريف كل صف في الجدول تعريفاً فريداً لا يتكرر",
      "تخزين نسخة من بيانات الجداول المرتبطة",
      "منع حذف أي صف من الجدول نهائياً"
    ],
    "answer": 1,
    "explanation": "Primary Key هو معرّف الصف الرسمي، فيضمن أن كل صف قابل للتمييز والوصول إليه بدقة."
  },
  {
    "id": "sql-03-002",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "أي قيدين يفرضهما Primary Key على أعمدته دائماً؟",
    "options": [
      "قيمة افتراضية صفر وطول ثابت",
      "عدم التحديث وعدم الحذف إطلاقاً",
      "الترتيب الأبجدي وعدم قبول الأرقام",
      "عدم التكرار وعدم قبول NULL"
    ],
    "answer": 3,
    "explanation": "المفتاح الأساسي فريد ولا يقبل NULL، لأن صفاً بلا معرّف أو بمعرّف مكرر لا يمكن تمييزه بموثوقية."
  },
  {
    "id": "sql-03-003",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "ماذا يفعل Foreign Key (المفتاح الخارجي) في جدول Orders؟",
    "options": [
      "يفرض ترتيب الطلبات حسب تاريخها",
      "يربط كل طلب بصف موجود في جدول مرجعي مثل Customers عبر قيم مفتاحه",
      "يمنع إدخال أي طلب جديد في الجدول",
      "يحوّل جدول Orders إلى نسخة من Customers"
    ],
    "answer": 1,
    "explanation": "Foreign Key يحمل قيم مفتاح جدول آخر، فيعبّر عن العلاقة ويضمن أن المرجع المذكور موجود فعلاً."
  },
  {
    "id": "sql-03-004",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "ما أثر قيد UNIQUE على عمود email؟",
    "options": [
      "يجب أن يكون البريد هو Primary Key حتماً",
      "يُمنع إدخال أي قيمة في العمود",
      "تُرتَّب الصفوف حسب البريد تلقائياً",
      "لا يمكن أن تتكرر قيمة بريد غير خالية في صفين مختلفين"
    ],
    "answer": 3,
    "explanation": "UNIQUE يفرض فرادة القيم دون أن يجعل العمود بالضرورة المفتاح الأساسي للجدول."
  },
  {
    "id": "sql-03-005",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "ماذا يعني قيد NOT NULL على عمود name؟",
    "options": [
      "كل صف يجب أن يحمل قيمة معروفة في هذا العمود",
      "الاسم يجب أن يكون نصاً فارغاً",
      "العمود لا يظهر في نتائج الاستعلام",
      "لا يجوز أن تتكرر الأسماء في الجدول"
    ],
    "answer": 0,
    "explanation": "NOT NULL يمنع غياب القيمة، فلا يُقبل صف دون اسم، لكنه وحده لا يمنع تكرار الاسم نفسه."
  },
  {
    "id": "sql-03-006",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "ما دور قيد CHECK في تعريف عمود age؟",
    "code": "age INTEGER CHECK (age >= 0)",
    "options": [
      "إخفاء الأعمار السالبة من النتائج فقط",
      "حساب متوسط الأعمار تلقائياً",
      "رفض أي قيمة تخالف الشرط المحدد مثل عمر سالب",
      "جعل العمر مفتاحاً أساسياً للجدول"
    ],
    "answer": 2,
    "explanation": "CHECK يفرض قاعدة صلاحية على القيم المدخلة، فيُرفض ما يجعل الشرط FALSE."
  },
  {
    "id": "sql-03-007",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "متى تُستخدم قيمة DEFAULT لعمود status؟",
    "options": [
      "عند حذف أي صف من الجدول",
      "عند قراءة العمود في استعلام فقط",
      "عند إدخال صف دون تحديد قيمة لهذا العمود",
      "عند تكرار قيمة موجودة في صف آخر"
    ],
    "answer": 2,
    "explanation": "DEFAULT توفر قيمة تلقائية عند إغفال العمود في الإدخال، فلا يحتاج المُدخل لذكرها كل مرة."
  },
  {
    "id": "sql-03-008",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "ما المقصود بـ Composite Key (المفتاح المركب)؟",
    "options": [
      "مفتاح مكوّن من عمودين أو أكثر تعمل معاً كمعرّف واحد",
      "عمود واحد يحتوي قيماً مفصولة بفواصل",
      "مفتاح يتغير نوعه مع كل صف",
      "مفتاح يربط جدولين في قاعدتي بيانات مختلفتين"
    ],
    "answer": 0,
    "explanation": "في المفتاح المركب الفرادة للتركيبة كلها، فقد يتكرر كل عمود وحده لكن لا تتكرر التركيبة."
  },
  {
    "id": "sql-03-009",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "ما المقصود بـ Candidate Key (المفتاح المرشح)؟",
    "options": [
      "مفتاح خارجي لم يُنشأ بعد",
      "عمود مرشح للحذف من الجدول",
      "أي عمود نصي طويل في الجدول",
      "عمود أو مجموعة أعمدة مؤهلة لأن تكون Primary Key لفرادة قيمها وعدم خلوها"
    ],
    "answer": 3,
    "explanation": "Candidate Key يحقق شروط التعريف الفريد، ويُختار واحد منها ليكون Primary Key وتبقى البقية مفاتيح بديلة."
  },
  {
    "id": "sql-03-010",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "ما المقصود بـ Surrogate Key (المفتاح البديل المولّد)؟",
    "options": [
      "مفتاح مأخوذ من رقم هاتف العميل",
      "معرّف مولّد بلا معنى تجاري، وظيفته تعريف الصف فقط مثل رقم تسلسلي",
      "نسخة احتياطية من المفتاح الأساسي",
      "مفتاح يتكون من كل أعمدة الجدول"
    ],
    "answer": 1,
    "explanation": "Surrogate Key قيمة اصطناعية ثابتة لا تحمل معنى من الواقع، فلا تتأثر بتغير بيانات العمل."
  },
  {
    "id": "sql-03-011",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "ماذا تضمن Referential Integrity (السلامة المرجعية)؟",
    "options": [
      "لا يمكن حذف أي جدول من قاعدة البيانات",
      "كل عمود في الجدول فريد القيم",
      "كل الجداول تحتوي عدد الصفوف نفسه",
      "كل قيمة Foreign Key غير خالية تشير إلى صف موجود فعلاً في الجدول المرجعي"
    ],
    "answer": 3,
    "explanation": "السلامة المرجعية تمنع الإشارات المعلقة إلى صفوف غير موجودة، فتبقى العلاقات بين الجداول سليمة."
  },
  {
    "id": "sql-03-012",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "easy",
    "question": "أي مثال يمثل Natural Key (مفتاحاً طبيعياً)؟",
    "options": [
      "طابع زمني لحظة إنشاء السجل",
      "رقم ISBN لتعريف كتاب، لأنه معرّف واقعي موجود خارج قاعدة البيانات",
      "رقم تسلسلي يولّده النظام لكل صف",
      "قيمة عشوائية تُنشأ عند الإدخال"
    ],
    "answer": 1,
    "explanation": "Natural Key مأخوذ من الواقع وله معنى خارج النظام، بخلاف المعرّفات المولّدة داخلياً."
  },
  {
    "id": "sql-03-013",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "medium",
    "question": "متى يكون السماح بـ NULL في عمود Foreign Key قراراً صحيحاً؟",
    "options": [
      "عندما نريد منع إدخال أي صف في الجدول",
      "عندما يكون الجدول المرجعي فارغاً دائماً",
      "عندما تكون العلاقة اختيارية، كموظف لم يُعيَّن له قسم بعد",
      "عندما نريد تكرار المفتاح الأساسي في الجدول المرجعي"
    ],
    "answer": 2,
    "explanation": "NULL في Foreign Key يعني غياب الارتباط حالياً، وهو مشروع عندما لا تكون العلاقة إلزامية لكل صف."
  },
  {
    "id": "sql-03-014",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "medium",
    "question": "ماذا يحدث عند حذف عميل إذا كان Foreign Key في Orders معرّفاً بـ ON DELETE CASCADE؟",
    "options": [
      "تُحذف طلبات هذا العميل تلقائياً معه",
      "تبقى الطلبات وتتحول قيمتها المرجعية إلى NULL",
      "تُنسخ الطلبات إلى جدول العملاء",
      "يُمنع حذف العميل ما دامت له طلبات"
    ],
    "answer": 0,
    "explanation": "CASCADE ينقل أثر الحذف إلى الصفوف التابعة، وهو مناسب فقط عندما لا معنى لبقاء التابع دون أصله."
  },
  {
    "id": "sql-03-015",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "medium",
    "question": "ما شرط عمل ON DELETE SET NULL بصورة صحيحة؟",
    "options": [
      "أن يقبل عمود Foreign Key قيمة NULL، وإلا فشل الحذف",
      "أن تكون كل قيم العمود مكررة",
      "أن يكون العمود Primary Key في جدوله",
      "أن يحتوي الجدول المرجعي صفاً واحداً فقط"
    ],
    "answer": 0,
    "explanation": "SET NULL يفرّغ الإشارة عند حذف الأصل، وهذا مستحيل إذا كان العمود مقيداً بـ NOT NULL."
  },
  {
    "id": "sql-03-016",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "medium",
    "question": "ما فائدة ON UPDATE CASCADE على Foreign Key؟",
    "options": [
      "تحديث كل أعمدة الجدول التابع عند أي تغيير",
      "منع تحديث المفتاح المرجعي نهائياً",
      "إذا تغيرت قيمة المفتاح المرجعي تحدثت الإشارات إليها تلقائياً فلا تنكسر العلاقة",
      "نسخ الصفوف التابعة عند كل تحديث"
    ],
    "answer": 2,
    "explanation": "ON UPDATE CASCADE يبقي الإشارات متزامنة مع المفتاح المرجعي إذا تغيرت قيمته."
  },
  {
    "id": "sql-03-017",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "medium",
    "question": "جدول مرجعي مفتاحه الأساسي مركب من (warehouse_id, product_id). ما شرط Foreign Key المشير إليه؟",
    "options": [
      "يكفي أن توجد القيمتان في صفين مختلفين",
      "أن يضم العمودين معاً بأنواع متوافقة ويطابق تركيبة موجودة كاملة",
      "لا علاقة بين أعمدة المفتاح الخارجي والمفتاح المرجعي",
      "يكفي أن يطابق warehouse_id وحده أي صف"
    ],
    "answer": 1,
    "explanation": "المفتاح المركب يُشار إليه كوحدة واحدة، فالتركيبة كلها يجب أن توجد في صف مرجعي واحد."
  },
  {
    "id": "sql-03-018",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "medium",
    "question": "قيد UNIQUE على الزوج (student_id, course_id) في جدول التسجيل. أي حالة يسمح بها؟",
    "options": [
      "مقرر واحد يقبل طالباً واحداً فقط",
      "تكرار تسجيل الطالب نفسه في المقرر نفسه مرتين",
      "طالب واحد في مقرر واحد فقط في كل الجدول",
      "طالب واحد في مقررات متعددة وطلاب متعددون في مقرر واحد، دون تكرار الزوج نفسه"
    ],
    "answer": 3,
    "explanation": "فرادة الزوج تمنع تكرار التركيبة فقط، ولا تمنع تكرار كل عمود منفرداً في تركيبات مختلفة."
  },
  {
    "id": "sql-03-019",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "medium",
    "question": "عمود salary عليه CHECK (salary > 0) دون NOT NULL. ماذا يحدث عند إدخال NULL؟",
    "options": [
      "يُرفض لأن NULL أصغر من الصفر",
      "يُقبل الصف لأن نتيجة الشرط UNKNOWN وليست FALSE",
      "يتحول NULL إلى صفر ثم يُرفض",
      "يُقبل وتتحول القيمة إلى 1 تلقائياً"
    ],
    "answer": 1,
    "explanation": "CHECK يرفض ما يجعل الشرط FALSE فقط، أما UNKNOWN الناتج عن NULL فيمر ما لم يوجد NOT NULL."
  },
  {
    "id": "sql-03-020",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "medium",
    "question": "جدول Orders فيه طلبات تشير إلى عملاء غير موجودين، ثم حاولنا إضافة Foreign Key. ما النتيجة؟",
    "options": [
      "تنجح الإضافة ويُنشأ عملاء وهميون لكل إشارة",
      "تنجح الإضافة ويُعلَّق القيد عن الصفوف القديمة نهائياً",
      "تنجح الإضافة وتُحذف الطلبات اليتيمة تلقائياً بصمت",
      "تفشل الإضافة حتى تُصحَّح الصفوف اليتيمة أو تُحذف، لأن القيد يجب أن يصدق على البيانات الحالية"
    ],
    "answer": 3,
    "explanation": "إضافة قيد جديد تتحقق من البيانات الموجودة، فوجود إشارات معلقة يمنع إنشاء Foreign Key حتى تُنظَّف."
  },
  {
    "id": "sql-03-021",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "medium",
    "question": "جدول Users فيه id مولّد وemail فريد لكنه قابل للتغيير بطلب المستخدم. ما اختيار المفتاح الأصح؟",
    "options": [
      "id مفتاحاً أساسياً ثابتاً، وemail قيد UNIQUE لأنه معرّف بديل متغير",
      "جعل email وid معاً مفتاحاً مركباً دائماً",
      "email مفتاحاً أساسياً لأنه مفهوم للمستخدمين",
      "لا حاجة لأي قيد فرادة ما دام id موجوداً"
    ],
    "answer": 0,
    "explanation": "المفتاح الأساسي يفضَّل ثابتاً لا يتغير، أما email فيبقى فريداً بقيد UNIQUE دون أن تُبنى عليه العلاقات."
  },
  {
    "id": "sql-03-022",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "medium",
    "question": "عمود status له DEFAULT 'pending' ويقبل NULL. أُدخل صف مع ذكر status صراحة بقيمة NULL. ما القيمة المخزنة؟",
    "options": [
      "'pending' لأن DEFAULT يتغلب على أي إدخال",
      "نص فارغ لأن NULL يُستبدل تلقائياً",
      "NULL، لأن القيمة الافتراضية تعمل عند إغفال العمود لا عند إدخال NULL صراحة",
      "يُرفض الصف لأن DEFAULT يمنع NULL"
    ],
    "answer": 2,
    "explanation": "DEFAULT بديل عن الغياب في جملة الإدخال، أما NULL الصريحة فهي قيمة مقصودة تُخزَّن كما هي إن سُمح بها."
  },
  {
    "id": "sql-03-023",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "medium",
    "question": "عمود manager_id في جدول Employees يشير إلى id في الجدول نفسه. ما اسم هذا النمط وما معناه؟",
    "options": [
      "Natural Key، لأن اسم المدير معروف واقعياً",
      "Candidate Key، لأن كل موظف مرشح للإدارة",
      "Self-Referencing Foreign Key، فكل مدير هو موظف أيضاً في الجدول نفسه",
      "Composite Key، لأن المدير والموظف عمودان"
    ],
    "answer": 2,
    "explanation": "عندما يرتبط الكيان بنفسه كعلاقة الموظف بمديره، يشير Foreign Key إلى جدول الكيان ذاته."
  },
  {
    "id": "sql-03-024",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "hard",
    "question": "فواتير مالية تاريخية مرتبطة بعميل، ويجب ألا تضيع عند محاولة حذفه. ما سلوك الحذف الأنسب؟",
    "options": [
      "RESTRICT أو NO ACTION لمنع حذف العميل ما دامت له فواتير",
      "حذف قيد Foreign Key قبل حذف العميل",
      "ON DELETE CASCADE لحذف الفواتير مع العميل",
      "ON DELETE SET NULL لفصل الفواتير عن صاحبها"
    ],
    "answer": 0,
    "explanation": "السجلات المالية يجب أن تبقى منسوبة لصاحبها، فمنع الحذف يحميها، بينما CASCADE أو SET NULL يدمران أثرها أو نسبها."
  },
  {
    "id": "sql-03-025",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "hard",
    "question": "بنود طلب لا وجود لها دون طلبها، وتُعرَّف برقم البند داخل الطلب. ما تصميم مفتاحها الأصح؟",
    "options": [
      "Primary Key هو line_no وحده لأنه يبدأ من 1 في كل طلب",
      "لا مفتاح أصلاً لأن البنود تابعة للطلب",
      "Primary Key هو اسم المنتج في كل بند",
      "Primary Key مركب من (order_id, line_no) مع Foreign Key إلى Orders"
    ],
    "answer": 3,
    "explanation": "البند كيان ضعيف Weak Entity يُعرَّف داخل نطاق طلبه، فتركيبة رقم الطلب ورقم البند هي معرّفه الفريد."
  },
  {
    "id": "sql-03-026",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "hard",
    "question": "جدول Departments فيه manager_id يشير إلى Employees، وEmployees فيه department_id يشير إلى Departments، وكلاهما NOT NULL. ما المشكلة والحل؟",
    "options": [
      "الحل حذف أحد الجدولين ودمج بياناته في الآخر",
      "دائرة إدخال مغلقة: لا يمكن إدخال أول صف في أي منهما، والحل جعل أحد الارتباطين قابلاً لـ NULL مؤقتاً أو قيوداً قابلة للتأجيل",
      "الحل جعل المفتاحين الأساسيين نصيين بدل الأرقام",
      "لا مشكلة، إذ يُدخل DBMS الصفين معاً تلقائياً دائماً"
    ],
    "answer": 1,
    "explanation": "الاعتماد الدائري مع NOT NULL يمنع البداية، وكسر الدائرة بقيمة خالية مؤقتة أو تأجيل الفحص لنهاية المعاملة يحلها."
  },
  {
    "id": "sql-03-027",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "hard",
    "question": "ما فائدة جعل Foreign Key قابلاً للتأجيل DEFERRABLE داخل Transaction؟",
    "options": [
      "يتحول Foreign Key إلى Primary Key عند الالتزام",
      "يُلغى القيد نهائياً بعد أول معاملة",
      "يُفحص القيد قبل بدء المعاملة فقط",
      "يُؤجَّل فحصه إلى نهاية المعاملة، فيمكن إدخال الصفوف بترتيب مؤقت غير مكتمل ما دامت النتيجة النهائية سليمة"
    ],
    "answer": 3,
    "explanation": "التأجيل يمنح مرونة ترتيب داخل المعاملة مع بقاء السلامة المرجعية شرطاً عند COMMIT."
  },
  {
    "id": "sql-03-028",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "hard",
    "question": "اقترح مصمم جعل رقم هاتف العميل Primary Key لأنه فريد حالياً. ما الاعتراض الأقوى؟",
    "options": [
      "أرقام الهواتف طويلة فلا تصلح أي عمود في جدول",
      "الهاتف قد يتغير أو يُشارك بين أشخاص، فهو غير ثابت ولا مضمون الفرادة مستقبلاً",
      "Primary Key لا يقبل إلا القيم النصية القصيرة جداً",
      "الهاتف لا يمكن فهرسته في أي محرك"
    ],
    "answer": 1,
    "explanation": "المفتاح الأساسي يحتاج ثباتاً وفرادة دائمين، والهاتف خاصية متغيرة قابلة للمشاركة فلا يصلح أساساً للعلاقات."
  },
  {
    "id": "sql-03-029",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "hard",
    "question": "قيد CHECK (start_date < end_date) على جدول حجوزات. ما الذي لا يستطيع هذا القيد ضمانه وحده؟",
    "options": [
      "رفض صف تكون فيه البداية مساوية للنهاية",
      "العمل عند إدخال صف جديد في الجدول",
      "منع تداخل حجزين مختلفين للغرفة نفسها في الفترة نفسها، لأنه يفحص صفاً واحداً فقط",
      "منع تاريخ نهاية يسبق تاريخ البداية في الصف نفسه"
    ],
    "answer": 2,
    "explanation": "CHECK العادي قيد على مستوى الصف، أما منع التداخل بين صفوف مختلفة فيحتاج آلية إضافية بحسب المحرك."
  },
  {
    "id": "sql-03-030",
    "topic": "Primary keys, foreign keys and constraints",
    "difficulty": "hard",
    "question": "ما الفرق الدقيق بين ON DELETE RESTRICT وON DELETE NO ACTION في Standard SQL؟",
    "options": [
      "RESTRICT يفحص فوراً ولا يمكن تأجيله، بينما NO ACTION قد يُؤجَّل فحصه لنهاية المعاملة إن كان القيد قابلاً للتأجيل",
      "لا فرق بينهما في أي ظرف إطلاقاً",
      "RESTRICT يحذف الصفوف التابعة وNO ACTION يبقيها",
      "NO ACTION يحذف الجدول المرجعي كاملاً"
    ],
    "answer": 0,
    "explanation": "كلاهما يمنع حذف أصل له توابع، والفرق في توقيت الفحص وإمكان تأجيله داخل المعاملة."
  },
  {
    "id": "sql-04-001",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "ماذا يعيد الاستعلام التالي؟",
    "code": "SELECT name FROM students;",
    "options": [
      "قيم عمود name من كل صفوف جدول students",
      "أسماء كل الجداول في قاعدة البيانات",
      "صفاً واحداً فقط هو أول طالب دائماً",
      "عدد الطلاب دون أسمائهم"
    ],
    "answer": 0,
    "explanation": "SELECT تحدد الأعمدة المطلوبة وFROM تحدد مصدرها، فيعيد الاستعلام اسم كل طالب في الجدول."
  },
  {
    "id": "sql-04-002",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "ماذا تعني النجمة في SELECT * FROM products؟",
    "options": [
      "ضرب قيم الأعمدة بعضها في بعض",
      "إعادة أول عمود فقط من الجدول",
      "إعادة كل أعمدة الجدول",
      "إعادة الصفوف المكررة فقط"
    ],
    "answer": 2,
    "explanation": "النجمة اختصار لكل الأعمدة، وهي مريحة للاستكشاف لكن ذكر الأعمدة صراحة أوضح في الكود الدائم."
  },
  {
    "id": "sql-04-003",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "ما دور كلمة FROM في جملة SELECT؟",
    "options": [
      "تسمية أعمدة النتيجة بأسماء جديدة",
      "تحديد الجدول أو المصدر الذي تُقرأ منه الصفوف",
      "تحديد ترتيب ظهور الصفوف في النتيجة",
      "تحديد عدد الصفوف المعادة"
    ],
    "answer": 1,
    "explanation": "FROM تعرّف مصدر البيانات، بينما SELECT تحدد ما يظهر من أعمدة وتعبيرات."
  },
  {
    "id": "sql-04-004",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "ما وظيفة DISTINCT في الاستعلام التالي؟",
    "code": "SELECT DISTINCT city FROM customers;",
    "options": [
      "ترتيب المدن أبجدياً",
      "حذف العملاء المكررين من الجدول الأصلي",
      "إعادة أول عميل من كل مدينة بكل بياناته",
      "إزالة الصفوف المكررة من النتيجة فتظهر كل مدينة مرة واحدة"
    ],
    "answer": 3,
    "explanation": "DISTINCT تعمل على نتيجة الاستعلام فتدمج الصفوف المتماثلة، ولا تعدّل البيانات المخزنة."
  },
  {
    "id": "sql-04-005",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "ماذا تفعل AS في SELECT name AS student_name FROM students؟",
    "options": [
      "تغيّر اسم العمود الأصلي في بنية الجدول",
      "تعطي عمود النتيجة اسماً مستعاراً Alias هو student_name",
      "تنسخ قيم name إلى جدول آخر",
      "تنشئ عموداً جديداً دائماً في جدول students"
    ],
    "answer": 1,
    "explanation": "Alias اسم عرض مؤقت لعمود النتيجة، ولا يغيّر بنية الجدول أو اسم عموده الأصلي."
  },
  {
    "id": "sql-04-006",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "هل الاستعلام التالي صحيح في Standard SQL؟",
    "code": "SELECT name student_name FROM students;",
    "options": [
      "نعم، لكنه ينشئ جدولاً جديداً اسمه student_name",
      "لا، لأن AS إلزامية في كل Alias",
      "لا، لأن اسمين متتاليين يعنيان عمودين منفصلين دائماً",
      "نعم، فكلمة AS اختيارية عند تسمية عمود النتيجة"
    ],
    "answer": 3,
    "explanation": "يمكن كتابة Alias مباشرة بعد العمود دون AS، وإن كانت كتابتها أوضح للقارئ."
  },
  {
    "id": "sql-04-007",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "في الاستعلام التالي، ما دور الحرف s؟",
    "code": "SELECT s.name FROM students AS s;",
    "options": [
      "Alias لجدول students يُستخدم لتأهيل أسماء أعمدته",
      "اسم عمود جديد في جدول students",
      "شرط لتصفية الصفوف التي تبدأ بحرف s",
      "اختصار لكلمة SELECT نفسها"
    ],
    "answer": 0,
    "explanation": "Table Alias اسم قصير مؤقت للجدول داخل الاستعلام، فتُكتب s.name لتوضيح مصدر العمود."
  },
  {
    "id": "sql-04-008",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "متى يصبح تأهيل العمود باسم جدوله مثل students.id ضرورياً عملياً؟",
    "options": [
      "عندما نستخدم DISTINCT في الاستعلام",
      "عندما يكون اسم العمود قصيراً",
      "عندما يحتوي الاستعلام أكثر من مصدر فيه عمود بالاسم نفسه فيلزم تمييز المقصود",
      "عندما يكون الجدول فارغاً من الصفوف"
    ],
    "answer": 2,
    "explanation": "التأهيل Qualified Name يزيل الغموض بين أعمدة متماثلة الاسم من مصادر مختلفة."
  },
  {
    "id": "sql-04-009",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "ماذا يحسب التعبير التالي في قائمة SELECT؟",
    "code": "SELECT price * quantity AS total FROM order_items;",
    "options": [
      "عدد البنود التي سعرها أكبر من كميتها",
      "مجموع أسعار كل الصفوف في قيمة واحدة",
      "قيمة مشتقة لكل صف هي حاصل ضرب السعر في الكمية، وتظهر باسم total",
      "عموداً جديداً يُخزَّن دائماً في الجدول"
    ],
    "answer": 2,
    "explanation": "قائمة SELECT تقبل تعبيرات محسوبة لكل صف، وAlias يسمي ناتج الحساب في العرض."
  },
  {
    "id": "sql-04-010",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "ماذا يعيد الاستعلام التالي إذا كان جدول employees فيه 5 صفوف؟",
    "code": "SELECT 'active' AS status FROM employees;",
    "options": [
      "خمسة صفوف، في كل منها القيمة النصية الثابتة active تحت اسم status",
      "صفاً واحداً فقط لأن القيمة ثابتة",
      "خمسة أعمدة اسمها status",
      "لا شيء لأن النصوص لا تظهر في SELECT"
    ],
    "answer": 0,
    "explanation": "القيمة الحرفية Literal تُعاد مع كل صف ينتجه FROM، فعدد الصفوف يتبع مصدر البيانات لا ثبات القيمة."
  },
  {
    "id": "sql-04-011",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "أي تعبير يدمج الاسم الأول والأخير بمسافة بينهما في Standard SQL؟",
    "options": [
      "first_name & last_name",
      "CONCAT فقط دون أي بديل قياسي",
      "first_name + last_name دائماً في كل المحركات",
      "first_name || ' ' || last_name"
    ],
    "answer": 3,
    "explanation": "عامل الدمج القياسي للنصوص في SQL هو ||، أما + فمعناه يختلف بين المحركات."
  },
  {
    "id": "sql-04-012",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "جدول customers فيه مدن: عمّان، عمّان، إربد، عمّان. كم صفاً يعيد SELECT DISTINCT city FROM customers؟",
    "options": [
      "ثلاثة صفوف بحذف تكرار واحد فقط",
      "صفان: عمّان وإربد",
      "أربعة صفوف كما هي في الجدول",
      "صف واحد لأن كل المدن أردنية"
    ],
    "answer": 1,
    "explanation": "DISTINCT يبقي كل قيمة مميزة مرة واحدة، فتختزل التكرارات الثلاث لعمّان إلى صف واحد بجانب إربد."
  },
  {
    "id": "sql-04-013",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "هل يغيّر Alias اسم العمود الأصلي المخزن في الجدول؟",
    "options": [
      "نعم، ويتغير معه اسم العمود في كل الاستعلامات اللاحقة",
      "نعم، لكن بعد إعادة تشغيل قاعدة البيانات فقط",
      "نعم، إذا استُخدمت كلمة AS صراحة",
      "لا، فهو اسم مؤقت لعرض النتيجة داخل هذا الاستعلام فقط"
    ],
    "answer": 3,
    "explanation": "Alias لا يمس بنية الجدول، وينتهي أثره بانتهاء الاستعلام الذي عرّفه."
  },
  {
    "id": "sql-04-014",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "easy",
    "question": "بأي ترتيب تظهر أعمدة النتيجة في SELECT city, name, id FROM customers؟",
    "options": [
      "أبجدياً حسب أسماء الأعمدة",
      "بالترتيب المكتوب في قائمة SELECT: city ثم name ثم id",
      "بترتيب عكسي لما كُتب في الاستعلام",
      "بترتيب تعريف الأعمدة في الجدول دائماً"
    ],
    "answer": 1,
    "explanation": "قائمة SELECT تتحكم في أعمدة النتيجة وترتيبها، بصرف النظر عن ترتيب الأعمدة داخل الجدول."
  },
  {
    "id": "sql-04-015",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "medium",
    "question": "ماذا تعني DISTINCT في SELECT DISTINCT city, country FROM customers؟",
    "options": [
      "حذف كل صف تتكرر فيه المدينة أو الدولة منفردة",
      "فرادة city وحدها وتجاهل country في التمييز",
      "فرادة زوج المدينة والدولة معاً، فقد تتكرر المدينة مع دول مختلفة",
      "فرادة country وحدها وتجاهل city في التمييز"
    ],
    "answer": 2,
    "explanation": "DISTINCT تنطبق على صف النتيجة كاملاً، فالتمييز يكون بتركيبة كل الأعمدة المذكورة معاً."
  },
  {
    "id": "sql-04-016",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "medium",
    "question": "عمود city فيه ثلاث قيم NULL ومدينتان مختلفتان. كم صفاً يعيد SELECT DISTINCT city؟",
    "options": [
      "ثلاثة صفوف: NULL مرة واحدة والمدينتان",
      "خمسة صفوف لأن كل NULL مختلفة عن الأخرى",
      "صفان فقط لأن NULL تُحذف من النتيجة دائماً",
      "أربعة صفوف بدمج NULLين فقط"
    ],
    "answer": 0,
    "explanation": "لأغراض DISTINCT تُعامل قيم NULL كمتماثلة، فتظهر مرة واحدة في النتيجة."
  },
  {
    "id": "sql-04-017",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "medium",
    "question": "لماذا يفشل استخدام annual في شرط WHERE بالاستعلام التالي وفق Standard SQL؟",
    "code": "SELECT salary * 12 AS annual FROM employees WHERE annual > 50000;",
    "options": [
      "لأن Alias المعرّف في SELECT لا يمكن الإشارة إليه في WHERE من الاستعلام نفسه",
      "لأن WHERE لا تقبل مقارنات عددية",
      "لأن اسم annual أطول من المسموح",
      "لأن ضرب الراتب في 12 عملية غير مسموحة في SELECT"
    ],
    "answer": 0,
    "explanation": "ترتيب المعالجة المنطقي يجعل WHERE تُقيَّم قبل SELECT، فالاسم المستعار لم يوجد بعد عند تصفية الصفوف."
  },
  {
    "id": "sql-04-018",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "medium",
    "question": "هل يمكن استخدام Alias عمود النتيجة في ORDER BY؟",
    "code": "SELECT salary * 12 AS annual FROM employees ORDER BY annual;",
    "options": [
      "لا، لأن ORDER BY لا تقبل إلا أسماء أعمدة الجدول الأصلية",
      "لا، فلا يجوز استخدام Alias خارج قائمة SELECT أبداً",
      "نعم، فالترتيب يحدث بعد تكوين أعمدة النتيجة فيعرف الاسم المستعار",
      "نعم، لكنه يرتب حسب salary الشهري معكوساً دائماً"
    ],
    "answer": 2,
    "explanation": "ORDER BY تعمل على النتيجة بعد SELECT، لذلك تقبل الإشارة إلى Alias كما في المثال."
  },
  {
    "id": "sql-04-019",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "medium",
    "question": "بعد تعريف FROM students AS s، ما حكم كتابة students.name في الاستعلام نفسه وفق Standard SQL؟",
    "options": [
      "صحيحة دائماً وتشير إلى الجدول نفسه بلا أي فرق",
      "غير صحيحة، لأن Alias يحل محل اسم الجدول داخل هذا الاستعلام",
      "صحيحة فقط إذا كان الجدول فارغاً",
      "غير صحيحة لأن name عمود نصي"
    ],
    "answer": 1,
    "explanation": "عند منح الجدول Alias يصبح هو الاسم المعروف داخل الاستعلام، ولا يعود الاسم الأصلي صالحاً للتأهيل."
  },
  {
    "id": "sql-04-020",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "medium",
    "question": "كيف نسمي عمود نتيجة باسم فيه مسافة مثل full name في Standard SQL؟",
    "options": [
      "بكتابة المسافة شرطة عادية دون أي علامات",
      "لا يمكن أن يحتوي Alias على مسافة بأي طريقة",
      "بوضعه بين علامتي اقتباس مفردتين: AS 'full name'",
      "بوضعه بين علامتي اقتباس مزدوجتين: AS \"full name\""
    ],
    "answer": 3,
    "explanation": "الأسماء ذات المسافات Delimited Identifiers تُحاط بعلامتي اقتباس مزدوجتين، أما المفردتان فللنصوص الحرفية."
  },
  {
    "id": "sql-04-021",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "medium",
    "question": "الاستعلام SELECT id, id FROM students صحيح لكنه مربك. ما التحسين الأوضح؟",
    "options": [
      "تسمية العمودين بالاسم نفسه صراحة بـ AS id",
      "إعطاء كل ظهور Alias مميزاً يوضح معناه لمستهلك النتيجة",
      "حذف الجدول وإعادة إنشائه بعمود واحد",
      "استخدام DISTINCT لحذف أحد العمودين"
    ],
    "answer": 1,
    "explanation": "تكرار اسم العمود في النتيجة يربك من يقرأها أو يعالجها برمجياً، وAlias مميز يوضح قصد كل ظهور."
  },
  {
    "id": "sql-04-022",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "medium",
    "question": "لماذا يفشل إعادة استخدام p داخل قائمة SELECT نفسها في الاستعلام التالي وفق Standard SQL؟",
    "code": "SELECT price AS p, p * quantity AS total FROM order_items;",
    "options": [
      "لأن عملية الضرب لا تجوز مع الأسماء المستعارة",
      "لأن quantity ليست عموداً في أي جدول",
      "لأن total اسم محجوز في SQL",
      "لأن Alias لا يمكن إعادة استخدامه داخل قائمة SELECT نفسها التي عرّفته"
    ],
    "answer": 3,
    "explanation": "أعمدة قائمة SELECT تُقيَّم على مستوى واحد، فلا يرى بعضها أسماء بعض المستعارة، والحل تكرار التعبير أو استخدام استعلام فرعي."
  },
  {
    "id": "sql-04-023",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "hard",
    "question": "جدول t فيه الصفوف (a,b): ‏(1,'x')، (1,'x')، (1,'y')، (NULL,'x')، (NULL,'x'). كم صفاً يعيد SELECT DISTINCT a, b FROM t؟",
    "options": [
      "ثلاثة صفوف: (1,'x') و(1,'y') و(NULL,'x')",
      "صفان لأن a وحدها هي معيار الفرادة",
      "أربعة صفوف لأن قيم NULL لا تندمج أبداً",
      "خمسة صفوف كما هي دون حذف"
    ],
    "answer": 0,
    "explanation": "الفرادة للزوج كاملاً، فيندمج التكرار التام، وتندمج قيم NULL المتماثلة الموضع، ويبقى (1,'y') مميزاً باختلاف b."
  },
  {
    "id": "sql-04-024",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "hard",
    "question": "لماذا يرفض Standard SQL الاستعلام التالي؟",
    "code": "SELECT DISTINCT city FROM customers ORDER BY country;",
    "options": [
      "لأن city وcountry من جدولين مختلفين حتماً",
      "لأن ORDER BY لا تعمل مع الأعمدة النصية",
      "لأن مع DISTINCT يجب أن يكون تعبير ORDER BY جزءاً من أعمدة النتيجة المميزة، وcountry ليست منها",
      "لأن DISTINCT تمنع أي ترتيب للنتيجة"
    ],
    "answer": 2,
    "explanation": "بعد دمج الصفوف بـ DISTINCT قد يقابل المدينة الواحدة دول متعددة، فالترتيب بـ country غامض لذلك يرفضه المعيار."
  },
  {
    "id": "sql-04-025",
    "topic": "SELECT, DISTINCT and aliases",
    "difficulty": "hard",
    "question": "جدول orders فيه id فريد لكل طلب، ويريد تقرير قائمة العملاء دون تكرار. لماذا لا يحقق SELECT DISTINCT * الهدف؟",
    "options": [
      "لأن DISTINCT لا تعمل مع النجمة في أي محرك",
      "لأن العملاء لا يتكررون في جدول الطلبات أبداً",
      "لأن id الفريد يجعل كل صف مميزاً بذاته، فلا يندمج أي صفين رغم تكرار العميل",
      "لأن النجمة تحذف عمود العميل من النتيجة"
    ],
    "answer": 2,
    "explanation": "DISTINCT تقارن الصف كاملاً، ووجود معرّف فريد يمنع الاندماج، والحل اختيار عمود العميل وحده مع DISTINCT."
  },
  {
    "id": "sql-05-001",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "easy",
    "question": "ما وظيفة عبارة WHERE في استعلام SELECT؟",
    "options": [
      "تصفية الصفوف بحيث لا يظهر إلا ما يحقق الشرط بقيمة TRUE",
      "ترتيب الصفوف تصاعدياً",
      "تجميع الصفوف المتشابهة في مجموعات",
      "تحديد الأعمدة المعروضة فقط"
    ],
    "answer": 0,
    "explanation": "WHERE تُقيّم الشرط لكل صف، ولا تُبقي إلا الصفوف التي تكون نتيجتها TRUE."
  },
  {
    "id": "sql-05-002",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "easy",
    "question": "أي عامل يُستخدم للتحقق من تساوي قيمتين تماماً في شرط WHERE؟",
    "code": "WHERE price = 100",
    "options": [
      "العامل ==",
      "العامل =",
      "العامل :=",
      "العامل ==="
    ],
    "answer": 1,
    "explanation": "في SQL عامل المساواة هو = واحد، وليس == كما في لغات برمجة كثيرة."
  },
  {
    "id": "sql-05-003",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "easy",
    "question": "ما الصيغة القياسية (Standard SQL) لعامل «لا يساوي»؟",
    "options": [
      "!=",
      "=/=",
      "<>",
      "<> >"
    ],
    "answer": 2,
    "explanation": "الصيغة القياسية هي <>، وإن كانت محركات كثيرة تقبل != أيضاً كامتداد غير قياسي."
  },
  {
    "id": "sql-05-004",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "easy",
    "question": "إذا كان الشرط WHERE age >= 18، فهل يُقبل صف عمره 18؟",
    "options": [
      "لا، لأن >= تعني أكبر فقط",
      "نعم، لكن فقط إذا كان العمر أكبر من 18 أيضاً",
      "لا، لأن المقارنة تتجاهل قيمة الحد",
      "نعم، لأن >= تشمل قيمة الحد نفسها"
    ],
    "answer": 3,
    "explanation": "العامل >= يعني «أكبر من أو يساوي»، فيشمل 18 نفسها، بخلاف > التي تستبعدها."
  },
  {
    "id": "sql-05-005",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "easy",
    "question": "متى يكون الشرط A AND B صحيحاً (TRUE)؟",
    "options": [
      "عندما يكون كلٌّ من A وB صحيحاً",
      "عندما يكون أحدهما على الأقل صحيحاً",
      "عندما يكون A صحيحاً فقط مهما كان B",
      "عندما يختلف A عن B"
    ],
    "answer": 0,
    "explanation": "AND يتطلب تحقق الطرفين معاً؛ يكفي أن يكون أحدهما FALSE ليصبح الكل FALSE."
  },
  {
    "id": "sql-05-006",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "easy",
    "question": "متى يكون الشرط A OR B صحيحاً (TRUE)؟",
    "options": [
      "عندما يكون الطرفان صحيحين حتماً",
      "عندما يكون أحد الطرفين على الأقل صحيحاً",
      "عندما يكون الطرفان خاطئين",
      "عندما يكون A فقط صحيحاً"
    ],
    "answer": 1,
    "explanation": "OR يتحقق بتحقق أي طرف، ولا يشترط تحقق الطرفين كما يفعل AND."
  },
  {
    "id": "sql-05-007",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "easy",
    "question": "ما أثر العامل NOT على الشرط WHERE NOT (status = 'done')؟",
    "options": [
      "يُبقي الصفوف التي حالتها done فقط",
      "يحذف عمود status من النتيجة",
      "يُبقي الصفوف التي ليست حالتها done (متى كانت المقارنة معلومة)",
      "يحوّل status إلى قيمة NULL"
    ],
    "answer": 2,
    "explanation": "NOT يعكس قيمة الشرط: ما كان TRUE يصبح FALSE والعكس."
  },
  {
    "id": "sql-05-008",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "easy",
    "question": "الشرط WHERE price BETWEEN 10 AND 20 يكافئ أي شرط؟",
    "options": [
      "price > 10 AND price < 20",
      "price >= 10 OR price <= 20",
      "price > 10 OR price < 20",
      "price >= 10 AND price <= 20"
    ],
    "answer": 3,
    "explanation": "BETWEEN شامل للحدّين معاً، فهو اختصار لـ >= الحد الأدنى AND <= الحد الأعلى."
  },
  {
    "id": "sql-05-009",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "easy",
    "question": "ما معنى الشرط WHERE city IN ('Cairo', 'Riyadh', 'Dubai')؟",
    "options": [
      "قبول الصف إذا ساوت city أي قيمة من القائمة",
      "قبول الصف إذا ساوت city كل القيم معاً",
      "ترتيب النتائج بحسب ترتيب القائمة",
      "حذف المدن المذكورة من النتيجة"
    ],
    "answer": 0,
    "explanation": "IN يتحقق من العضوية في قائمة، وهو اختصار لسلسلة مقارنات مربوطة بـ OR."
  },
  {
    "id": "sql-05-010",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "easy",
    "question": "في نمط LIKE، ماذا تعني العلامة %؟",
    "code": "WHERE name LIKE 'A%'",
    "options": [
      "محرفاً واحداً بالضبط",
      "أي سلسلة من المحارف، بما فيها سلسلة فارغة",
      "رقماً واحداً فقط",
      "مسافة واحدة"
    ],
    "answer": 1,
    "explanation": "% في LIKE تعني صفراً أو أكثر من المحارف، فـ 'A%' يطابق كل اسم يبدأ بحرف A."
  },
  {
    "id": "sql-05-011",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "easy",
    "question": "ما الطريقة الصحيحة لاختبار أن عموداً قيمته NULL؟",
    "options": [
      "WHERE email = NULL",
      "WHERE email == NULL",
      "WHERE email IS NULL",
      "WHERE email IS 'NULL'"
    ],
    "answer": 2,
    "explanation": "NULL تعني غياب القيمة، فلا تُقارن بـ =؛ الاختبار الصحيح هو IS NULL."
  },
  {
    "id": "sql-05-012",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "medium",
    "question": "في نمط LIKE، ماذا تعني العلامة _ (الشرطة السفلية)؟",
    "code": "WHERE code LIKE 'A_C'",
    "options": [
      "أي عدد من المحارف",
      "محرفاً اختيارياً قد يغيب",
      "أي رقم فقط",
      "محرفاً واحداً بالضبط في ذلك الموضع"
    ],
    "answer": 3,
    "explanation": "_ تطابق محرفاً واحداً تماماً، فـ 'A_C' يطابق ABC وAXC ولا يطابق AC أو ABBC."
  },
  {
    "id": "sql-05-013",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "medium",
    "question": "جدول فيه صف قيمته x = 2. ما نتيجة الشرط x NOT IN (1, NULL) لهذا الصف، وهل يظهر في النتيجة؟",
    "options": [
      "النتيجة UNKNOWN، فلا يظهر الصف",
      "النتيجة TRUE، فيظهر الصف",
      "النتيجة FALSE، فلا يظهر الصف",
      "يحدث خطأ في الاستعلام"
    ],
    "answer": 0,
    "explanation": "2 NOT IN (1, NULL) تعني NOT (2=1 OR 2=NULL) أي NOT (FALSE OR UNKNOWN) = UNKNOWN، وWHERE لا يُبقي إلا TRUE."
  },
  {
    "id": "sql-05-014",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "medium",
    "question": "دون أقواس، أي عامل يُقيَّم أولاً في الشرط A OR B AND C؟",
    "options": [
      "OR قبل AND دائماً",
      "AND قبل OR، فيُقرأ الشرط A OR (B AND C)",
      "يُقيَّمان من اليسار لليمين دائماً دون أولوية",
      "NOT يتدخل تلقائياً بينهما"
    ],
    "answer": 1,
    "explanation": "أولوية AND أعلى من OR، لذا يُفضّل استخدام الأقواس لتوضيح القصد وتجنب اللبس."
  },
  {
    "id": "sql-05-015",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "medium",
    "question": "ما نتيجة الشرط WHERE price BETWEEN 20 AND 10؟",
    "options": [
      "يقبل ما بين 10 و20 بعد قلب الحدّين تلقائياً",
      "يقبل كل الصفوف",
      "لا يقبل أي صف، لأن الحد الأدنى أكبر من الحد الأعلى",
      "يسبب خطأ نحوياً"
    ],
    "answer": 2,
    "explanation": "BETWEEN لا يقلب الحدّين؛ price >= 20 AND price <= 10 شرط مستحيل فلا صفوف."
  },
  {
    "id": "sql-05-016",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "medium",
    "question": "ما معنى الشرط WHERE shipped_at IS NOT NULL؟",
    "options": [
      "قبول الصفوف التي shipped_at فيها صفر",
      "قبول الصفوف التي shipped_at فيها نص فارغ",
      "حذف الصفوف ذات القيمة من الجدول",
      "قبول الصفوف التي لها قيمة فعلية في shipped_at"
    ],
    "answer": 3,
    "explanation": "IS NOT NULL يقبل كل قيمة موجودة مهما كانت، ولا علاقة له بالصفر أو النص الفارغ."
  },
  {
    "id": "sql-05-017",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "medium",
    "question": "ما قيمة التعبير NULL = NULL في SQL؟",
    "options": [
      "UNKNOWN، وليست TRUE",
      "TRUE دائماً",
      "FALSE دائماً",
      "خطأ في بناء الجملة"
    ],
    "answer": 0,
    "explanation": "أي مقارنة عادية مع NULL نتيجتها UNKNOWN لأن القيمة مجهولة؛ لاختبار NULL نستخدم IS NULL."
  },
  {
    "id": "sql-05-018",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "medium",
    "question": "إذا قيّم شرط WHERE لصف ما إلى UNKNOWN، فماذا يحدث للصف؟",
    "options": [
      "يظهر في النتيجة كأنه TRUE",
      "يُستبعد من النتيجة، لأن WHERE لا يُبقي إلا TRUE",
      "يظهر مع تحويل قيمته إلى NULL",
      "يوقف تنفيذ الاستعلام بخطأ"
    ],
    "answer": 1,
    "explanation": "منطق SQL ثلاثي القيم: TRUE وFALSE وUNKNOWN، والتصفية تُبقي TRUE فقط."
  },
  {
    "id": "sql-05-019",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "medium",
    "question": "صف فيه price قيمتها NULL. هل يظهر عند تنفيذ الشرط التالي؟",
    "code": "WHERE NOT (price > 100)",
    "options": [
      "يظهر، لأن NOT يحوّل UNKNOWN إلى TRUE",
      "يظهر، لأن NULL تُعامل كصفر",
      "لا يظهر، لأن price > 100 قيمتها UNKNOWN ونفيها UNKNOWN أيضاً",
      "لا يظهر لأن الاستعلام يخطئ"
    ],
    "answer": 2,
    "explanation": "NOT UNKNOWN = UNKNOWN، فلا يتحقق شرط الإبقاء وهو TRUE."
  },
  {
    "id": "sql-05-020",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "medium",
    "question": "كيف نطابق في LIKE قيمة تحتوي حرف % حرفياً، مثل الخصم 50%؟",
    "options": [
      "بوضع % بين قوسين [50%] في كل المحركات قياسياً",
      "بتكرار % مرتين '50%%'",
      "لا يمكن ذلك في LIKE إطلاقاً",
      "باستخدام حرف هروب مع ESCAPE، مثل: discount LIKE '50\\%' ESCAPE '\\'"
    ],
    "answer": 3,
    "explanation": "ESCAPE يعرّف محرف الهروب الذي يجعل % التالية حرفاً عادياً لا رمزاً بديلاً."
  },
  {
    "id": "sql-05-021",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "medium",
    "question": "لتصفية أحداث يوم 2026-01-15 كاملاً في عمود TIMESTAMP، أي صيغة أسلم؟",
    "options": [
      "created_at >= TIMESTAMP '2026-01-15 00:00:00' AND created_at < TIMESTAMP '2026-01-16 00:00:00'",
      "created_at BETWEEN '2026-01-15' AND '2026-01-15 23:59:59'",
      "created_at = '2026-01-15'",
      "created_at > '2026-01-15' AND created_at < '2026-01-15'"
    ],
    "answer": 0,
    "explanation": "النطاق نصف المفتوح [بداية اليوم، بداية اليوم التالي) يشمل كل أجزاء الثانية دون ثغرات."
  },
  {
    "id": "sql-05-022",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "hard",
    "question": "ما قيمة التعبير TRUE OR UNKNOWN في منطق SQL ثلاثي القيم؟",
    "options": [
      "UNKNOWN دائماً عند وجود UNKNOWN",
      "TRUE، لأن طرفاً واحداً صحيحاً يكفي لحسم OR",
      "FALSE",
      "خطأ منطقي يوقف الاستعلام"
    ],
    "answer": 1,
    "explanation": "في OR إذا كان أحد الطرفين TRUE فالنتيجة TRUE مهما كان الآخر، حتى لو كان UNKNOWN."
  },
  {
    "id": "sql-05-023",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "hard",
    "question": "ما قيمة التعبير FALSE AND UNKNOWN؟",
    "options": [
      "UNKNOWN دائماً عند وجود UNKNOWN",
      "TRUE",
      "FALSE، لأن طرفاً خاطئاً واحداً يحسم AND",
      "NULL بمعنى خطأ في الاستعلام"
    ],
    "answer": 2,
    "explanation": "في AND يكفي FALSE واحد لجعل النتيجة FALSE حتى لو كان الطرف الآخر مجهولاً."
  },
  {
    "id": "sql-05-024",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "hard",
    "question": "جدول طلبات فيه صفان: الأول paid = TRUE وshipped = NULL، والثاني paid = FALSE وshipped = NULL. أي صف يظهر مع الشرط paid AND shipped؟",
    "options": [
      "يظهر الأول فقط",
      "يظهر الثاني فقط",
      "يظهران معاً",
      "لا يظهر أيٌّ منهما: الأول UNKNOWN والثاني FALSE"
    ],
    "answer": 3,
    "explanation": "TRUE AND UNKNOWN = UNKNOWN فتُستبعد، وFALSE AND UNKNOWN = FALSE فتُستبعد أيضاً."
  },
  {
    "id": "sql-05-025",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "hard",
    "question": "لماذا قد يعيد الاستعلام التالي صفر صفوف رغم وجود عملاء بلا طلبات، إذا احتوى عمود customer_id في orders على NULL؟",
    "code": "SELECT * FROM customers WHERE id NOT IN (SELECT customer_id FROM orders)",
    "options": [
      "لأن وجود NULL في القائمة يجعل NOT IN قيمته UNKNOWN لكل عميل غير موجود فيها",
      "لأن NOT IN لا يعمل مع الاستعلامات الفرعية أصلاً",
      "لأن id يجب أن يكون نصاً",
      "لأن SELECT الفرعية تحتاج ORDER BY"
    ],
    "answer": 0,
    "explanation": "هذا فخ NOT IN الشهير مع NULL؛ البديل الآمن NOT EXISTS أو استبعاد NULL من الاستعلام الفرعي."
  },
  {
    "id": "sql-05-026",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "hard",
    "question": "عمود discount قد يكون NULL بمعنى «لا خصم». أي شرط يقبل الصفوف التي خصمها صفر أو غير مسجل، دون قبول خصم موجب؟",
    "options": [
      "WHERE discount = 0 OR discount = NULL",
      "WHERE COALESCE(discount, 0) = 0",
      "WHERE discount IS 0",
      "WHERE NOT (discount > 0)"
    ],
    "answer": 1,
    "explanation": "COALESCE يحوّل NULL إلى 0 قبل المقارنة، بينما discount = NULL لا يصح وNOT (discount > 0) يعطي UNKNOWN مع NULL فيُستبعد الصف."
  },
  {
    "id": "sql-05-027",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "hard",
    "question": "ما نتيجة التعبير NULL IS DISTINCT FROM 5 في Standard SQL؟",
    "options": [
      "UNKNOWN كأي مقارنة مع NULL",
      "FALSE",
      "TRUE، لأن NULL تُعامل كقيمة مميزة عن 5 في هذه المقارنة الآمنة من NULL",
      "خطأ لأن IS لا تُستخدم إلا مع NULL"
    ],
    "answer": 2,
    "explanation": "IS DISTINCT FROM هي صيغة «لا يساوي» الآمنة من NULL: تعيد TRUE/FALSE دائماً ولا تعيد UNKNOWN."
  },
  {
    "id": "sql-05-028",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "hard",
    "question": "أي تعبير يتحقق عندما تكون a وb متساويتين أو كلتاهما NULL؟",
    "options": [
      "a = b",
      "a IS b في كل المحركات قياسياً",
      "a <> b",
      "a IS NOT DISTINCT FROM b"
    ],
    "answer": 3,
    "explanation": "IS NOT DISTINCT FROM هي المساواة الآمنة من NULL؛ أما a = b فتعطي UNKNOWN إذا كانت إحداهما NULL."
  },
  {
    "id": "sql-05-029",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "hard",
    "question": "ما قيمة التعبير NOT TRUE OR TRUE AND FALSE مع مراعاة أولوية العوامل؟",
    "options": [
      "FALSE، لأن AND تُقيَّم قبل OR وNOT قبل AND",
      "TRUE، لأن التقييم من اليسار لليمين فقط",
      "UNKNOWN",
      "خطأ نحوي لغياب الأقواس"
    ],
    "answer": 0,
    "explanation": "الأولوية: NOT ثم AND ثم OR، فيصبح (NOT TRUE) OR (TRUE AND FALSE) = FALSE OR FALSE = FALSE."
  },
  {
    "id": "sql-05-030",
    "topic": "WHERE, operators and NULL logic",
    "difficulty": "hard",
    "question": "ماذا تعني المقارنة x > ALL (قائمة فارغة) وx > ANY (قائمة فارغة)؟",
    "options": [
      "كلتاهما UNKNOWN",
      "الأولى TRUE (لا عنصر يخالف) والثانية FALSE (لا عنصر يحقق)",
      "كلتاهما FALSE",
      "كلتاهما TRUE"
    ],
    "answer": 1,
    "explanation": "ALL على مجموعة فارغة صحيحة بالفراغ المنطقي، وANY عليها خاطئة لغياب أي شاهد."
  },
  {
    "id": "sql-06-001",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "easy",
    "question": "ما وظيفة عبارة ORDER BY؟",
    "options": [
      "تصفية الصفوف قبل عرضها",
      "تجميع الصفوف في مجموعات",
      "ترتيب صفوف النتيجة بحسب عمود أو تعبير أو أكثر",
      "حذف الصفوف المكررة"
    ],
    "answer": 2,
    "explanation": "ORDER BY يحدد ترتيب العرض فقط، ولا يغيّر أي الصفوف تظهر."
  },
  {
    "id": "sql-06-002",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "easy",
    "question": "ما اتجاه الترتيب الافتراضي في ORDER BY price؟",
    "options": [
      "تنازلي DESC",
      "بحسب ترتيب الإدخال دائماً",
      "عشوائي",
      "تصاعدي ASC من الأصغر إلى الأكبر"
    ],
    "answer": 3,
    "explanation": "الافتراضي هو ASC، ولا يلزم كتابته صراحة."
  },
  {
    "id": "sql-06-003",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "easy",
    "question": "كيف نرتب المنتجات من الأعلى سعراً إلى الأقل؟",
    "options": [
      "ORDER BY price DESC",
      "ORDER BY price ASC",
      "ORDER BY DESC price",
      "WHERE price DESC"
    ],
    "answer": 0,
    "explanation": "DESC تعني تنازلياً، وتُكتب بعد اسم العمود."
  },
  {
    "id": "sql-06-004",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "easy",
    "question": "في ORDER BY department ASC, salary DESC، كيف يُستخدم المفتاحان؟",
    "options": [
      "يُرتَّب بحسب salary أولاً لأنه DESC",
      "يُرتَّب أولاً بحسب department، وعند تساويها يُرتَّب بحسب salary تنازلياً",
      "يُدمج العمودان في قيمة واحدة",
      "يُستخدم الثاني فقط إذا كان الأول NULL"
    ],
    "answer": 1,
    "explanation": "مفاتيح الترتيب تُطبق بالتسلسل: الأول أساسي، والتالي يكسر التعادل فقط."
  },
  {
    "id": "sql-06-005",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "easy",
    "question": "في PostgreSQL وMySQL، ماذا تعني LIMIT 10؟",
    "options": [
      "إعادة الصف رقم 10 فقط",
      "تخطي أول 10 صفوف",
      "إعادة 10 صفوف كحد أقصى من النتيجة",
      "حذف ما بعد الصف العاشر من الجدول"
    ],
    "answer": 2,
    "explanation": "LIMIT يحدّ عدد الصفوف المعادة؛ وهي صيغة شائعة في محركات عدة وليست صيغة Standard SQL الأصلية."
  },
  {
    "id": "sql-06-006",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "easy",
    "question": "ماذا تفعل OFFSET 20 مع LIMIT 10 في PostgreSQL؟",
    "options": [
      "تعيد الصفوف من 1 إلى 20",
      "تضيف 20 إلى كل قيمة",
      "تكرر أول 10 صفوف مرتين",
      "تتخطى أول 20 صفاً من النتيجة المرتبة ثم تعيد حتى 10 صفوف"
    ],
    "answer": 3,
    "explanation": "OFFSET يحدد نقطة البدء بعد التخطي، ويُستخدم عادة مع LIMIT للتصفح."
  },
  {
    "id": "sql-06-007",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "easy",
    "question": "هل يجوز الترتيب بعمود غير موجود في قائمة SELECT في استعلام بسيط دون DISTINCT؟",
    "code": "SELECT name FROM employees ORDER BY salary DESC",
    "options": [
      "نعم، يجوز الترتيب بعمود من الجدول وإن لم يُعرض",
      "لا، يجب عرض كل عمود ترتيب دائماً",
      "نعم، بشرط أن يكون العمود مفتاحاً أساسياً",
      "لا، إلا إذا استُخدمت LIMIT"
    ],
    "answer": 0,
    "explanation": "في الاستعلام البسيط يمكن ORDER BY على أي عمود متاح، لا على المعروض فقط."
  },
  {
    "id": "sql-06-008",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "easy",
    "question": "هل يجوز الترتيب بتعبير محسوب مثل ORDER BY price * quantity DESC؟",
    "options": [
      "لا، الترتيب للأعمدة الخام فقط",
      "نعم، يُحسب التعبير لكل صف ويُرتَّب بحسب قيمته",
      "نعم، بشرط تخزين الناتج في الجدول أولاً",
      "لا، إلا مع GROUP BY"
    ],
    "answer": 1,
    "explanation": "ORDER BY يقبل التعابير، فيرتب بحسب القيمة المحسوبة لكل صف."
  },
  {
    "id": "sql-06-009",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "easy",
    "question": "هل يجوز استخدام الاسم المستعار (alias) المعرف في SELECT داخل ORDER BY؟",
    "code": "SELECT price * quantity AS total FROM items ORDER BY total DESC",
    "options": [
      "لا، alias لا يُستخدم في أي عبارة أخرى",
      "نعم، بشرط تكرار التعبير كاملاً أيضاً",
      "نعم، ORDER BY يستطيع الإشارة إلى alias النتيجة",
      "لا، إلا في WHERE"
    ],
    "answer": 2,
    "explanation": "ORDER BY يعمل على نتيجة SELECT، لذا يعرف أسماءها المستعارة، بخلاف WHERE التي تسبقها منطقياً."
  },
  {
    "id": "sql-06-010",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "easy",
    "question": "عند ترتيب عمود فيه قيم NULL دون تحديد موضعها، ما التصرف الأسلم؟",
    "options": [
      "افتراض أن NULL تأتي أولاً دائماً في كل المحركات",
      "افتراض أن NULL تُحذف من النتيجة",
      "تحويل NULL إلى صفر في الجدول",
      "تحديد NULLS FIRST أو NULLS LAST صراحة، لأن الافتراضي يختلف بين المحركات"
    ],
    "answer": 3,
    "explanation": "موضع NULL الافتراضي غير موحّد بين المحركات، فالتحديد الصريح يجعل النتيجة متوقعة وقابلة للنقل."
  },
  {
    "id": "sql-06-011",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "easy",
    "question": "عند تساوي قيم مفتاح الترتيب لعدة صفوف، كيف نجعل ترتيبها حتمياً ثابتاً؟",
    "options": [
      "إضافة مفتاح كسر تعادل فريد مثل المفتاح الأساسي: ORDER BY salary DESC, id ASC",
      "تكرار مفتاح الترتيب نفسه مرتين",
      "إضافة LIMIT أكبر",
      "الاعتماد على ترتيب الإدخال الضمني"
    ],
    "answer": 0,
    "explanation": "دون مفتاح فريد أخير، ترتيب المتعادلين غير مضمون وقد يتغير بين تنفيذ وآخر."
  },
  {
    "id": "sql-06-012",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "medium",
    "question": "ما مشكلة استخدام LIMIT 5 دون ORDER BY؟",
    "options": [
      "يسبب خطأ نحوياً دائماً",
      "الصفوف الخمسة المعادة غير مضمونة، فقد تختلف بين تنفيذ وآخر",
      "يعيد دائماً أول خمسة صفوف أُدخلت تاريخياً",
      "يعيد الصفوف مرتبة تلقائياً بالمفتاح الأساسي"
    ],
    "answer": 1,
    "explanation": "دون ORDER BY لا يوجد ترتيب مضمون أصلاً، فـ«الأول» بلا معنى محدد."
  },
  {
    "id": "sql-06-013",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "medium",
    "question": "لجلب الصفحة الثانية بحجم 10 صفوف للصفحة في PostgreSQL، أي صيغة صحيحة؟",
    "options": [
      "ORDER BY id LIMIT 10 OFFSET 2",
      "ORDER BY id LIMIT 2 OFFSET 10",
      "ORDER BY id LIMIT 10 OFFSET 10",
      "LIMIT 10 PAGE 2"
    ],
    "answer": 2,
    "explanation": "الصفحة الثانية تبدأ بعد تخطي 10 صفوف، ويلزم ORDER BY ثابت حتى لا تتداخل الصفحات."
  },
  {
    "id": "sql-06-014",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "medium",
    "question": "ماذا يعني ORDER BY 2 في استعلام SELECT name, salary FROM employees؟",
    "options": [
      "الترتيب بحسب الصف الثاني",
      "الترتيب بحسب عمود اسمه 2",
      "تخطي أول صفين",
      "الترتيب بحسب العمود الثاني في قائمة SELECT وهو salary"
    ],
    "answer": 3,
    "explanation": "الرقم في ORDER BY يشير إلى موضع العمود في النتيجة، وهو أسلوب هش يتأثر بتغيير ترتيب الأعمدة."
  },
  {
    "id": "sql-06-015",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "medium",
    "question": "ما الصيغة القياسية (Standard SQL) المقابلة لـ LIMIT 5؟",
    "options": [
      "FETCH FIRST 5 ROWS ONLY",
      "TOP 5 في كل المحركات قياسياً",
      "LIMIT FIRST 5",
      "ROWS 5 ONLY FETCH"
    ],
    "answer": 0,
    "explanation": "FETCH FIRST هي صيغة المعيار، بينما LIMIT وTOP صيغ خاصة بمحركات معينة."
  },
  {
    "id": "sql-06-016",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "medium",
    "question": "ماذا تضيف WITH TIES إلى FETCH FIRST 3 ROWS WITH TIES مع ORDER BY salary DESC؟",
    "options": [
      "حذف الصفوف المتعادلة",
      "إعادة كل الصفوف المتعادلة مع الصف الثالث في salary وإن زاد العدد عن 3",
      "إعادة 3 صفوف فقط دائماً",
      "ترتيب المتعادلين عشوائياً"
    ],
    "answer": 1,
    "explanation": "WITH TIES لا يقطع عند حد التعادل، فيشمل كل من يساوي قيمة آخر صف مشمول."
  },
  {
    "id": "sql-06-017",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "medium",
    "question": "في ORDER BY city ASC, salary DESC، ما اتجاه كل مفتاح؟",
    "options": [
      "كلاهما تصاعدي لأن الأول ASC",
      "كلاهما تنازلي لأن الأخير DESC",
      "city تصاعدياً، وداخل كل مدينة salary تنازلياً",
      "يُلغي أحدهما الآخر"
    ],
    "answer": 2,
    "explanation": "لكل مفتاح اتجاهه المستقل المكتوب بعده، ولا يعمّ اتجاه مفتاح على غيره."
  },
  {
    "id": "sql-06-018",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "hard",
    "question": "جدول فيه (name, score): ('A', 90)، ('B', NULL)، ('C', 70). ما ترتيب الأسماء مع ORDER BY score DESC NULLS LAST؟",
    "options": [
      "B ثم A ثم C",
      "A ثم B ثم C",
      "C ثم A ثم B",
      "A ثم C ثم B"
    ],
    "answer": 3,
    "explanation": "DESC يضع 90 قبل 70، وNULLS LAST يضع B أخيراً رغم الاتجاه التنازلي."
  },
  {
    "id": "sql-06-019",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "hard",
    "question": "لماذا قد تتكرر صفوف أو تختفي عند التصفح بـ OFFSET أثناء إدخال صفوف جديدة بين طلبات الصفحات؟",
    "options": [
      "لأن OFFSET يعتمد على الموضع، فإدخال صف قبل الموضع الحالي يزيح الصفوف فيتكرر بعضها أو يُتخطى",
      "لأن LIMIT يحذف الصفوف الجديدة",
      "لأن ORDER BY يتوقف عن العمل مع الإدخال",
      "لأن OFFSET يرتب تنازلياً تلقائياً"
    ],
    "answer": 0,
    "explanation": "التصفح بالموضع حساس لتغير البيانات؛ التصفح بالمفتاح (keyset) أمتن لأنه يعتمد على قيمة آخر صف."
  },
  {
    "id": "sql-06-020",
    "topic": "ORDER BY, LIMIT and OFFSET",
    "difficulty": "hard",
    "question": "أي صيغة تمثل تصفحاً بالمفتاح (keyset pagination) بعد آخر id ظهر وهو 500، بحجم صفحة 20؟",
    "options": [
      "ORDER BY id ASC LIMIT 20 OFFSET 500",
      "WHERE id > 500 ORDER BY id ASC LIMIT 20",
      "WHERE id = 500 ORDER BY id LIMIT 20",
      "ORDER BY id DESC LIMIT 500"
    ],
    "answer": 1,
    "explanation": "keyset يبدأ من قيمة آخر مفتاح ظهر، فيتجنب مسح وتخطي كل الصفوف السابقة كما يفعل OFFSET الكبير."
  },
  {
    "id": "sql-07-001",
    "topic": "Aggregate functions",
    "difficulty": "easy",
    "question": "ماذا تحسب COUNT(*)؟",
    "options": [
      "عدد القيم غير الفارغة في عمود محدد فقط",
      "عدد الأعمدة في الجدول",
      "عدد كل الصفوف، بما فيها الصفوف ذات القيم NULL في أعمدتها",
      "مجموع القيم الرقمية"
    ],
    "answer": 2,
    "explanation": "COUNT(*) تعدّ الصفوف نفسها، فلا تستبعد صفاً بسبب NULL في أحد أعمدته."
  },
  {
    "id": "sql-07-002",
    "topic": "Aggregate functions",
    "difficulty": "easy",
    "question": "ماذا تحسب COUNT(email)؟",
    "options": [
      "عدد كل الصفوف مهما كانت email",
      "عدد عناوين البريد المختلفة حتماً",
      "طول أطول بريد",
      "عدد الصفوف التي email فيها ليست NULL"
    ],
    "answer": 3,
    "explanation": "COUNT(عمود) تتجاهل قيم NULL في ذلك العمود، بخلاف COUNT(*)."
  },
  {
    "id": "sql-07-003",
    "topic": "Aggregate functions",
    "difficulty": "easy",
    "question": "كيف تتعامل SUM مع قيم NULL في العمود؟",
    "options": [
      "تتجاهلها وتجمع القيم الموجودة فقط",
      "تعاملها كصفر فيتوقف الجمع عندها",
      "تجعل الناتج NULL دائماً",
      "تحولها إلى 1"
    ],
    "answer": 0,
    "explanation": "الدوال التجميعية تتجاهل NULL عادة؛ SUM تجمع ما هو موجود."
  },
  {
    "id": "sql-07-004",
    "topic": "Aggregate functions",
    "difficulty": "easy",
    "question": "قيم عمود هي 10 وNULL و20. ما قيمة AVG له؟",
    "options": [
      "10، لأن NULL تُحسب صفراً في المقام",
      "15، لأن المتوسط على القيمتين الموجودتين فقط",
      "30",
      "NULL"
    ],
    "answer": 1,
    "explanation": "AVG تتجاهل NULL في البسط والمقام معاً: (10+20)/2 = 15."
  },
  {
    "id": "sql-07-005",
    "topic": "Aggregate functions",
    "difficulty": "easy",
    "question": "ماذا تعيد MIN(created_at)؟",
    "options": [
      "أحدث تاريخ",
      "عدد التواريخ المختلفة",
      "أقدم تاريخ موجود في العمود",
      "التاريخ الأوسط"
    ],
    "answer": 2,
    "explanation": "MIN تعيد أصغر قيمة، وللتواريخ الأصغر هو الأقدم."
  },
  {
    "id": "sql-07-006",
    "topic": "Aggregate functions",
    "difficulty": "easy",
    "question": "ماذا تعيد MAX(salary)؟",
    "options": [
      "مجموع الرواتب",
      "عدد الموظفين",
      "متوسط الرواتب",
      "أعلى راتب موجود في العمود"
    ],
    "answer": 3,
    "explanation": "MAX تعيد أكبر قيمة واحدة، لا مجموعاً ولا متوسطاً."
  },
  {
    "id": "sql-07-007",
    "topic": "Aggregate functions",
    "difficulty": "easy",
    "question": "ماذا تحسب COUNT(DISTINCT city)؟",
    "options": [
      "عدد قيم city المختلفة غير NULL",
      "عدد كل الصفوف",
      "عدد المدن مكررة بحسب الصفوف",
      "أطول اسم مدينة"
    ],
    "answer": 0,
    "explanation": "DISTINCT داخل COUNT يزيل التكرار قبل العد، وNULL لا تُحسب قيمة."
  },
  {
    "id": "sql-07-008",
    "topic": "Aggregate functions",
    "difficulty": "easy",
    "question": "استعلام تجميعي دون GROUP BY على جدول فارغ، مثل SELECT COUNT(*) FROM t، كم صفاً يعيد؟",
    "options": [
      "صفر صفوف",
      "صفاً واحداً قيمته 0",
      "صفاً لكل عمود",
      "خطأ لأن الجدول فارغ"
    ],
    "answer": 1,
    "explanation": "التجميع دون GROUP BY يعامل الجدول كله مجموعة واحدة، فيعيد صفاً واحداً حتى لو كان فارغاً."
  },
  {
    "id": "sql-07-009",
    "topic": "Aggregate functions",
    "difficulty": "easy",
    "question": "ما قيمة SUM(amount) إذا كان الجدول فارغاً أو كل القيم NULL؟",
    "options": [
      "0 دائماً",
      "خطأ في التنفيذ",
      "NULL، وليست صفراً",
      "عدد الصفوف"
    ],
    "answer": 2,
    "explanation": "لا قيم للجمع فالناتج مجهول NULL؛ لعرض صفر نستخدم COALESCE(SUM(amount), 0)."
  },
  {
    "id": "sql-07-010",
    "topic": "Aggregate functions",
    "difficulty": "easy",
    "question": "ما قيمة AVG(score) على مجموعة لا قيم موجودة فيها؟",
    "options": [
      "0",
      "مجموع القيم",
      "أصغر قيمة",
      "NULL"
    ],
    "answer": 3,
    "explanation": "متوسط مجموعة فارغة غير معرف، فيعيد SQL قيمة NULL لا صفراً."
  },
  {
    "id": "sql-07-011",
    "topic": "Aggregate functions",
    "difficulty": "easy",
    "question": "ماذا تعيد MIN(name) لعمود نصي؟",
    "options": [
      "أصغر قيمة نصية بحسب ترتيب المقارنة (collation) المعتمد",
      "أقصر اسم حتماً",
      "أول اسم أُدخل",
      "أطول اسم"
    ],
    "answer": 0,
    "explanation": "MIN على النصوص تعمل بترتيب المقارنة الأبجدي المعتمد، لا بطول النص."
  },
  {
    "id": "sql-07-012",
    "topic": "Aggregate functions",
    "difficulty": "medium",
    "question": "جدول فيه 5 صفوف، وقيم phone فيها: رقمان وثلاث قيم NULL. ما COUNT(*) وCOUNT(phone)؟",
    "options": [
      "كلاهما 5",
      "COUNT(*) = 5 وCOUNT(phone) = 2",
      "كلاهما 2",
      "COUNT(*) = 2 وCOUNT(phone) = 5"
    ],
    "answer": 1,
    "explanation": "COUNT(*) تعد كل الصفوف، وCOUNT(phone) تعد غير NULL فقط."
  },
  {
    "id": "sql-07-013",
    "topic": "Aggregate functions",
    "difficulty": "medium",
    "question": "قيم عمود هي 5 و5 و10. ما الفرق بين SUM(x) وSUM(DISTINCT x)؟",
    "options": [
      "كلاهما 20",
      "الأولى 15 والثانية 20",
      "الأولى 20 والثانية 15 لأن التكرار يُزال قبل الجمع",
      "الثانية تعد الصفوف فقط"
    ],
    "answer": 2,
    "explanation": "DISTINCT داخل الدالة التجميعية يطبق على القيم قبل التجميع."
  },
  {
    "id": "sql-07-014",
    "topic": "Aggregate functions",
    "difficulty": "medium",
    "question": "قيم city هي: 'Cairo'، 'Cairo'، NULL، 'Dubai'. ما COUNT(DISTINCT city)؟",
    "options": [
      "3",
      "4",
      "1",
      "2"
    ],
    "answer": 3,
    "explanation": "القيم المختلفة غير NULL هي Cairo وDubai فقط."
  },
  {
    "id": "sql-07-015",
    "topic": "Aggregate functions",
    "difficulty": "medium",
    "question": "كيف نعرض 0 بدل NULL عندما لا توجد مبيعات في SUM(amount)؟",
    "options": [
      "COALESCE(SUM(amount), 0)",
      "SUM(COALESCE(amount)) دون قيمة بديلة",
      "COUNT(SUM(amount))",
      "SUM(amount) IS 0"
    ],
    "answer": 0,
    "explanation": "COALESCE تستبدل NULL الناتجة عن غياب القيم بصفر عند العرض."
  },
  {
    "id": "sql-07-016",
    "topic": "Aggregate functions",
    "difficulty": "medium",
    "question": "لماذا يخطئ الشرط WHERE COUNT(*) > 5؟",
    "options": [
      "لأن COUNT لا تُستخدم إلا في SELECT",
      "لأن WHERE تصفي الصفوف قبل التجميع، وتصفية المجموعات مكانها HAVING",
      "لأن > لا تعمل مع الأعداد",
      "لأن WHERE تحتاج ORDER BY"
    ],
    "answer": 1,
    "explanation": "الدوال التجميعية لا تظهر في WHERE؛ شرط على نتيجة التجميع يُكتب في HAVING."
  },
  {
    "id": "sql-07-017",
    "topic": "Aggregate functions",
    "difficulty": "medium",
    "question": "في SQL Server تحديداً، ما قيمة AVG لعمود INT قيمتاه 1 و2، وكيف نحصل على 1.5؟",
    "options": [
      "يعيد 1.5 دائماً في كل المحركات",
      "يعيد 2 بالتقريب",
      "يعيد 1 لأن متوسط INT يبقى INT، والحل تحويل القيم إلى عدد عشري قبل AVG مثل AVG(CAST(x AS DECIMAL(10,2)))",
      "يعيد NULL"
    ],
    "answer": 2,
    "explanation": "هذا سلوك خاص بـ SQL Server: نوع ناتج AVG يتبع نوع المدخل، فالتحويل المسبق يمنع اقتطاع الكسر."
  },
  {
    "id": "sql-07-018",
    "topic": "Aggregate functions",
    "difficulty": "medium",
    "question": "قيم عمود هي NULL و7 وNULL. ما MIN وMAX له؟",
    "options": [
      "كلاهما NULL",
      "MIN هي NULL وMAX هي 7",
      "MIN هي 0 وMAX هي 7",
      "كلاهما 7، لأن NULL تُتجاهل ما دامت توجد قيمة"
    ],
    "answer": 3,
    "explanation": "MIN وMAX تتجاهلان NULL؛ ولا تعيدان NULL إلا إذا غابت كل القيم."
  },
  {
    "id": "sql-07-019",
    "topic": "Aggregate functions",
    "difficulty": "medium",
    "question": "أي تعبير يحسب إجمالي قيمة بنود الطلبات إذا كان لكل بند price وquantity؟",
    "options": [
      "SUM(price * quantity)",
      "SUM(price) * SUM(quantity)",
      "SUM(price) + SUM(quantity)",
      "AVG(price * quantity) * COUNT(price) دائماً دون انتباه لـ NULL"
    ],
    "answer": 0,
    "explanation": "يُحسب حاصل كل صف أولاً ثم يُجمع؛ ضرب المجموعين يعطي نتيجة مختلفة تماماً."
  },
  {
    "id": "sql-07-020",
    "topic": "Aggregate functions",
    "difficulty": "medium",
    "question": "ما الفرق الجوهري بين COUNT(*) وCOUNT(1)؟",
    "options": [
      "COUNT(1) تعد الصفوف التي قيمتها 1 فقط",
      "لا فرق عملياً؛ كلاهما يعد كل الصفوف",
      "COUNT(*) أبطأ دائماً بفارق كبير مضمون",
      "COUNT(1) تتجاهل الصفوف ذات NULL"
    ],
    "answer": 1,
    "explanation": "الثابت 1 ليس NULL أبداً، فعدّه يعادل عدّ الصفوف نفسها."
  },
  {
    "id": "sql-07-021",
    "topic": "Aggregate functions",
    "difficulty": "hard",
    "question": "جدول فارغ تماماً. ما قيم COUNT(*) وSUM(x) وAVG(x) في استعلام واحد دون GROUP BY؟",
    "options": [
      "0 و0 و0",
      "لا صفوف تُعاد أصلاً",
      "0 وNULL وNULL في صف واحد",
      "NULL وNULL وNULL"
    ],
    "answer": 2,
    "explanation": "العدّ على الفراغ صفر معرف، أما المجموع والمتوسط فلا قيمة لهما فيعيدان NULL."
  },
  {
    "id": "sql-07-022",
    "topic": "Aggregate functions",
    "difficulty": "hard",
    "question": "نريد متوسط درجات الناجحين فقط (score >= 50) من جدول فيه راسبون أيضاً. أي تعبير صحيح؟",
    "options": [
      "AVG(CASE WHEN score >= 50 THEN score ELSE 0 END)",
      "SUM(score) / COUNT(*) مع WHERE محذوفة",
      "AVG(score >= 50) في كل المحركات قياسياً",
      "AVG(CASE WHEN score >= 50 THEN score END)"
    ],
    "answer": 3,
    "explanation": "CASE دون ELSE يعيد NULL للراسبين فتتجاهلهم AVG؛ وضع 0 يخفض المتوسط خطأً بإدخالهم في المقام."
  },
  {
    "id": "sql-07-023",
    "topic": "Aggregate functions",
    "difficulty": "hard",
    "question": "في PostgreSQL، أي تعبير يجمع أسماء الموظفين في نص واحد مفصول بفاصلة ومرتب أبجدياً؟",
    "options": [
      "STRING_AGG(name, ', ' ORDER BY name)",
      "SUM(name)",
      "CONCAT(name) دون تجميع",
      "GROUP_CONCAT(name) بصيغة PostgreSQL الأصلية"
    ],
    "answer": 0,
    "explanation": "STRING_AGG دالة تجميعية خاصة بـ PostgreSQL وتقبل ORDER BY داخلها لضبط ترتيب الدمج."
  },
  {
    "id": "sql-07-024",
    "topic": "Aggregate functions",
    "difficulty": "hard",
    "question": "في PostgreSQL وStandard SQL، ماذا يحسب التعبير التالي؟",
    "code": "COUNT(*) FILTER (WHERE status = 'paid')",
    "options": [
      "عدد كل الصفوف بعد حذف غير المدفوعة من الجدول",
      "عدد الصفوف المدفوعة فقط ضمن المجموعة الحالية",
      "عدد الحالات المختلفة",
      "مجموع مبالغ المدفوعة"
    ],
    "answer": 1,
    "explanation": "FILTER يقيد الصفوف الداخلة في هذه الدالة التجميعية وحدها دون تصفية بقية الاستعلام."
  },
  {
    "id": "sql-07-025",
    "topic": "Aggregate functions",
    "difficulty": "hard",
    "question": "لدينا درجات x وأوزان w مختلفة لكل صف. ما صيغة المتوسط المرجح الصحيحة؟",
    "options": [
      "AVG(x) * AVG(w)",
      "SUM(x) / SUM(w)",
      "SUM(x * w) / SUM(w)",
      "AVG(x * w)"
    ],
    "answer": 2,
    "explanation": "المتوسط المرجح يزن كل قيمة بوزنها: مجموع حواصل الضرب مقسوماً على مجموع الأوزان، لا متوسط القيم وحده."
  },
  {
    "id": "sql-08-001",
    "topic": "GROUP BY and HAVING",
    "difficulty": "easy",
    "question": "ما وظيفة GROUP BY department؟",
    "options": [
      "ترتيب الصفوف بحسب department فقط",
      "حذف الصفوف المكررة من الجدول",
      "تصفية الصفوف قبل التجميع",
      "تقسيم الصفوف إلى مجموعات بحسب قيمة department لتجميع كل مجموعة على حدة"
    ],
    "answer": 3,
    "explanation": "كل قيمة مختلفة لـ department تصبح مجموعة، والدوال التجميعية تُحسب داخل كل مجموعة."
  },
  {
    "id": "sql-08-002",
    "topic": "GROUP BY and HAVING",
    "difficulty": "easy",
    "question": "ما وظيفة HAVING؟",
    "options": [
      "تصفية المجموعات بعد التجميع بحسب شرط على نتائجها",
      "تصفية الصفوف قبل التجميع",
      "ترتيب المجموعات",
      "تسمية الأعمدة المستعارة"
    ],
    "answer": 0,
    "explanation": "HAVING تعمل بعد GROUP BY والتجميع، فتختبر شروطاً مثل COUNT(*) > 5."
  },
  {
    "id": "sql-08-003",
    "topic": "GROUP BY and HAVING",
    "difficulty": "easy",
    "question": "أي عبارة تصفي الصفوف قبل التجميع وأيهما تصفي المجموعات بعده؟",
    "options": [
      "HAVING قبل التجميع، وWHERE بعده",
      "WHERE قبل التجميع، وHAVING بعده",
      "كلتاهما قبل التجميع",
      "كلتاهما بعد التجميع"
    ],
    "answer": 1,
    "explanation": "ترتيب التنفيذ المنطقي: WHERE ثم GROUP BY ثم HAVING."
  },
  {
    "id": "sql-08-004",
    "topic": "GROUP BY and HAVING",
    "difficulty": "easy",
    "question": "ماذا يحسب الاستعلام التالي لكل قسم؟",
    "code": "SELECT department, COUNT(*) FROM employees GROUP BY department",
    "options": [
      "العدد الكلي للموظفين في صف واحد",
      "عدد الأقسام المختلفة فقط",
      "عدد الموظفين في كل قسم",
      "متوسط الرواتب لكل قسم"
    ],
    "answer": 2,
    "explanation": "COUNT(*) داخل كل مجموعة تعد صفوف ذلك القسم وحده."
  },
  {
    "id": "sql-08-005",
    "topic": "GROUP BY and HAVING",
    "difficulty": "easy",
    "question": "ماذا يعني GROUP BY city, status؟",
    "options": [
      "مجموعتان منفصلتان: واحدة للمدينة وأخرى للحالة",
      "تجميع بحسب city فقط وتجاهل status",
      "ترتيب بحسب city ثم status دون تجميع",
      "مجموعة لكل تركيبة مختلفة من قيمتي city وstatus معاً"
    ],
    "answer": 3,
    "explanation": "المفاتيح المتعددة تعرّف المجموعة باجتماع قيمها كلها."
  },
  {
    "id": "sql-08-006",
    "topic": "GROUP BY and HAVING",
    "difficulty": "easy",
    "question": "كيف يتعامل GROUP BY مع قيم NULL في مفتاح التجميع؟",
    "options": [
      "يضع كل الصفوف ذات NULL في مجموعة واحدة",
      "يستبعدها من النتيجة",
      "يجعل كل NULL مجموعة مستقلة",
      "يسبب خطأ"
    ],
    "answer": 0,
    "explanation": "لأغراض التجميع تُعامل قيم NULL كلها كأنها متساوية، فتشكل مجموعة واحدة."
  },
  {
    "id": "sql-08-007",
    "topic": "GROUP BY and HAVING",
    "difficulty": "easy",
    "question": "في Standard SQL، عمود يظهر في SELECT مع GROUP BY department ودون دالة تجميعية، ما شرطه؟",
    "options": [
      "أن يكون أول عمود في الجدول",
      "أن يكون ضمن مفاتيح GROUP BY (أو معتمداً وظيفياً عليها)",
      "لا شرط؛ أي عمود مسموح دائماً",
      "أن يكون من نوع نصي"
    ],
    "answer": 1,
    "explanation": "قيمة العمود غير المجمع يجب أن تكون واحدة محددة لكل مجموعة، لذا يجب أن يكون مفتاح تجميع."
  },
  {
    "id": "sql-08-008",
    "topic": "GROUP BY and HAVING",
    "difficulty": "easy",
    "question": "ماذا يعني HAVING COUNT(*) > 5 بعد GROUP BY department؟",
    "options": [
      "إبقاء أول 5 أقسام",
      "إبقاء الصفوف الخمسة الأولى من كل قسم",
      "إبقاء الأقسام التي عدد صفوفها أكثر من 5 فقط",
      "حذف الأقسام ذات 5 موظفين من الجدول"
    ],
    "answer": 2,
    "explanation": "الشرط يُختبر على كل مجموعة بعد عدّ صفوفها."
  },
  {
    "id": "sql-08-009",
    "topic": "GROUP BY and HAVING",
    "difficulty": "medium",
    "question": "جدول مبيعات فيه صفوف ملغاة status='cancelled'. ما أثر WHERE status <> 'cancelled' قبل GROUP BY product مع COUNT(*)؟",
    "options": [
      "تُعدّ ثم تُحذف مجموعاتها بـ HAVING تلقائياً",
      "لا أثر؛ COUNT(*) تعد كل شيء",
      "تتحول الملغاة إلى مجموعة NULL",
      "الملغاة لا تدخل العدّ أصلاً لأنها صُفيت قبل التجميع"
    ],
    "answer": 3,
    "explanation": "WHERE تسبق التجميع، فالصفوف المصفاة لا تساهم في أي دالة تجميعية."
  },
  {
    "id": "sql-08-010",
    "topic": "GROUP BY and HAVING",
    "difficulty": "medium",
    "question": "هل يجوز أن يستخدم HAVING دالة تجميعية غير ظاهرة في SELECT؟",
    "code": "SELECT department FROM employees GROUP BY department HAVING AVG(salary) > 5000",
    "options": [
      "نعم، شرط HAVING لا يشترط عرض الدالة في النتيجة",
      "لا، يجب عرض كل دالة مستخدمة",
      "نعم، بشرط ORDER BY على الدالة",
      "لا، إلا مع DISTINCT"
    ],
    "answer": 0,
    "explanation": "HAVING يختبر نتائج التجميع سواء عُرضت أم لا."
  },
  {
    "id": "sql-08-011",
    "topic": "GROUP BY and HAVING",
    "difficulty": "medium",
    "question": "كيف نجمع المبيعات بحسب سنة تاريخ البيع في Standard SQL؟",
    "options": [
      "GROUP BY sold_at YEAR",
      "GROUP BY EXTRACT(YEAR FROM sold_at)",
      "GROUP BY YEAR(sold_at) بصيغة قياسية في كل المحركات",
      "HAVING YEAR(sold_at)"
    ],
    "answer": 1,
    "explanation": "EXTRACT هي الصيغة القياسية لاستخراج جزء من التاريخ، والتجميع يكون على التعبير الناتج."
  },
  {
    "id": "sql-08-012",
    "topic": "GROUP BY and HAVING",
    "difficulty": "medium",
    "question": "ماذا تضيف GROUP BY ROLLUP (region, city) مقارنة بالتجميع العادي بهما؟",
    "options": [
      "ترتيباً تصاعدياً فقط",
      "حذف المجموعات الصغيرة",
      "صفوف مجاميع فرعية لكل region وصف مجموع كلي، إضافة إلى مجموعات (region, city)",
      "تجميعاً بحسب city فقط"
    ],
    "answer": 2,
    "explanation": "ROLLUP يولّد مستويات تجميع هرمية: التفصيل ثم المجاميع الفرعية ثم الكلي."
  },
  {
    "id": "sql-08-013",
    "topic": "GROUP BY and HAVING",
    "difficulty": "medium",
    "question": "ماذا تفعل GROUP BY GROUPING SETS ((region), (city), ())؟",
    "options": [
      "تجمع بحسب region وcity معاً فقط",
      "تختار أول مجموعة مفاتيح فقط",
      "تصفي المجموعات الفارغة",
      "تجمع بحسب كل مجموعة مفاتيح مذكورة على حدة، و() تعني المجموع الكلي"
    ],
    "answer": 3,
    "explanation": "GROUPING SETS تتيح تحديد مستويات التجميع المطلوبة صراحة في استعلام واحد."
  },
  {
    "id": "sql-08-014",
    "topic": "GROUP BY and HAVING",
    "difficulty": "medium",
    "question": "كم مستوى تجميع تولّد GROUP BY CUBE (a, b)؟",
    "options": [
      "أربعة: (a,b) و(a) و(b) والمجموع الكلي ()",
      "مستوى واحداً (a,b)",
      "مستويين فقط",
      "ثلاثة دون المجموع الكلي"
    ],
    "answer": 0,
    "explanation": "CUBE يولّد كل تركيبات المفاتيح الممكنة، وعددها 2 أس عدد المفاتيح."
  },
  {
    "id": "sql-08-015",
    "topic": "GROUP BY and HAVING",
    "difficulty": "medium",
    "question": "في MySQL يجوز HAVING على الاسم المستعار مثل HAVING total > 100 حيث total alias في SELECT. ما وضع ذلك قياسياً وفي PostgreSQL؟",
    "options": [
      "مسموح في كل المحركات بالمعيار نفسه",
      "هو امتداد خاص بـ MySQL؛ قياسياً وفي PostgreSQL يُعاد كتابة التعبير التجميعي في HAVING",
      "ممنوع حتى في MySQL",
      "مسموح بشرط ORDER BY فقط"
    ],
    "answer": 1,
    "explanation": "الاعتماد على alias في HAVING يقلل قابلية النقل؛ الصيغة المحمولة تكرار التعبير نفسه."
  },
  {
    "id": "sql-08-016",
    "topic": "GROUP BY and HAVING",
    "difficulty": "medium",
    "question": "جدول employees مفتاحه الأساسي id. لماذا يجوز في PostgreSQL كتابة SELECT id, name, COUNT(*) ... GROUP BY id؟",
    "options": [
      "لأن name عمود نصي دائماً مسموح",
      "لأن COUNT(*) تلغي قواعد GROUP BY",
      "لأن name معتمدة وظيفياً على المفتاح الأساسي id، فقيمتها واحدة لكل مجموعة",
      "لأنه لا يجوز ويخطئ دائماً"
    ],
    "answer": 2,
    "explanation": "التجميع بالمفتاح الأساسي يجعل بقية أعمدة الصف محددة القيمة، فيسمح بها المحرك."
  },
  {
    "id": "sql-08-017",
    "topic": "GROUP BY and HAVING",
    "difficulty": "medium",
    "question": "ماذا يفعل HAVING دون GROUP BY، مثل SELECT COUNT(*) FROM t HAVING COUNT(*) > 10؟",
    "options": [
      "يخطئ لأن HAVING تشترط GROUP BY دائماً",
      "يجمع بحسب كل عمود تلقائياً",
      "يصفي الصفوف قبل العدّ",
      "يعامل الجدول كله مجموعة واحدة ويعيد الصف فقط إذا تحقق الشرط"
    ],
    "answer": 3,
    "explanation": "دون GROUP BY توجد مجموعة واحدة شاملة، وHAVING يقرر إظهار صفها أو إخفاءه."
  },
  {
    "id": "sql-08-018",
    "topic": "GROUP BY and HAVING",
    "difficulty": "medium",
    "question": "مجموعة فيها قيم user_id: ‏1، 1، 2، NULL. ما COUNT(DISTINCT user_id) لهذه المجموعة؟",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "answer": 0,
    "explanation": "DISTINCT يزيل تكرار 1، وNULL لا تُحسب، فيبقى مستخدمان مختلفان."
  },
  {
    "id": "sql-08-019",
    "topic": "GROUP BY and HAVING",
    "difficulty": "medium",
    "question": "نريد الأقسام التي مجموع رواتبها يتجاوز 100000، لا متوسطها. أي شرط صحيح؟",
    "options": [
      "HAVING AVG(salary) > 100000",
      "HAVING SUM(salary) > 100000",
      "WHERE SUM(salary) > 100000",
      "HAVING COUNT(salary) > 100000"
    ],
    "answer": 1,
    "explanation": "الشرط على المجموع الكلي للمجموعة، فيُستخدم SUM داخل HAVING لا AVG ولا WHERE."
  },
  {
    "id": "sql-08-020",
    "topic": "GROUP BY and HAVING",
    "difficulty": "hard",
    "question": "في MySQL مع تفعيل ONLY_FULL_GROUP_BY، ماذا يحدث لاستعلام SELECT department, name, COUNT(*) FROM employees GROUP BY department؟",
    "options": [
      "يعيد اسماً عشوائياً من كل قسم دون تحذير",
      "يعيد أول اسم أبجدياً تلقائياً",
      "يُرفض بخطأ لأن name ليست مفتاح تجميع ولا مجمعة ولا معتمدة وظيفياً على department",
      "يحذف عمود name من النتيجة بصمت"
    ],
    "answer": 2,
    "explanation": "هذا الوضع يمنع اختيار قيم غير محددة من المجموعة، وهو السلوك القياسي السليم."
  },
  {
    "id": "sql-08-021",
    "topic": "GROUP BY and HAVING",
    "difficulty": "hard",
    "question": "شرطان: WHERE department = 'Sales' قبل التجميع، وHAVING department = 'Sales' بعده، مع GROUP BY department. ما العلاقة بينهما؟",
    "options": [
      "النتيجتان مختلفتان دائماً",
      "HAVING أسرع دائماً لأنها بعد التجميع",
      "WHERE لا يجوز على مفتاح التجميع",
      "النتيجة واحدة لأن department مفتاح التجميع، لكن WHERE أبكر وأكفأ عادة لأنه يقلل الصفوف قبل التجميع"
    ],
    "answer": 3,
    "explanation": "على مفتاح التجميع نفسه يتكافأ الشرطان منطقياً، والتقديم إلى WHERE يقلل العمل."
  },
  {
    "id": "sql-08-022",
    "topic": "GROUP BY and HAVING",
    "difficulty": "hard",
    "question": "في نتائج ROLLUP تظهر NULL في مفتاح التجميع لصفوف المجاميع الفرعية. كيف نميزها عن مجموعة NULL حقيقية في البيانات؟",
    "options": [
      "باستخدام دالة GROUPING(department) التي تعيد 1 لصفوف المجموع الفرعي",
      "بمقارنة department = NULL",
      "بالاعتماد على ترتيب الصفوف",
      "لا يمكن التمييز إطلاقاً"
    ],
    "answer": 0,
    "explanation": "GROUPING تخبر هل NULL ناتجة عن مستوى تجميع أعلى أم قيمة أصلية في البيانات."
  },
  {
    "id": "sql-08-023",
    "topic": "GROUP BY and HAVING",
    "difficulty": "hard",
    "question": "ربطنا orders مع order_items بعلاقة واحد لمتعدد ثم حسبنا SUM(orders.total) مجمعاً بحسب العميل فتضخم المجموع. ما السبب والحل؟",
    "options": [
      "SUM لا تعمل بعد JOIN أصلاً",
      "كل طلب تكرر بعدد بنوده فتضاعف total؛ الحل تجميع الطلبات أولاً في استعلام فرعي أو جمع من جدول البنود نفسه",
      "الحل إضافة DISTINCT إلى SELECT فقط دائماً",
      "السبب غياب ORDER BY"
    ],
    "answer": 1,
    "explanation": "تضخم الربط (fanout) يكرر قيم الجدول الأب؛ التجميع المسبق قبل الربط يمنع العدّ المضاعف."
  },
  {
    "id": "sql-08-024",
    "topic": "GROUP BY and HAVING",
    "difficulty": "hard",
    "question": "كيف نحسب لكل قسم عدد الموظفين بدوام كامل وبدوام جزئي في صف واحد؟",
    "options": [
      "COUNT(*) مرتين مع WHERE مختلفة في الاستعلام نفسه",
      "GROUP BY department, type ثم دمج الصفوف يدوياً في SQL دون تجميع شرطي",
      "SUM(CASE WHEN type = 'full' THEN 1 ELSE 0 END) وSUM(CASE WHEN type = 'part' THEN 1 ELSE 0 END) مع GROUP BY department",
      "HAVING type = 'full' AND type = 'part'"
    ],
    "answer": 2,
    "explanation": "التجميع الشرطي بـ CASE يحوّل الفئات إلى أعمدة داخل المجموعة الواحدة."
  },
  {
    "id": "sql-08-025",
    "topic": "GROUP BY and HAVING",
    "difficulty": "hard",
    "question": "نريد كل العملاء مع عدد طلباتهم، بمن فيهم من لا طلبات له بصفر. أي صيغة صحيحة؟",
    "options": [
      "INNER JOIN مع COUNT(*)",
      "LEFT JOIN مع COUNT(*) لأنها تعطي صفراً لغير المطابق",
      "GROUP BY على orders فقط",
      "LEFT JOIN orders ON orders.customer_id = customers.id مع GROUP BY customers.id وCOUNT(orders.id)"
    ],
    "answer": 3,
    "explanation": "LEFT JOIN يُبقي العميل بلا طلبات، وCOUNT(orders.id) تعدّ NULL صفراً بينما COUNT(*) تعدّ الصف المُبقى واحداً خطأً."
  },
  {
    "id": "sql-09-001",
    "topic": "JOINs",
    "difficulty": "easy",
    "question": "ما النتيجة الأساسية لاستخدام INNER JOIN بين جدولين؟",
    "options": [
      "إرجاع الصفوف التي تحقق شرط الربط فقط",
      "إرجاع كل صفوف الجدول الأيسر حتى دون مقابل",
      "إرجاع كل صفوف الجدولين حتى دون مقابل",
      "إرجاع حاصل ضرب صفوف الجدولين كاملاً"
    ],
    "answer": 0,
    "explanation": "INNER JOIN يحتفظ فقط بالأزواج التي يكون شرط ON لها TRUE، ويستبعد الصفوف غير المتطابقة من الطرفين."
  },
  {
    "id": "sql-09-002",
    "topic": "JOINs",
    "difficulty": "easy",
    "question": "جدول customers فيه عميل بلا أي طلب في orders. ماذا يفعل LEFT JOIN من customers إلى orders مع هذا العميل؟",
    "code": "SELECT c.name, o.id FROM customers c LEFT JOIN orders o ON o.customer_id = c.id;",
    "options": [
      "يختفي من النتيجة نهائياً",
      "يظهر بعدد صفوف orders كلها",
      "يظهر مرة واحدة وتكون أعمدة orders بقيمة NULL",
      "يظهر مرة واحدة وتُنسخ بيانات أول طلب له"
    ],
    "answer": 2,
    "explanation": "LEFT JOIN يحفظ كل صفوف الطرف الأيسر؛ وعند غياب مقابل تُملأ أعمدة الطرف الأيمن بـ NULL."
  },
  {
    "id": "sql-09-003",
    "topic": "JOINs",
    "difficulty": "easy",
    "question": "ما الفرق الجوهري بين RIGHT JOIN وLEFT JOIN؟",
    "options": [
      "RIGHT JOIN أسرع دائماً من LEFT JOIN",
      "RIGHT JOIN يحفظ كل صفوف الجدول الأيمن، وLEFT JOIN يحفظ كل صفوف الأيسر",
      "RIGHT JOIN يمنع تكرار الصفوف وLEFT JOIN لا يمنعه",
      "لا فرق إطلاقاً حتى في الصفوف غير المتطابقة"
    ],
    "answer": 1,
    "explanation": "الفرق في الطرف المحفوظ كاملاً عند غياب التطابق؛ ويمكن تحويل أحدهما إلى الآخر بتبديل ترتيب الجدولين."
  },
  {
    "id": "sql-09-004",
    "topic": "JOINs",
    "difficulty": "easy",
    "question": "متى يكون FULL OUTER JOIN هو الاختيار المناسب؟",
    "options": [
      "عند الحاجة إلى المتطابق فقط",
      "عند توليد كل التركيبات الممكنة",
      "عند ربط الجدول بنفسه فقط",
      "عند الحاجة إلى المتطابق وغير المتطابق من الطرفين معاً"
    ],
    "answer": 3,
    "explanation": "FULL OUTER JOIN يجمع نتائج الحفظ من الطرفين: المتطابقات، وغير المتطابق من اليسار، وغير المتطابق من اليمين."
  },
  {
    "id": "sql-09-005",
    "topic": "JOINs",
    "difficulty": "easy",
    "question": "جدول sizes فيه 3 صفوف وجدول colors فيه 4 صفوف. كم صفاً ينتج عن CROSS JOIN بينهما؟",
    "code": "SELECT * FROM sizes CROSS JOIN colors;",
    "options": [
      "12 صفاً",
      "7 صفوف",
      "3 صفوف",
      "4 صفوف"
    ],
    "answer": 0,
    "explanation": "CROSS JOIN ينتج الجداء الديكارتي: كل صف من الأول مع كل صف من الثاني، أي 3×4=12."
  },
  {
    "id": "sql-09-006",
    "topic": "JOINs",
    "difficulty": "easy",
    "question": "ما المقصود بـ Self Join؟",
    "options": [
      "ربط جدولين لهما البنية نفسها حتماً",
      "نسخ الجدول قبل ربطه بجدول آخر",
      "ربط الجدول بنفسه باستخدام أسماء مستعارة مختلفة لأدواره",
      "ربط كل صف بنفسه فقط دون أي صف آخر"
    ],
    "answer": 2,
    "explanation": "في Self Join يظهر الجدول نفسه مرتين منطقياً، مثل employees كموظفين وكمديرين، وتميّز الأسماء المستعارة بين الدورين."
  },
  {
    "id": "sql-09-007",
    "topic": "JOINs",
    "difficulty": "easy",
    "question": "ما وظيفة شرط ON في عبارة JOIN؟",
    "options": [
      "ترتيب النتيجة النهائية تصاعدياً",
      "تحديد كيفية مطابقة صفوف الجدولين ببعضها",
      "تحديد الأعمدة المعروضة فقط",
      "تجميع الصفوف قبل عرضها"
    ],
    "answer": 1,
    "explanation": "ON يعرّف علاقة المطابقة بين الصفوف، مثل تساوي المفتاح الخارجي مع المفتاح الأساسي."
  },
  {
    "id": "sql-09-008",
    "topic": "JOINs",
    "difficulty": "easy",
    "question": "ماذا يحدث غالباً إذا كتبت ربطاً بين جدولين دون أي شرط ربط؟",
    "code": "SELECT * FROM customers, orders;",
    "options": [
      "يربط المحرك تلقائياً بالمفاتيح الأساسية",
      "تظهر الصفوف المتطابقة فقط",
      "يُرفض الاستعلام في كل محركات SQL",
      "ينتج جداء ديكارتي يجمع كل عميل مع كل طلب"
    ],
    "answer": 3,
    "explanation": "الفاصلة بين الجدولين دون شرط تعادل CROSS JOIN، وهي مصدر شائع لانفجار عدد الصفوف غير المقصود."
  },
  {
    "id": "sql-09-009",
    "topic": "JOINs",
    "difficulty": "easy",
    "question": "لماذا نستخدم أسماء مستعارة مثل c وo لجدولين في استعلام ربط؟",
    "code": "SELECT c.name, o.total FROM customers c JOIN orders o ON o.customer_id = c.id;",
    "options": [
      "لتمييز مصدر كل عمود واختصار الإشارة إلى الجداول",
      "لإنشاء نسخ دائمة من الجداول",
      "لمنع تكرار الصفوف في النتيجة",
      "لتحويل الربط إلى LEFT JOIN تلقائياً"
    ],
    "answer": 0,
    "explanation": "الاسم المستعار يعرّف نسخة منطقية من الجدول داخل الاستعلام، ويجعل تأهيل الأعمدة واضحاً ومختصراً."
  },
  {
    "id": "sql-09-010",
    "topic": "JOINs",
    "difficulty": "easy",
    "question": "صف واحد في departments يقابله 3 صفوف في employees، وصف آخر يقابله صفان. كم صفاً ينتج عن INNER JOIN بينهما على معرف القسم؟",
    "options": [
      "2 صفان",
      "6 صفوف",
      "5 صفوف",
      "3 صفوف"
    ],
    "answer": 2,
    "explanation": "كل تطابق ينتج صفاً: 3 تطابقات للقسم الأول + تطابقان للثاني = 5."
  },
  {
    "id": "sql-09-011",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "جدول customers LEFT JOIN orders، ثم أضفت WHERE o.status = 'paid'. ما أثر هذا الشرط في العملاء بلا طلبات مدفوعة؟",
    "code": "SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.status = 'paid';",
    "options": [
      "يبقون مع NULL في أعمدة orders",
      "يختفون، فيصبح السلوك عملياً كـ INNER JOIN بالنسبة لهم",
      "يبقون لأن WHERE تُنفّذ قبل JOIN دائماً",
      "يتكررون بعدد الطلبات غير المدفوعة"
    ],
    "answer": 1,
    "explanation": "لغير المتطابقين تكون o.status بقيمة NULL، والمقارنة مع 'paid' تعطي UNKNOWN فتستبعد WHERE الصف؛ لذلك يضيع حفظ LEFT JOIN."
  },
  {
    "id": "sql-09-012",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "تريد كل العملاء، مع طلباتهم المدفوعة فقط إن وجدت. أين تضع شرط status = 'paid'؟",
    "code": "SELECT c.name, o.id FROM customers c LEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'paid';",
    "options": [
      "داخل WHERE بعد الربط",
      "داخل ORDER BY",
      "داخل SELECT فقط دون ON أو WHERE",
      "داخل ON مع شرط الربط"
    ],
    "answer": 3,
    "explanation": "وضعه في ON يقيّد ما يُعدّ تطابقاً مع بقاء العميل غير المتطابق، أما WHERE فتستبعد العميل نفسه."
  },
  {
    "id": "sql-09-013",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "أي نمط يجد العملاء الذين ليس لهم أي طلب؟",
    "code": "SELECT c.* FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;",
    "options": [
      "LEFT JOIN ثم فحص مفتاح الطرف الأيمن IS NULL",
      "INNER JOIN ثم فحص o.id IS NULL",
      "CROSS JOIN ثم فحص o.id IS NULL",
      "LEFT JOIN ثم فحص c.id IS NULL"
    ],
    "answer": 0,
    "explanation": "هذا Anti-Join: LEFT JOIN يحفظ العملاء، وغياب الطلب يجعل o.id بقيمة NULL فيلتقطه الشرط."
  },
  {
    "id": "sql-09-014",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "لربط orders بـ customers ثم بـ cities عبر customers.city_id، ما الصحيح؟",
    "code": "SELECT o.id, c.name, ci.name FROM orders o JOIN customers c ON c.id = o.customer_id JOIN cities ci ON ci.id = c.city_id;",
    "options": [
      "يكفي شرط واحد في آخر JOIN لكل الجداول",
      "يجب استخدام CROSS JOIN للجدول الثالث دائماً",
      "كل JOIN له شرطه الخاص، وتُبنى النتيجة خطوة بعد خطوة",
      "لا يمكن ربط أكثر من جدولين في استعلام واحد"
    ],
    "answer": 2,
    "explanation": "الربط متعدد الجداول سلسلة من عمليات ربط ثنائية، ولكل خطوة شرط ON يصف علاقتها بما قبلها."
  },
  {
    "id": "sql-09-015",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "أي حالة تتطلب شرط ربط غير مساواة (Inequality Join)؟",
    "options": [
      "إيجاد طلبات كل عميل بمعرفه",
      "إيجاد المنتجات التي يقع سعرها داخل نطاق سعري من جدول النطاقات",
      "إيجاد موظفي كل قسم بمعرف القسم",
      "إيجاد مدير كل موظف بمعرف المدير"
    ],
    "answer": 1,
    "explanation": "عندما تكون العلاقة نطاقاً مثل price BETWEEN min_price AND max_price لا مساواة مفاتيح، نستخدم شروط مقارنة في ON."
  },
  {
    "id": "sql-09-016",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "جدول employees فيه manager_id يشير إلى id في الجدول نفسه، والمدير العام manager_id له NULL. أي ربط يعرض كل الموظفين مع اسم مديرهم إن وجد؟",
    "code": "SELECT e.name, m.name AS manager FROM employees e LEFT JOIN employees m ON m.id = e.manager_id;",
    "options": [
      "INNER Self Join بشرط e.id = m.id",
      "CROSS JOIN بين employees ونفسه",
      "RIGHT JOIN بشرط e.manager_id = m.manager_id",
      "LEFT Self Join بحيث يكون e الموظف وm المدير"
    ],
    "answer": 3,
    "explanation": "LEFT JOIN يحفظ المدير العام رغم غياب مدير له، والأسماء المستعارة تميز دور الموظف عن دور المدير."
  },
  {
    "id": "sql-09-017",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "في FULL OUTER JOIN بين جدولين على id، وتريد عمود معرف واحداً لا يكون NULL للمتطابق وغير المتطابق، ما الأداة المناسبة؟",
    "code": "SELECT COALESCE(a.id, b.id) AS id FROM a FULL JOIN b ON b.id = a.id;",
    "options": [
      "COALESCE لاختيار القيمة غير الخالية من الطرفين",
      "COUNT لعدّ المعرفات",
      "DISTINCT لحذف قيم NULL",
      "CASE WHEN a.id = b.id فقط دون بديل"
    ],
    "answer": 0,
    "explanation": "غير المتطابق من اليسار له b.id خالٍ والعكس، وCOALESCE تلتقط القيمة الموجودة أياً كان طرفها."
  },
  {
    "id": "sql-09-018",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "الاستعلام A RIGHT JOIN B ON شرط. ما المكافئ له تماماً؟",
    "options": [
      "A LEFT JOIN B ON الشرط نفسه",
      "A INNER JOIN B ON الشرط نفسه",
      "B LEFT JOIN A ON الشرط نفسه",
      "B CROSS JOIN A"
    ],
    "answer": 2,
    "explanation": "تبديل موضعي الجدولين مع قلب اتجاه الحفظ يعطي النتيجة نفسها؛ لذلك يُفضّل غالباً توحيد الأسلوب على LEFT JOIN."
  },
  {
    "id": "sql-09-019",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "جدول order_items مفتاحه الأساسي مركّب من (order_id, product_id)، وجدول shipments يحمل العمودين. ما شرط الربط الصحيح لمطابقة بند بعينه؟",
    "options": [
      "المساواة على order_id فقط",
      "المساواة على العمودين معاً بـ AND",
      "المساواة على product_id فقط",
      "المساواة على أيٍّ منهما بـ OR"
    ],
    "answer": 1,
    "explanation": "المفتاح المركّب لا يحدد الصف إلا باجتماع أجزائه، فالمطابقة على جزء واحد تخلط بنوداً مختلفة."
  },
  {
    "id": "sql-09-020",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "جدولا customers وorders فيهما عمود باسم id. لماذا يفشل SELECT id بعد ربطهما عادة؟",
    "options": [
      "لأن id كلمة محجوزة لا تُعرض",
      "لأن الربط يحذف أعمدة id تلقائياً",
      "لأن SELECT لا تقبل أعمدة من جدولين",
      "لأن id غامض: لا يعرف المحرك أي جدول تقصد"
    ],
    "answer": 3,
    "explanation": "عند تشابه أسماء الأعمدة يجب تأهيل العمود باسم جدوله أو اسمه المستعار مثل c.id."
  },
  {
    "id": "sql-09-021",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "عميل بلا طلبات ظهر في LEFT JOIN مع orders. ما قيمة COUNT(*) وCOUNT(o.id) لهذا العميل عند التجميع بـ GROUP BY c.id؟",
    "options": [
      "COUNT(*) تساوي 1 وCOUNT(o.id) تساوي 0",
      "كلاهما 0",
      "كلاهما 1",
      "COUNT(*) تساوي 0 وCOUNT(o.id) تساوي 1"
    ],
    "answer": 0,
    "explanation": "الصف المحفوظ موجود فيعدّه COUNT(*)، بينما COUNT(o.id) يتجاهل NULL فيعطي صفراً؛ لذلك يُستخدم الثاني لعدّ الطلبات."
  },
  {
    "id": "sql-09-022",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "ربط customers بـ orders أعاد اسم العميل مكرراً بعدد طلباته، وتريد أسماء العملاء الذين طلبوا مرة واحدة على الأقل دون تكرار. ما الحل الأنسب؟",
    "code": "SELECT DISTINCT c.name FROM customers c JOIN orders o ON o.customer_id = c.id;",
    "options": [
      "إضافة ORDER BY c.name",
      "تحويل الربط إلى CROSS JOIN",
      "DISTINCT على أعمدة العميل، أو EXISTS بدل الربط",
      "إضافة LIMIT 1"
    ],
    "answer": 2,
    "explanation": "التكرار ناتج عن علاقة واحد-لكثير؛ DISTINCT يزيله من العرض، وEXISTS يتجنبه أصلاً لأنه لا يضاعف صفوف العميل."
  },
  {
    "id": "sql-09-023",
    "topic": "JOINs",
    "difficulty": "medium",
    "question": "تريد مجموع مبالغ طلبات كل عميل، فربطت customers بـ orders ثم order_items وجمعت o.total. ما الخطر؟",
    "options": [
      "يختفي العملاء بلا طلبات فقط",
      "يتضاعف o.total بعدد بنود كل طلب فيتضخم المجموع",
      "يُجمع المبلغ مرة واحدة دائماً مهما تكرر الصف",
      "تتحول المبالغ إلى NULL"
    ],
    "answer": 1,
    "explanation": "هذا Fan-out: كل طلب يتكرر بعدد بنوده، فيُجمع إجماليه مرات عدة. الحل تجميع كل مستوى على حدة قبل الربط."
  },
  {
    "id": "sql-09-024",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "عميل له طلبان، وله أيضاً 3 عناوين في addresses. ربطت customers بـ orders وبـ addresses في استعلام واحد. كم صفاً يظهر لهذا العميل؟",
    "options": [
      "5 صفوف",
      "2 صفان",
      "3 صفوف",
      "6 صفوف"
    ],
    "answer": 3,
    "explanation": "ربط علاقتين واحد-لكثير مستقلتين يضرب الصفوف: كل طلب يقترن بكل عنوان، 2×3=6، وهو Fan Trap الشهير."
  },
  {
    "id": "sql-09-025",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "ما أثر إضافة INNER JOIN ثالث على نتيجة LEFT JOIN سابقة؟",
    "code": "SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id JOIN payments p ON p.order_id = o.id;",
    "options": [
      "العملاء بلا طلبات يختفون لأن o.id الخالي لا يطابق أي دفعة",
      "يبقى كل العملاء لأن LEFT JOIN الأول يحميهم من كل ما بعده",
      "يتكرر العملاء بلا طلبات بعدد الدفعات",
      "تتحول الدفعات إلى NULL للعملاء بلا طلبات"
    ],
    "answer": 0,
    "explanation": "INNER JOIN اللاحق يصفّي النتيجة الوسيطة؛ الصفوف المحفوظة بـ NULL لا تحقق شرطه فتُستبعد، فيضيع أثر الحفظ."
  },
  {
    "id": "sql-09-026",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "جدول A فيه id قيمه 1 و2 و3، وجدول B فيه 2 و3 و4. كم صفاً ينتج عن FULL OUTER JOIN على id؟",
    "options": [
      "3 صفوف",
      "6 صفوف",
      "4 صفوف",
      "2 صفان"
    ],
    "answer": 2,
    "explanation": "متطابقان (2 و3) + غير متطابق من A وهو 1 + غير متطابق من B وهو 4 = 4 صفوف."
  },
  {
    "id": "sql-09-027",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "لإيجاد أزواج موظفين من القسم نفسه دون تكرار الزوج بترتيب معكوس ودون إقران الموظف بنفسه، أي شرط Self Join يحقق ذلك؟",
    "code": "SELECT a.name, b.name FROM employees a JOIN employees b ON a.department_id = b.department_id AND a.id < b.id;",
    "options": [
      "a.id <> b.id مع تساوي القسم",
      "a.id < b.id مع تساوي القسم",
      "a.id = b.id مع تساوي القسم",
      "a.id > b.id OR a.id < b.id مع تساوي القسم"
    ],
    "answer": 1,
    "explanation": "شرط أصغر من يختار اتجاهاً واحداً لكل زوج ويستبعد إقران الصف بنفسه، بينما <> يعطي الزوج مرتين."
  },
  {
    "id": "sql-09-028",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "تريد توليد كل تركيبات مقاس×لون لمنتج، وكل تركيبة صف مستقل. أي ربط مناسب ولماذا؟",
    "options": [
      "INNER JOIN لأنه يولّد كل التركيبات",
      "LEFT JOIN لأنه يحفظ المقاسات",
      "FULL JOIN لأنه يجمع الطرفين",
      "CROSS JOIN لأنه يولّد كل التركيبات قصداً"
    ],
    "answer": 3,
    "explanation": "هذه من الحالات المشروعة للجداء الديكارتي: المطلوب فعلاً كل زوج ممكن من القيمتين."
  },
  {
    "id": "sql-09-029",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "شرط ON فيه OR: ‏ON o.customer_id = c.id OR o.referrer_id = c.id، وزوج صفوف يحقق الشقين معاً. كم مرة يظهر هذا الزوج؟",
    "options": [
      "مرة واحدة، لأن الزوج يُقيّم مرة واحدة",
      "مرتين، مرة لكل شق محقق",
      "لا يظهر لأن OR تلغي التطابق",
      "يظهر بعدد أعمدة الجدولين"
    ],
    "answer": 0,
    "explanation": "الربط يفحص كل زوج صفوف مرة واحدة؛ تحقق الشرط المركّب ينتج صفاً واحداً مهما تعددت الشقوق المحققة."
  },
  {
    "id": "sql-09-030",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "ما الفرق العملي بين Anti-Join بـ LEFT JOIN ... IS NULL وبين NOT EXISTS عند وجود صفوف مكررة في الجدول الأيمن؟",
    "options": [
      "LEFT JOIN يكرر الصف بعدد مقابلاته المكررة دائماً",
      "NOT EXISTS يعيد الصفوف المتطابقة بدل غير المتطابقة",
      "كلاهما يعيد صفوف اليسار غير المتطابقة دون تكرار ناتج عن اليمين",
      "LEFT JOIN لا يعمل إلا إذا كان اليمين بلا تكرار"
    ],
    "answer": 2,
    "explanation": "غير المتطابق لا مقابل له أصلاً فلا تكرار؛ الصيغتان متكافئتان هنا، ويُختار بينهما للوضوح والأداء."
  },
  {
    "id": "sql-09-031",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "لماذا تُفضّل EXISTS على JOIN عندما تريد العملاء الذين لهم طلب واحد على الأقل دون أي بيانات من الطلب؟",
    "options": [
      "EXISTS أسرع دائماً في كل المحركات والبيانات",
      "EXISTS تختبر الوجود فقط فلا تضاعف صف العميل بعدد طلباته",
      "JOIN لا يستطيع اختبار وجود طلبات",
      "EXISTS ترجع بيانات الطلبات أيضاً"
    ],
    "answer": 1,
    "explanation": "JOIN ينتج صفاً لكل تطابق فيحتاج إزالة تكرار، بينما EXISTS Semi-Join يعيد صف العميل مرة واحدة."
  },
  {
    "id": "sql-09-032",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "تريد لكل عميل مجموع طلباته وعدد عناوينه معاً دون تضخيم. ما التصميم الصحيح؟",
    "options": [
      "ربط الجداول الثلاثة مباشرة ثم SUM وCOUNT مع DISTINCT على المبالغ",
      "استخدام CROSS JOIN ثم GROUP BY",
      "جمع المبالغ قبل الربط في SELECT دون تجميع",
      "تجميع orders وaddresses كلاً على حدة في استعلامات فرعية أو CTE ثم ربط النتيجتين بالعميل"
    ],
    "answer": 3,
    "explanation": "التجميع المسبق لكل علاقة واحد-لكثير يمنع ضرب الصفوف، فتصل إلى الربط صف واحد لكل عميل من كل طرف."
  },
  {
    "id": "sql-09-033",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "جدول bookings فيه start_at وend_at لحجوزات قاعات. أي شرط يجد الحجوزات المتداخلة زمنياً في القاعة نفسها؟",
    "code": "SELECT a.id, b.id FROM bookings a JOIN bookings b ON a.room_id = b.room_id AND a.id < b.id AND a.start_at < b.end_at AND b.start_at < a.end_at;",
    "options": [
      "تساوي القاعة مع تقاطع الفترتين: بداية كلٍّ قبل نهاية الأخرى",
      "تساوي start_at في الحجزين فقط",
      "a.start_at = b.end_at فقط",
      "تساوي القاعة وحده دون شرط زمني"
    ],
    "answer": 0,
    "explanation": "تداخل فترتين نصف مفتوحتين يتحقق عندما تبدأ كل فترة قبل أن تنتهي الأخرى، وa.id < b.id يمنع تكرار الزوج."
  },
  {
    "id": "sql-09-034",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "صف في A قيمته في عمود الربط NULL، وصف في B قيمته NULL أيضاً. ماذا يحدث في INNER JOIN على هذا العمود؟",
    "options": [
      "يتطابقان لأن القيمتين متساويتان",
      "يتطابقان في INNER JOIN فقط دون غيره",
      "لا يتطابقان، لأن NULL = NULL نتيجتها UNKNOWN لا TRUE",
      "يُرفض الاستعلام لوجود NULL"
    ],
    "answer": 2,
    "explanation": "المقارنة مع NULL لا تعطي TRUE أبداً، فلا يتحقق شرط الربط؛ وللمطابقة مع الخلو يُستخدم IS NULL أو IS NOT DISTINCT FROM."
  },
  {
    "id": "sql-09-035",
    "topic": "JOINs",
    "difficulty": "hard",
    "question": "لماذا لا يجوز إعادة ترتيب الربطات الخارجية بحرية كما في الربطات الداخلية؟",
    "options": [
      "لأن المحرك ينفّذ الربطات من اليمين إلى اليسار دائماً",
      "لأن LEFT JOIN ليست تجميعية: تغيير التجميع يغيّر أي الصفوف تُحفظ وتُملأ بـ NULL",
      "لأن الربطات الخارجية لا تقبل أكثر من جدولين",
      "لأن ترتيب الجداول يغيّر أسماء الأعمدة فقط"
    ],
    "answer": 1,
    "explanation": "حفظ الصفوف غير المتطابقة يعتمد على موضع كل LEFT JOIN في الشجرة، فنقل الأقواس قد يحفظ صفوفاً مختلفة أو يستبعدها."
  },
  {
    "id": "sql-10-001",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "easy",
    "question": "ما Scalar Subquery؟",
    "options": [
      "استعلام فرعي يرجع جدولاً كاملاً دائماً",
      "استعلام فرعي داخل FROM فقط",
      "استعلام فرعي بلا شرط WHERE",
      "استعلام فرعي يرجع قيمة واحدة: صفاً واحداً وعموداً واحداً"
    ],
    "answer": 3,
    "explanation": "Scalar Subquery يُستخدم حيث تُتوقع قيمة مفردة، مثل مقارنته برقم أو عرضه في SELECT."
  },
  {
    "id": "sql-10-002",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "easy",
    "question": "ماذا يختبر عامل IN مع استعلام فرعي؟",
    "code": "SELECT name FROM customers WHERE id IN (SELECT customer_id FROM orders);",
    "options": [
      "هل قيمة العمود موجودة ضمن القيم التي يرجعها الاستعلام الفرعي",
      "هل الاستعلام الفرعي يرجع صفاً واحداً فقط",
      "هل كل قيم الاستعلام الفرعي أكبر من العمود",
      "هل الجدولان لهما عدد الصفوف نفسه"
    ],
    "answer": 0,
    "explanation": "IN عضوية في مجموعة: يتحقق الشرط إذا ساوت القيمة أي قيمة من نتائج الاستعلام الفرعي."
  },
  {
    "id": "sql-10-003",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "easy",
    "question": "ماذا تعني EXISTS (استعلام فرعي)؟",
    "options": [
      "تكون TRUE إذا أعاد الاستعلام الفرعي قيمة أكبر من صفر",
      "تكون TRUE إذا كان الاستعلام الفرعي بلا WHERE",
      "تكون TRUE إذا أعاد الاستعلام الفرعي صفاً واحداً على الأقل",
      "ترجع أول قيمة من الاستعلام الفرعي"
    ],
    "answer": 2,
    "explanation": "EXISTS تختبر وجود الصفوف فقط، ولا تهمها قيم الأعمدة المعروضة في الاستعلام الفرعي."
  },
  {
    "id": "sql-10-004",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "easy",
    "question": "استعلام فرعي في FROM يسمى Derived Table. ما المطلوب عادة لاستخدامه؟",
    "code": "SELECT t.avg_total FROM (SELECT AVG(total) AS avg_total FROM orders) AS t;",
    "options": [
      "حفظه كجدول دائم أولاً",
      "إعطاؤه اسماً مستعاراً والإشارة إلى أعمدته عبره",
      "استخدام CROSS JOIN معه حتماً",
      "أن يرجع صفاً واحداً فقط"
    ],
    "answer": 1,
    "explanation": "النتيجة الوسيطة تُعامل كجدول مؤقت داخل الاستعلام، والاسم المستعار يتيح الإشارة إليها وإلى أعمدتها."
  },
  {
    "id": "sql-10-005",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "easy",
    "question": "ما الاستعلام الفرعي المترابط Correlated Subquery؟",
    "options": [
      "استعلام فرعي يعمل مرة واحدة مستقلاً تماماً",
      "استعلام فرعي داخل عبارة WITH فقط",
      "استعلام فرعي يرجع أكثر من عمود",
      "استعلام فرعي يشير إلى عمود من الاستعلام الخارجي فيعتمد على صفه الحالي"
    ],
    "answer": 3,
    "explanation": "الارتباط يعني أن نتيجة الاستعلام الفرعي تتغير بتغير صف الاستعلام الخارجي الجاري تقييمه."
  },
  {
    "id": "sql-10-006",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "easy",
    "question": "ماذا يعني الشرط salary > ANY (SELECT salary FROM managers)؟",
    "options": [
      "راتب أكبر من راتب مدير واحد على الأقل",
      "راتب أكبر من رواتب كل المديرين",
      "راتب يساوي راتب مدير واحد على الأقل",
      "راتب أكبر من متوسط رواتب المديرين حتماً"
    ],
    "answer": 0,
    "explanation": "ANY تعني تحقق المقارنة مع عنصر واحد على الأقل من المجموعة، أي عملياً أكبر من أصغر قيمة فيها."
  },
  {
    "id": "sql-10-007",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "easy",
    "question": "استعلام فرعي في SELECT يعرض عدد طلبات كل عميل. ما طبيعته؟",
    "code": "SELECT c.name, (SELECT COUNT(*) FROM orders o WHERE o.customer_id = c.id) AS n FROM customers c;",
    "options": [
      "Derived Table يرجع جدولاً لكل عميل",
      "شرط EXISTS مقنّع",
      "Scalar Subquery مترابط يرجع قيمة واحدة لكل صف خارجي",
      "عملية ربط CROSS JOIN"
    ],
    "answer": 2,
    "explanation": "لكل عميل يُحسب عدد واحد مرتبط بمعرفه، فهو استعلام فرعي قياسي مترابط في قائمة العرض."
  },
  {
    "id": "sql-10-008",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "medium",
    "question": "لماذا قد يعيد NOT IN نتائج فارغة غير متوقعة إذا احتوى الاستعلام الفرعي على NULL؟",
    "code": "SELECT name FROM customers WHERE id NOT IN (SELECT customer_id FROM orders);",
    "options": [
      "لأن NOT IN تحذف الصفوف ذات NULL من الجدول",
      "لأن المقارنة مع NULL تعطي UNKNOWN فلا يثبت أن القيمة خارج المجموعة",
      "لأن IN لا تعمل مع الأعمدة الرقمية",
      "لأن الاستعلام الفرعي يتوقف عند أول NULL"
    ],
    "answer": 1,
    "explanation": "NOT IN تعني نفي المساواة مع كل القيم؛ ووجود NULL يجعل النتيجة UNKNOWN لأي قيمة غير موجودة، فتُستبعد الصفوف."
  },
  {
    "id": "sql-10-009",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "medium",
    "question": "أي صياغة تجد العملاء بلا طلبات بأمان حتى لو وُجد NULL في orders.customer_id؟",
    "code": "SELECT c.name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);",
    "options": [
      "id NOT IN (SELECT customer_id FROM orders) دون معالجة NULL",
      "id <> ALL (SELECT customer_id FROM orders) دون معالجة NULL",
      "id NOT IN (SELECT NULL FROM orders)",
      "NOT EXISTS المترابطة بمعرف العميل"
    ],
    "answer": 3,
    "explanation": "NOT EXISTS تختبر وجود صف مطابق فعلي، وقيم NULL في customer_id لا تطابق أي عميل فلا تفسد النتيجة."
  },
  {
    "id": "sql-10-010",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "medium",
    "question": "تريد العملاء الذين تجاوز عدد طلباتهم 5. أي صياغة صحيحة باستعلام فرعي مترابط؟",
    "code": "SELECT c.name FROM customers c WHERE (SELECT COUNT(*) FROM orders o WHERE o.customer_id = c.id) > 5;",
    "options": [
      "مقارنة COUNT المترابط لكل عميل بالرقم 5 في WHERE",
      "وضع COUNT(*) في WHERE دون استعلام فرعي",
      "استخدام EXISTS مع الرقم 5 داخل SELECT",
      "مقارنة id العميل بعدد صفوف orders الكلي"
    ],
    "answer": 0,
    "explanation": "الاستعلام الفرعي يحسب عدد طلبات العميل الحالي، ثم يُقارن الناتج القياسي بالعتبة."
  },
  {
    "id": "sql-10-011",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "medium",
    "question": "الشرط price > ALL (SELECT price FROM competitors) يكافئ منطقياً ماذا؟",
    "options": [
      "price أكبر من أصغر سعر عند المنافسين",
      "price أكبر من متوسط أسعار المنافسين",
      "price أكبر من أكبر سعر عند المنافسين",
      "price موجود ضمن أسعار المنافسين"
    ],
    "answer": 2,
    "explanation": "ALL تتطلب تحقق المقارنة مع كل عنصر، فتجاوز الجميع يعني تجاوز القيمة العظمى في المجموعة."
  },
  {
    "id": "sql-10-012",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "medium",
    "question": "الشرط x < ANY (SELECT v FROM t) يكافئ منطقياً ماذا؟",
    "options": [
      "x أصغر من أصغر قيمة في t",
      "x أصغر من أكبر قيمة في t",
      "x أصغر من كل قيم t",
      "x يساوي إحدى قيم t"
    ],
    "answer": 1,
    "explanation": "يكفي أن يكون x أصغر من عنصر واحد؛ وأسهل عنصر هو الأكبر، فالشرط يكافئ x < MAX(v)."
  },
  {
    "id": "sql-10-013",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "medium",
    "question": "عميل له 10 طلبات. كم مرة يظهر في نتيجة WHERE id IN (SELECT customer_id FROM orders) مقارنة بنتيجة JOIN مع orders؟",
    "options": [
      "10 مرات في الحالتين",
      "مرة واحدة في الحالتين",
      "لا يظهر مع IN ويظهر 10 مرات مع JOIN",
      "مرة واحدة مع IN، و10 مرات مع JOIN"
    ],
    "answer": 3,
    "explanation": "IN وEXISTS اختبارا عضوية/وجود لا يضاعفان صفوف الخارجي، بينما JOIN ينتج صفاً لكل تطابق."
  },
  {
    "id": "sql-10-014",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "medium",
    "question": "ماذا يحدث إذا أعاد Scalar Subquery أكثر من صف واحد حيث تُتوقع قيمة واحدة؟",
    "code": "SELECT name FROM employees WHERE salary > (SELECT salary FROM employees WHERE department_id = 3);",
    "options": [
      "خطأ وقت التنفيذ لأن المقارنة تحتاج قيمة مفردة",
      "تُستخدم أول قيمة ويُتجاهل الباقي بصمت دائماً",
      "تُجمع القيم تلقائياً",
      "تتحول المقارنة إلى IN تلقائياً"
    ],
    "answer": 0,
    "explanation": "المقارنة القياسية لا تقبل مجموعة؛ يجب ضمان صف واحد بدالة تجميع أو شرط مفتاح أو استخدام ANY/ALL/IN."
  },
  {
    "id": "sql-10-015",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "medium",
    "question": "لماذا يُكتب SELECT 1 داخل EXISTS غالباً؟",
    "options": [
      "لأن الرقم 1 يجعل الاستعلام أسرع دائماً بفرق كبير",
      "لأن EXISTS لا تقبل أسماء أعمدة",
      "لأن EXISTS تختبر وجود الصفوف فقط وقيمة العرض لا تهم",
      "لأن SELECT 1 تعني إرجاع صف واحد فقط"
    ],
    "answer": 2,
    "explanation": "أي قائمة عرض تعمل، وSELECT 1 اصطلاح يوضح أن المقصود الوجود لا البيانات."
  },
  {
    "id": "sql-10-016",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "medium",
    "question": "تريد الأقسام التي متوسط رواتبها أعلى من المتوسط العام. أين يفيد الاستعلام الفرعي؟",
    "code": "SELECT department_id, AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > (SELECT AVG(salary) FROM employees);",
    "options": [
      "في ORDER BY فقط",
      "في HAVING لمقارنة متوسط كل مجموعة بمتوسط عام يحسبه استعلام فرعي",
      "في FROM لحذف الأقسام الصغيرة",
      "في SELECT لعرض أسماء الأقسام"
    ],
    "answer": 1,
    "explanation": "HAVING تصفّي المجموعات بعد التجميع، والاستعلام الفرعي يزوّدها بقيمة مرجعية واحدة هي المتوسط العام."
  },
  {
    "id": "sql-10-017",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "hard",
    "question": "كيف تجد العملاء الذين طلبوا كل المنتجات في جدول products؟",
    "options": [
      "EXISTS طلب واحد للعميل في orders",
      "IN قائمة كل معرفات المنتجات مرة واحدة",
      "COUNT الطلبات أكبر من صفر",
      "NOT EXISTS منتج لا يوجد له طلب من هذا العميل: نفي مزدوج"
    ],
    "answer": 3,
    "explanation": "هذه القسمة العلائقية Relational Division: العميل مؤهل إذا لم يوجد منتج ينقصه، وتُصاغ بـ NOT EXISTS داخل NOT EXISTS."
  },
  {
    "id": "sql-10-018",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "hard",
    "question": "Scalar Subquery لم يرجع أي صف، وقارنت نتيجته بـ salary > (الاستعلام الفرعي). ما النتيجة؟",
    "options": [
      "تُعامل النتيجة كـ NULL فتكون المقارنة UNKNOWN ويُستبعد الصف في WHERE",
      "تُعامل كصفر فيتحقق الشرط غالباً",
      "يحدث خطأ حتماً في كل المحركات",
      "تُعامل كقيمة TRUE"
    ],
    "answer": 0,
    "explanation": "الاستعلام القياسي الفارغ يعطي NULL، وأي مقارنة عادية مع NULL نتيجتها UNKNOWN لا TRUE."
  },
  {
    "id": "sql-10-019",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "hard",
    "question": "إذا كان الاستعلام الفرعي فارغاً تماماً، ما قيمة x IN (...) وx NOT IN (...)؟",
    "options": [
      "كلاهما UNKNOWN",
      "IN تعطي TRUE وNOT IN تعطي FALSE",
      "IN تعطي FALSE وNOT IN تعطي TRUE",
      "كلاهما FALSE"
    ],
    "answer": 2,
    "explanation": "العضوية في مجموعة فارغة مستحيلة فهي FALSE، ونفيها TRUE؛ لا NULL هنا لأن لا عناصر أصلاً."
  },
  {
    "id": "sql-10-020",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "hard",
    "question": "قيم المجموعة هي (7, NULL). ما قيمة 5 > ANY من هذه المجموعة في WHERE؟",
    "options": [
      "TRUE لأن NULL تُتجاهل دائماً",
      "UNKNOWN فيُستبعد الصف، لأن 5 ليست أكبر من 7 والمقارنة مع NULL غير محسومة",
      "FALSE قطعاً دون أي غموض",
      "خطأ في الصياغة"
    ],
    "answer": 1,
    "explanation": "ANY تكون TRUE إن تحققت مع عنصر، وFALSE إن فشلت مع الكل بلا NULL؛ مع وجود NULL وعدم التحقق تصبح UNKNOWN."
  },
  {
    "id": "sql-10-021",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "hard",
    "question": "ما قيمة 5 > ALL (مجموعة فارغة)؟",
    "options": [
      "FALSE لأن لا عناصر للمقارنة",
      "UNKNOWN دائماً مع الفراغ",
      "خطأ وقت التنفيذ",
      "TRUE، لأن الشرط متحقق فراغياً لعدم وجود عنصر ينقضه"
    ],
    "answer": 3,
    "explanation": "ALL على مجموعة فارغة صحيحة بالفراغ Vacuous Truth، وهو سلوك قياسي يفاجئ كثيرين."
  },
  {
    "id": "sql-10-022",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "hard",
    "question": "في PostgreSQL، ما فائدة LATERAL مع استعلام فرعي في FROM؟",
    "code": "SELECT c.name, t.total FROM customers c, LATERAL (SELECT SUM(o.total) AS total FROM orders o WHERE o.customer_id = c.id) t;",
    "options": [
      "السماح للاستعلام الفرعي بالإشارة إلى جداول سابقة له في FROM نفسها",
      "تحويل الاستعلام الفرعي إلى جدول دائم",
      "منع الاستعلام الفرعي من استخدام WHERE",
      "جعل النتيجة مرتبة تلقائياً"
    ],
    "answer": 0,
    "explanation": "بدون LATERAL لا يستطيع Derived Table الإشارة إلى جدول مجاور في FROM؛ وLATERAL يتيح ارتباطاً شبيهاً بالارتباط في WHERE."
  },
  {
    "id": "sql-10-023",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "hard",
    "question": "ما معنى الشرط (department_id, salary) IN (SELECT department_id, MAX(salary) FROM employees GROUP BY department_id)؟",
    "options": [
      "الموظف الذي قسمه موجود وراتبه أي راتب أقصى في أي قسم",
      "كل موظفي الأقسام ذات الرواتب العالية",
      "الموظف صاحب أعلى راتب في قسمه، بمطابقة الزوج معاً",
      "الموظف الأعلى راتباً في الشركة كلها حتماً"
    ],
    "answer": 2,
    "explanation": "مقارنة الصفوف Row Value تطابق المكونات معاً، فلا يكفي أن يكون الراتب أقصى في قسم آخر."
  },
  {
    "id": "sql-10-024",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "hard",
    "question": "استعلام مترابط يحسب مجموع طلبات كل عميل، وآخر يجمع orders بـ GROUP BY ثم يربط. ما الفرق الدلالي الأهم عند وجود عميل بلا طلبات؟",
    "options": [
      "لا فرق إطلاقاً في أي حالة",
      "المترابط مع SUM يرجع NULL للعميل، والربط الداخلي بعد التجميع قد يحذف العميل أصلاً ما لم يكن LEFT JOIN",
      "المترابط يحذف العميل دائماً",
      "التجميع ثم الربط يرجع NULL دائماً لكل العملاء"
    ],
    "answer": 1,
    "explanation": "SUM على مجموعة فارغة NULL، بينما غياب صف التجميع مع INNER JOIN يستبعد العميل؛ يلزم LEFT JOIN وCOALESCE عند الحاجة لصفر."
  },
  {
    "id": "sql-10-025",
    "topic": "Subqueries, EXISTS and IN",
    "difficulty": "hard",
    "question": "تريد ثاني أعلى راتب مميز. أي منطق باستعلام فرعي يحقق ذلك؟",
    "code": "SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);",
    "options": [
      "أكبر راتب بعد حذف أول صف فيزيائياً",
      "متوسط أكبر راتبين",
      "الراتب الأقصى مكرراً مرتين",
      "أكبر راتب أصغر من الراتب الأقصى العام"
    ],
    "answer": 3,
    "explanation": "استبعاد القيمة العظمى نفسها ثم أخذ العظمى من الباقي يعطي ثاني قيمة مميزة، ويعطي NULL إن لم توجد قيمة ثانية."
  },
  {
    "id": "sql-11-001",
    "topic": "CTEs and recursive basics",
    "difficulty": "easy",
    "question": "ما دور عبارة WITH في بداية الاستعلام؟",
    "code": "WITH big AS (SELECT * FROM orders WHERE total > 100) SELECT * FROM big;",
    "options": [
      "تعريف نتيجة مسماة مؤقتة تُستخدم في الاستعلام الرئيسي التالي",
      "إنشاء جدول دائم في قاعدة البيانات",
      "بدء معاملة Transaction جديدة",
      "ترتيب النتيجة النهائية"
    ],
    "answer": 0,
    "explanation": "CTE اسم لنتيجة وسيطة ضمن عبارة واحدة، تجعل الاستعلام مقروءاً على مراحل."
  },
  {
    "id": "sql-11-002",
    "topic": "CTEs and recursive basics",
    "difficulty": "easy",
    "question": "ما نطاق حياة CTE؟",
    "options": [
      "جلسة الاتصال كلها",
      "حتى يُحذف صراحة بـ DROP",
      "العبارة الواحدة التي عُرّفت فيها فقط",
      "كل الاستعلامات اللاحقة في اليوم نفسه"
    ],
    "answer": 2,
    "explanation": "CTE ليست View ولا جدولاً مؤقتاً؛ ينتهي وجودها بانتهاء العبارة التي تحتويها."
  },
  {
    "id": "sql-11-003",
    "topic": "CTEs and recursive basics",
    "difficulty": "easy",
    "question": "كيف تعرّف أكثر من CTE في عبارة واحدة؟",
    "code": "WITH a AS (SELECT 1 AS x), b AS (SELECT 2 AS y) SELECT * FROM a, b;",
    "options": [
      "بتكرار WITH قبل كل تعريف داخل العبارة نفسها",
      "بفصل التعريفات بفواصل بعد WITH واحدة",
      "بوضع كل تعريف داخل أقواس الاستعلام الرئيسي",
      "باستخدام UNION بين التعريفات حتماً"
    ],
    "answer": 1,
    "explanation": "WITH واحدة تفتح قائمة تعريفات مفصولة بفواصل، ثم يأتي الاستعلام الرئيسي."
  },
  {
    "id": "sql-11-004",
    "topic": "CTEs and recursive basics",
    "difficulty": "easy",
    "question": "ما الميزة الأساسية لـ CTE مقارنة باستعلام فرعي متداخل عميق؟",
    "options": [
      "ضمان تنفيذ أسرع دائماً",
      "حفظ النتيجة على القرص",
      "إلغاء الحاجة إلى شروط WHERE",
      "تسمية المراحل الوسيطة وقراءتها من الأعلى إلى الأسفل"
    ],
    "answer": 3,
    "explanation": "CTE تحسّن المقروئية والصيانة بتفكيك المنطق لخطوات مسماة؛ الأداء يعتمد على المحرك والخطة."
  },
  {
    "id": "sql-11-005",
    "topic": "CTEs and recursive basics",
    "difficulty": "easy",
    "question": "ما مكوّنا CTE التكرارية Recursive CTE الأساسيان؟",
    "options": [
      "عضو ارتكاز Anchor يبدأ، وعضو تكراري يبني على النتيجة السابقة",
      "جدولان دائمان وTrigger",
      "شرط WHERE وشرط HAVING فقط",
      "UNION وORDER BY فقط"
    ],
    "answer": 0,
    "explanation": "الارتكاز يزرع الصفوف الأولى، والعضو التكراري يشتق صفوفاً جديدة من صفوف الخطوة السابقة حتى يتوقف."
  },
  {
    "id": "sql-11-006",
    "topic": "CTEs and recursive basics",
    "difficulty": "easy",
    "question": "ما الذي يوقف تكرار Recursive CTE عادة؟",
    "options": [
      "عدد ثابت يفرضه المحرك دائماً عند 10",
      "وجود ORDER BY في الاستعلام الرئيسي",
      "شرط في العضو التكراري يجعل الاستعلام لا ينتج صفوفاً جديدة",
      "استخدام SELECT *"
    ],
    "answer": 2,
    "explanation": "يتوقف التكرار عندما لا يضيف العضو التكراري صفوفاً؛ لذلك يجب تصميم شرط إنهاء يتحقق حتماً."
  },
  {
    "id": "sql-11-007",
    "topic": "CTEs and recursive basics",
    "difficulty": "medium",
    "question": "هل تستطيع CTE لاحقة الإشارة إلى CTE سابقة في العبارة نفسها؟",
    "code": "WITH a AS (SELECT 1 AS x), b AS (SELECT x + 1 AS y FROM a) SELECT * FROM b;",
    "options": [
      "لا، كل CTE معزولة تماماً",
      "نعم، التعريفات تُبنى بالترتيب وكل لاحقة ترى السابقات",
      "نعم بشرط أن تكون السابقة جدولاً دائماً",
      "لا إلا باستخدام JOIN مع جدول حقيقي"
    ],
    "answer": 1,
    "explanation": "هذا أساس تفكيك المعالجة لمراحل متتابعة: كل مرحلة تقرأ نتائج المراحل قبلها."
  },
  {
    "id": "sql-11-008",
    "topic": "CTEs and recursive basics",
    "difficulty": "medium",
    "question": "ماذا تعني قائمة الأسماء بعد اسم CTE في WITH totals(customer_id, amount) AS (...)؟",
    "options": [
      "تعريف مفتاح أساسي مركّب للـ CTE",
      "تحديد أعمدة الفهرس",
      "فرض أنواع بيانات جديدة على الأعمدة",
      "تسمية أعمدة نتيجة CTE صراحة بترتيبها"
    ],
    "answer": 3,
    "explanation": "القائمة تمنح أسماء للأعمدة الناتجة، وهي مهمة خصوصاً في التكرارية لتوضيح معنى كل عمود."
  },
  {
    "id": "sql-11-009",
    "topic": "CTEs and recursive basics",
    "difficulty": "medium",
    "question": "ماذا ينتج هذا الاستعلام التكراري؟",
    "code": "WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x < 5) SELECT x FROM n;",
    "options": [
      "الأعداد 1 إلى 5",
      "الأعداد 1 إلى 4 فقط",
      "العدد 5 فقط",
      "تكرار لا نهائي"
    ],
    "answer": 0,
    "explanation": "الارتكاز 1، وكل خطوة تضيف 1 ما دام الحالي أصغر من 5، فتتولد 2 و3 و4 و5 ثم يتوقف."
  },
  {
    "id": "sql-11-010",
    "topic": "CTEs and recursive basics",
    "difficulty": "medium",
    "question": "في تسلسل موظفين هرمي، كيف يُحسب عمق كل موظف في Recursive CTE؟",
    "options": [
      "يُحسب بعدد أعمدة الجدول",
      "يُشتق من معرف الموظف الرقمي",
      "يبدأ العمق بقيمة عند الجذر ويُزاد بواحد في كل خطوة تكرارية نزولاً",
      "يُترك NULL ويُحسب عند العرض فقط"
    ],
    "answer": 2,
    "explanation": "العمق حالة تُحمل عبر التكرار: الجذر 0 أو 1، وكل مستوى أبناء يزيد واحداً عن مستوى آبائهم."
  },
  {
    "id": "sql-11-011",
    "topic": "CTEs and recursive basics",
    "difficulty": "medium",
    "question": "ما الفرق بين UNION وUNION ALL في ربط عضوي Recursive CTE؟",
    "options": [
      "UNION ALL يزيل المكرر وUNION يحتفظ به",
      "UNION يزيل الصفوف المكررة كلياً وقد يوقف دورات تعيد الصف نفسه، وUNION ALL يحتفظ بكل الصفوف",
      "لا فرق في أي حالة",
      "UNION لا يجوز في التكرارية إطلاقاً في كل المحركات"
    ],
    "answer": 1,
    "explanation": "إزالة التكرار قد تنهي دورة إذا تكرر الصف بكل أعمدته، لكنها لا تنقذ تكراراً تتغير فيه قيمة كالعمق كل مرة."
  },
  {
    "id": "sql-11-012",
    "topic": "CTEs and recursive basics",
    "difficulty": "medium",
    "question": "في PostgreSQL، ماذا تعني AS MATERIALIZED في تعريف CTE؟",
    "code": "WITH t AS MATERIALIZED (SELECT ...) SELECT ... FROM t;",
    "options": [
      "تحويل CTE إلى جدول دائم",
      "منع استخدام CTE أكثر من مرة",
      "فرض ترتيب الصفوف داخل CTE",
      "طلب حساب نتيجة CTE وتخزينها مؤقتاً بدل دمجها في خطة الاستعلام الرئيسي"
    ],
    "answer": 3,
    "explanation": "MATERIALIZED توجيه تنفيذي خاص بمحركات مثل PostgreSQL، يفيد أحياناً عند إعادة الاستخدام أو تجنب إعادة حساب مكلفة."
  },
  {
    "id": "sql-11-013",
    "topic": "CTEs and recursive basics",
    "difficulty": "medium",
    "question": "تريد العملاء الذين تجاوز مجموع طلباتهم 1000. أي تصميم بـ CTE سليم؟",
    "code": "WITH totals AS (SELECT customer_id, SUM(total) AS amount FROM orders GROUP BY customer_id) SELECT * FROM totals WHERE amount > 1000;",
    "options": [
      "تجميع الطلبات في CTE ثم تصفية النتيجة في الاستعلام الرئيسي",
      "تصفية amount داخل CTE نفسها قبل التجميع بـ WHERE amount > 1000",
      "تجميع دون GROUP BY ثم WHERE",
      "استخدام CTE لعرض كل الطلبات ثم حذف المكرر يدوياً"
    ],
    "answer": 0,
    "explanation": "المرحلة الأولى تجمّع لكل عميل، والثانية تصفّي على العمود المجمّع؛ WHERE قبل التجميع لا ترى amount."
  },
  {
    "id": "sql-11-014",
    "topic": "CTEs and recursive basics",
    "difficulty": "medium",
    "question": "لماذا لا تحل CTE محل View أو جدول مؤقت عند الحاجة للنتيجة في استعلامات متعددة منفصلة؟",
    "options": [
      "لأن CTE لا تقبل التجميع",
      "لأن CTE لا تقبل الربط",
      "لأن CTE تعيش داخل عبارتها فقط وتختفي بعدها",
      "لأن CTE تعمل على صف واحد فقط"
    ],
    "answer": 2,
    "explanation": "إعادة الاستخدام عبر عبارات تتطلب View أو جدولاً مؤقتاً بحسب الحاجة، لا CTE عابرة."
  },
  {
    "id": "sql-11-015",
    "topic": "CTEs and recursive basics",
    "difficulty": "hard",
    "question": "في PostgreSQL، كيف تبني مساراً نصياً مثل CEO > Manager > Employee أثناء التكرار الهرمي؟",
    "options": [
      "تجميع الأسماء بـ GROUP BY بعد التكرار فقط دون حمل حالة",
      "حمل عمود path يبدأ باسم الجذر ويُمدّ في كل خطوة بدمج اسم الابن",
      "استخدام ORDER BY على الاسم وحده",
      "تكرار الاستعلام يدوياً لكل مستوى"
    ],
    "answer": 1,
    "explanation": "المسار حالة متراكمة عبر الخطوات؛ كل صف تكراري يرث مسار أبيه ويضيف اسمه، فيصف سلسلة الأنساب كاملة."
  },
  {
    "id": "sql-11-016",
    "topic": "CTEs and recursive basics",
    "difficulty": "hard",
    "question": "بيانات هرمية فيها دورة: A مدير B وB مدير A. كيف تمنع تكراراً لا نهائياً في PostgreSQL؟",
    "options": [
      "إضافة ORDER BY في النهاية",
      "استخدام DISTINCT في الاستعلام الرئيسي فقط",
      "زيادة حد العمق دون أي فحص",
      "حمل مصفوفة المسار ورفض إضافة معرف موجود فيها أصلاً"
    ],
    "answer": 3,
    "explanation": "فحص العضوية في مسار الفرع الحالي يكشف الدورة ويوقف ذلك الفرع، بينما DISTINCT النهائية لا توقف التوليد نفسه."
  },
  {
    "id": "sql-11-017",
    "topic": "CTEs and recursive basics",
    "difficulty": "hard",
    "question": "كيف تولّد متتالية فيبوناتشي بـ Recursive CTE؟",
    "options": [
      "حمل زوج (الحالي، التالي) في كل خطوة واشتقاق الزوج الجديد منهما مع عدّاد للإنهاء",
      "حمل قيمة واحدة فقط دون ذاكرة للسابق",
      "استخدام UNION دون عضو تكراري",
      "تجميع الأعداد الطبيعية بـ SUM"
    ],
    "answer": 0,
    "explanation": "فيبوناتشي تحتاج حالتين سابقتين؛ حمل الزوج يجعل الخطوة التالية قابلة للحساب من الصف الحالي وحده."
  },
  {
    "id": "sql-11-018",
    "topic": "CTEs and recursive basics",
    "difficulty": "hard",
    "question": "تريد سلسلة تواريخ يومية لشهر كامل دون جدول تقويم. أي استخدام تكراري سليم؟",
    "options": [
      "ارتكاز بتاريخ النهاية دون شرط توقف",
      "CROSS JOIN بين التواريخ الموجودة في الطلبات",
      "ارتكاز بتاريخ البداية وخطوة تضيف يوماً واحداً حتى تاريخ النهاية",
      "تكرار يضيف شهراً كاملاً كل خطوة"
    ],
    "answer": 2,
    "explanation": "التكرار على التاريخ مع شرط بلوغ النهاية يولّد كل يوم مرة واحدة بترتيب منطقي، ثم يُرتّب عند العرض بـ ORDER BY."
  },
  {
    "id": "sql-11-019",
    "topic": "CTEs and recursive basics",
    "difficulty": "hard",
    "question": "في PostgreSQL، ما فائدة CTE معدِّلة للبيانات Data-Modifying CTE؟",
    "code": "WITH moved AS (DELETE FROM staging RETURNING *) INSERT INTO archive SELECT * FROM moved;",
    "options": [
      "حذف CTE نفسها من الذاكرة",
      "تنفيذ حذف وإدخال نتيجته في عبارة واحدة ذرية باستخدام RETURNING",
      "تحويل DELETE إلى SELECT",
      "إلغاء الحاجة إلى المعاملات نهائياً في كل الحالات"
    ],
    "answer": 1,
    "explanation": "PostgreSQL يسمح بـ INSERT/UPDATE/DELETE داخل WITH مع RETURNING، فتنتقل الصفوف المحذوفة إلى الأرشيف في العبارة نفسها."
  },
  {
    "id": "sql-11-020",
    "topic": "CTEs and recursive basics",
    "difficulty": "hard",
    "question": "تريد عرض شجرة مرتبة بحيث يظهر الأبناء تحت آبائهم مباشرة. ما الأسلوب الصحيح؟",
    "options": [
      "ORDER BY على العمق وحده",
      "ORDER BY على الاسم وحده",
      "الاعتماد على ترتيب توليد التكرار دون ORDER BY",
      "حمل مسار قابل للفرز أثناء التكرار ثم ORDER BY على هذا المسار"
    ],
    "answer": 3,
    "explanation": "الفرز بالعمق يخلط فروعاً مختلفة في المستوى نفسه؛ المسار الهرمي يرتب كل فرع تحت أبيه، والترتيب لا يُضمن إلا بـ ORDER BY."
  },
  {
    "id": "sql-12-001",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "easy",
    "question": "ما الصياغة الصحيحة لإدخال عميل جديد؟",
    "options": [
      "INSERT INTO customers (name, email) VALUES ('Sara', 'sara@example.com');",
      "INSERT customers SET name = 'Sara';",
      "ADD INTO customers (name) VALUES ('Sara');",
      "INSERT INTO customers VALUES name = 'Sara';"
    ],
    "answer": 0,
    "explanation": "INSERT INTO مع قائمة أعمدة وقيم مقابلة بالترتيب هي الصياغة القياسية لإضافة صف."
  },
  {
    "id": "sql-12-002",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "easy",
    "question": "كيف تدخل ثلاثة صفوف في عبارة INSERT واحدة؟",
    "options": [
      "INSERT INTO colors (name) VALUES ('red' AND 'green' AND 'blue');",
      "INSERT INTO colors (name) VALUES ('red'); ('green'); ('blue');",
      "INSERT INTO colors (name) VALUES ('red'), ('green'), ('blue');",
      "INSERT INTO colors (name) VALUE ('red', 'green', 'blue');"
    ],
    "answer": 2,
    "explanation": "قائمة VALUES متعددة الصفوف تفصل بين مجموعات القيم بفواصل، وكل مجموعة صف كامل."
  },
  {
    "id": "sql-12-003",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "easy",
    "question": "عمود له قيمة افتراضية DEFAULT ولم تذكره في INSERT. ماذا يحدث؟",
    "options": [
      "يفشل الإدخال حتماً",
      "يأخذ قيمته الافتراضية، أو NULL إن لم توجد قيمة افتراضية وكان يقبلها",
      "يأخذ قيمة الصف السابق",
      "يُحذف العمود من الجدول"
    ],
    "answer": 1,
    "explanation": "الأعمدة المحذوفة من قائمة INSERT تُملأ بالافتراضي أو NULL بحسب تعريف العمود وقيوده."
  },
  {
    "id": "sql-12-004",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "easy",
    "question": "ما وظيفة INSERT INTO ... SELECT؟",
    "code": "INSERT INTO archive_orders (id, total) SELECT id, total FROM orders WHERE total > 100;",
    "options": [
      "عرض الصفوف دون إدخالها",
      "نسخ بنية الجدول فقط دون بيانات",
      "تحديث الصفوف الموجودة فقط",
      "إدخال صفوف ناتجة عن استعلام بدل قيم مكتوبة يدوياً"
    ],
    "answer": 3,
    "explanation": "INSERT SELECT ينقل أو يحوّل مجموعات صفوف من مصدر استعلامي إلى الجدول الهدف في عبارة واحدة."
  },
  {
    "id": "sql-12-005",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "easy",
    "question": "ما أثر WHERE في عبارة UPDATE؟",
    "code": "UPDATE employees SET salary = salary * 1.1 WHERE department_id = 3;",
    "options": [
      "تحديد الصفوف التي يطالها التحديث",
      "ترتيب الصفوف بعد التحديث",
      "تحديد الأعمدة المعروضة",
      "منع تحديث أي صف"
    ],
    "answer": 0,
    "explanation": "WHERE تصفّي الصفوف المستهدفة؛ هنا ترتفع رواتب موظفي القسم 3 فقط بنسبة 10%."
  },
  {
    "id": "sql-12-006",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "easy",
    "question": "ماذا يحدث عند تنفيذ UPDATE دون WHERE؟",
    "options": [
      "يُحدّث أول صف فقط",
      "يفشل دائماً في كل المحركات",
      "يُحدّث كل صفوف الجدول",
      "لا يحدث شيء"
    ],
    "answer": 2,
    "explanation": "غياب WHERE يعني أن كل الصفوف تحقق الشرط ضمنياً، وهو خطأ شائع وخطير في بيئات الإنتاج."
  },
  {
    "id": "sql-12-007",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "easy",
    "question": "ما أثر DELETE FROM orders WHERE id = 5؟",
    "options": [
      "حذف جدول orders كاملاً",
      "حذف الصف ذي المعرف 5 إن وجد، وبقاء الجدول وبقية الصفوف",
      "حذف العمود id",
      "إفراغ كل الصفوف"
    ],
    "answer": 1,
    "explanation": "DELETE تحذف صفوفاً مطابقة للشرط؛ بنية الجدول وبقية البيانات لا تتأثر."
  },
  {
    "id": "sql-12-008",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "easy",
    "question": "ماذا يفعل DELETE FROM orders دون WHERE؟",
    "options": [
      "يحذف الجدول من قاعدة البيانات",
      "يحذف أول صف فقط",
      "لا شيء لأن WHERE إلزامية قياسياً",
      "يحذف كل صفوف الجدول ويبقي الجدول نفسه موجوداً"
    ],
    "answer": 3,
    "explanation": "DELETE بلا شرط تستهدف كل الصفوف، لكن تعريف الجدول وأعمدته وقيوده تبقى."
  },
  {
    "id": "sql-12-009",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "easy",
    "question": "ما الفرق المفاهيمي بين DELETE وTRUNCATE؟",
    "options": [
      "DELETE تحذف صفوفاً بشرط اختياري، وTRUNCATE تفرّغ الجدول كله دون شرط صفوف",
      "TRUNCATE تحذف صفاً واحداً بشرط",
      "DELETE تحذف بنية الجدول وTRUNCATE تحذف الصفوف فقط",
      "لا فرق إطلاقاً في أي محرك"
    ],
    "answer": 0,
    "explanation": "TRUNCATE عملية إفراغ شامل سريعة عادة، وتفاصيلها كإعادة ضبط الهويات وقابلية التراجع تختلف باختلاف المحرك."
  },
  {
    "id": "sql-12-010",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "easy",
    "question": "في PostgreSQL، ما فائدة RETURNING في عبارة INSERT؟",
    "code": "INSERT INTO customers (name) VALUES ('Sara') RETURNING id;",
    "options": [
      "التراجع عن الإدخال عند الخطأ",
      "إرجاع كل صفوف الجدول",
      "إرجاع قيم الصف المدخل، كالمعرف المولّد، في العبارة نفسها",
      "منع إدخال صفوف مكررة"
    ],
    "answer": 2,
    "explanation": "RETURNING يعيد بيانات الصفوف المتأثرة فوراً، فيغني عن استعلام لاحق لمعرفة المعرف المولّد."
  },
  {
    "id": "sql-12-011",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "easy",
    "question": "ما المقصود بـ Upsert؟",
    "options": [
      "حذف الصف ثم إدخاله يدوياً دائماً",
      "إدخال صف، فإن تعارض مع موجود بمفتاح فريد حُدّث الموجود بدل الفشل",
      "إدخال صفين متطابقين قصداً",
      "تحديث كل صفوف الجدول عند أي إدخال"
    ],
    "answer": 1,
    "explanation": "Upsert دمج INSERT وUPDATE في عملية واحدة ذرية مبنية على تعارض مفتاح فريد."
  },
  {
    "id": "sql-12-012",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "medium",
    "question": "لماذا تُفضّل كتابة قائمة الأعمدة صراحة في INSERT على الاعتماد على ترتيب أعمدة الجدول؟",
    "options": [
      "لأن INSERT بلا قائمة أبطأ دائماً بفرق كبير",
      "لأن القائمة تمنع تكرار الصفوف",
      "لأن القائمة إلزامية في كل محركات SQL",
      "لأن تغيّر ترتيب الأعمدة أو إضافة عمود لاحقاً لن يكسر العبارة أو يبدّل القيم"
    ],
    "answer": 3,
    "explanation": "القائمة الصريحة توثّق المقصود وتحمي من انزياح القيم عند تطور بنية الجدول."
  },
  {
    "id": "sql-12-013",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "medium",
    "question": "عبارة UPDATE employees SET salary = salary + 500. من أين تأتي قيمة salary في الطرف الأيمن؟",
    "options": [
      "من قيمة الصف الحالية قبل التحديث",
      "من قيمة الصف التالي",
      "من متوسط رواتب الجدول",
      "من القيمة الافتراضية للعمود"
    ],
    "answer": 0,
    "explanation": "التعبير يُحسب من بيانات الصف قبل تعديله، فيُضاف 500 إلى راتب كل صف مستهدف."
  },
  {
    "id": "sql-12-014",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "medium",
    "question": "حذف عميل له طلبات مرتبطة بمفتاح خارجي دون ON DELETE CASCADE. ما المتوقع؟",
    "options": [
      "تُحذف الطلبات تلقائياً دائماً",
      "تتحول الطلبات إلى جدول آخر",
      "يرفض المحرك الحذف حمايةً لسلامة المرجعية ما لم تُحذف الطلبات أو تُعدّل أولاً",
      "يُحذف العميل وتبقى الطلبات تشير إلى معرف غير موجود"
    ],
    "answer": 2,
    "explanation": "القيد المرجعي يمنع يتيم الصفوف التابعة؛ سلوك الحذف المتسلسل لا يحدث إلا إذا عُرّف صراحة في القيد."
  },
  {
    "id": "sql-12-015",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "medium",
    "question": "كيف تنسخ الطلبات القديمة إلى الأرشيف مع تحويل حالتها إلى 'archived' أثناء النسخ؟",
    "code": "INSERT INTO archive (id, status) SELECT id, 'archived' FROM orders WHERE created_at < DATE '2020-01-01';",
    "options": [
      "INSERT VALUES بقيم مكتوبة لكل طلب يدوياً",
      "INSERT SELECT مع قيمة ثابتة في قائمة العرض وشرط على المصدر",
      "UPDATE على جدول archive الفارغ",
      "DELETE من orders ثم SELECT"
    ],
    "answer": 1,
    "explanation": "SELECT المصدر يستطيع إنتاج قيم محسوبة أو ثابتة، وWHERE تختار الصفوف المنسوخة فقط."
  },
  {
    "id": "sql-12-016",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "medium",
    "question": "في PostgreSQL، كيف تحدّث أسعار المنتجات من جدول أسعار جديد بربطه؟",
    "code": "UPDATE products p SET price = n.price FROM new_prices n WHERE n.product_id = p.id;",
    "options": [
      "UPDATE products JOIN new_prices في PostgreSQL قياسياً بهذه الصياغة حصراً",
      "INSERT INTO products SELECT من new_prices دون مفتاح",
      "DELETE ثم INSERT لكل منتج",
      "UPDATE ... FROM مع شرط يطابق كل منتج بسعره الجديد"
    ],
    "answer": 3,
    "explanation": "PostgreSQL يستخدم UPDATE ... FROM للربط، بينما محركات أخرى كـ MySQL تستخدم UPDATE ... JOIN؛ الصياغة محركية."
  },
  {
    "id": "sql-12-017",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "medium",
    "question": "في PostgreSQL، كيف تحذف الطلبات التي لا عميل لها باستخدام جدول العملاء؟",
    "code": "DELETE FROM orders o USING customers c WHERE c.id = o.customer_id AND c.is_deleted;",
    "options": [
      "DELETE ... USING لربط جدول آخر بشرط الحذف",
      "DELETE FROM orders JOIN customers بهذه الصياغة في PostgreSQL",
      "TRUNCATE orders USING customers",
      "UPDATE orders SET id = NULL"
    ],
    "answer": 0,
    "explanation": "DELETE ... USING في PostgreSQL تقابل فكرة الحذف بربط، بينما MySQL يستخدم DELETE ... JOIN؛ كلٌّ بحسب محركه."
  },
  {
    "id": "sql-12-018",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "medium",
    "question": "في PostgreSQL، ماذا يفعل ON CONFLICT DO NOTHING عند إدخال بريد موجود أصلاً بقيد فريد؟",
    "code": "INSERT INTO users (email) VALUES ('a@example.com') ON CONFLICT (email) DO NOTHING;",
    "options": [
      "يحدّث الصف الموجود بالقيم الجديدة",
      "يحذف الصف الموجود ثم يدخل الجديد",
      "يتجاوز الإدخال بهدوء دون خطأ ودون تعديل الصف الموجود",
      "يدخل صفاً ثانياً بالبريد نفسه"
    ],
    "answer": 2,
    "explanation": "DO NOTHING يجعل التعارض على الهدف المحدد غير قاتل، فيُتخطى الصف المتعارض."
  },
  {
    "id": "sql-12-019",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "medium",
    "question": "في PostgreSQL، ما دور EXCLUDED في ON CONFLICT DO UPDATE؟",
    "code": "INSERT INTO stock (sku, qty) VALUES ('A1', 10) ON CONFLICT (sku) DO UPDATE SET qty = EXCLUDED.qty;",
    "options": [
      "الإشارة إلى الصفوف المحذوفة",
      "الإشارة إلى القيم المقترحة للإدخال التي سببت التعارض",
      "اسم جدول مؤقت يجب إنشاؤه مسبقاً",
      "قائمة الأعمدة المستبعدة من الفهرس"
    ],
    "answer": 1,
    "explanation": "EXCLUDED صف افتراضي يحمل القيم التي حاولت إدخالها، فتستخدمها لتحديث الصف الموجود عند التعارض."
  },
  {
    "id": "sql-12-020",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "medium",
    "question": "ما فكرة عبارة MERGE في SQL القياسية؟",
    "options": [
      "دمج جدولين في جدول ثالث دائماً",
      "حذف الصفوف المكررة فقط",
      "ترتيب نتيجتي استعلامين",
      "مطابقة مصدر بهدف: تحديث عند التطابق وإدخال عند عدمه في عبارة واحدة"
    ],
    "answer": 3,
    "explanation": "MERGE تعرّف أفعال WHEN MATCHED وWHEN NOT MATCHED، وهي الصورة القياسية لفكرة Upsert الموسعة."
  },
  {
    "id": "sql-12-021",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "hard",
    "question": "لماذا يُفضّل Upsert الذري على فحص SELECT ثم INSERT أو UPDATE في كود التطبيق عند التزامن؟",
    "options": [
      "لأن الفحص ثم الكتابة يفتح سباقاً: جلستان قد تريان غياب الصف ثم تتصادمان عند الإدخال",
      "لأن SELECT لا تعمل قبل INSERT أبداً",
      "لأن Upsert يلغي الحاجة إلى أي قيد فريد",
      "لأن الفحص أبطأ دائماً بلا أي مخاطرة صحة"
    ],
    "answer": 0,
    "explanation": "الذرية داخل المحرك مع قيد فريد تجعل القرار والكتابة خطوة واحدة، فلا تتسلل جلسة أخرى بين الفحص والتنفيذ."
  },
  {
    "id": "sql-12-022",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "hard",
    "question": "في PostgreSQL، ماذا ينتج عن UPDATE t SET a = b, b = a لصف قيمتاه a=1 وb=2؟",
    "options": [
      "تصبح كلتاهما 2",
      "تصبح كلتاهما 1",
      "يتبادلان القيمتين: a=2 وb=1، لأن الطرف الأيمن يُقيّم بالقيم القديمة",
      "خطأ لأن العمود يظهر مرتين"
    ],
    "answer": 2,
    "explanation": "في PostgreSQL وSQL القياسية تُحسب تعبيرات SET من الصف قبل التحديث؛ تنبيه: MySQL يقيّم الإسنادات بالترتيب فيختلف السلوك."
  },
  {
    "id": "sql-12-023",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "hard",
    "question": "في MySQL، ما خطورة DELETE FROM logs LIMIT 100 دون ORDER BY؟",
    "options": [
      "يُحذف الجدول كله",
      "يُحذف 100 صف غير محددة الهوية، فلا ضمان أنها الأقدم",
      "يفشل لأن LIMIT لا تعمل مع DELETE في MySQL",
      "يُحذف أقدم 100 صف حتماً"
    ],
    "answer": 1,
    "explanation": "LIMIT مع DELETE/UPDATE صياغة MySQL، ودون ORDER BY لا معنى لاختيار الصفوف؛ الترتيب لا يُفترض أبداً دون تصريح."
  },
  {
    "id": "sql-12-024",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "hard",
    "question": "في PostgreSQL، إدخال متعدد الصفوف فيه صف واحد ينتهك قيداً فريداً. ما مصير بقية الصفوف في العبارة نفسها؟",
    "options": [
      "تُدخل الصفوف السليمة ويُتخطى المخالف تلقائياً",
      "تُدخل الصفوف قبل المخالف فقط",
      "تُدخل كلها مع تكرار القيمة الفريدة",
      "لا يُدخل أي صف منها؛ العبارة ذرية وتفشل كوحدة واحدة"
    ],
    "answer": 3,
    "explanation": "ذرية العبارة تعني نجاحها كاملة أو فشلها كاملة ما لم تستخدم ON CONFLICT لمعالجة التعارض صراحة."
  },
  {
    "id": "sql-12-025",
    "topic": "INSERT, UPDATE, DELETE and upsert concepts",
    "difficulty": "hard",
    "question": "في MERGE، مصدر فيه صفان يطابقان صف الهدف نفسه وكلاهما يطلب تحديثه. ما السلوك القياسي؟",
    "options": [
      "خطأ، لأن صف الهدف لا يجوز أن يُحدّث أكثر من مرة في العبارة نفسها",
      "يُطبق التحديث الأخير بصمت دائماً",
      "تُجمع قيم الصفين تلقائياً",
      "يُحذف صف الهدف"
    ],
    "answer": 0,
    "explanation": "تعدد مطابقات المصدر لهدف واحد يجعل النتيجة غامضة، فتفرض SQL القياسية خطأ بدل اختيار اعتباطي."
  },
  {
    "id": "sql-13-001",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "ما وظيفة أمر CREATE TABLE في لغة SQL؟",
    "code": "CREATE TABLE students (id INT, name VARCHAR(50));",
    "options": [
      "إنشاء جدول جديد بتعريف أعمدته وأنواع بياناتها",
      "إدخال صف جديد في جدول موجود",
      "حذف جميع الصفوف من جدول",
      "استرجاع البيانات من جدول"
    ],
    "answer": 0,
    "explanation": "CREATE TABLE من أوامر DDL، فهو يعرّف بنية جدول جديد، ولا يُدخل بيانات ولا يسترجعها."
  },
  {
    "id": "sql-13-002",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "ماذا يضمن قيد PRIMARY KEY على عمود في الجدول؟",
    "options": [
      "أن تكون القيم مرتبة أبجدياً دائماً",
      "أن يقبل العمود قيم NULL",
      "أن تكون القيم فريدة وغير خالية من القيمة (NOT NULL)",
      "أن تكون القيم أرقاماً صحيحة فقط"
    ],
    "answer": 2,
    "explanation": "المفتاح الأساسي يعرّف كل صف تعريفاً فريداً، لذلك يفرض التفرّد وعدم قبول NULL معاً."
  },
  {
    "id": "sql-13-003",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "ما أثر قيد NOT NULL على عمود؟",
    "options": [
      "يمنع تكرار القيم في العمود",
      "يمنع ترك العمود دون قيمة عند إدخال صف",
      "يجعل العمود مفتاحاً أساسياً تلقائياً",
      "يحوّل القيم الفارغة إلى صفر"
    ],
    "answer": 1,
    "explanation": "NOT NULL يرفض أي صف تكون فيه قيمة العمود NULL، لكنه لا يمنع تكرار القيم غير الخالية."
  },
  {
    "id": "sql-13-004",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "في التعريف التالي، ما قيمة status إذا أُدخل صف دون ذكر هذا العمود؟",
    "code": "CREATE TABLE orders (\n  id INT PRIMARY KEY,\n  status VARCHAR(20) DEFAULT 'pending'\n);",
    "options": [
      "NULL دائماً",
      "سلسلة فارغة",
      "يُرفض الإدخال بخطأ",
      "pending"
    ],
    "answer": 3,
    "explanation": "قيمة DEFAULT تُستخدم تلقائياً عندما لا تُذكر قيمة للعمود في أمر الإدخال."
  },
  {
    "id": "sql-13-005",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "أي أمر يضيف عموداً جديداً إلى جدول موجود دون إعادة إنشائه؟",
    "options": [
      "ALTER TABLE ... ADD COLUMN",
      "CREATE TABLE ... ADD COLUMN",
      "UPDATE TABLE ... ADD COLUMN",
      "INSERT INTO ... ADD COLUMN"
    ],
    "answer": 0,
    "explanation": "ALTER TABLE هو أمر DDL المخصص لتعديل بنية جدول موجود، ومنه إضافة عمود بـ ADD COLUMN."
  },
  {
    "id": "sql-13-006",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "ما نتيجة تنفيذ DROP TABLE على جدول؟",
    "options": [
      "حذف الصفوف فقط وبقاء البنية",
      "إفراغ الجدول مؤقتاً حتى نهاية الجلسة",
      "حذف الجدول ببنيته وبياناته نهائياً",
      "تحويل الجدول إلى view"
    ],
    "answer": 2,
    "explanation": "DROP TABLE يزيل تعريف الجدول نفسه مع بياناته، بخلاف DELETE أو TRUNCATE اللذين يبقيان البنية."
  },
  {
    "id": "sql-13-007",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين TRUNCATE TABLE وDROP TABLE؟",
    "options": [
      "لا يوجد أي فرق بينهما",
      "TRUNCATE يحذف كل الصفوف ويبقي بنية الجدول، وDROP يحذف البنية أيضاً",
      "TRUNCATE يحذف البنية ويبقي الصفوف",
      "DROP يحذف الصفوف فقط"
    ],
    "answer": 1,
    "explanation": "TRUNCATE يفرّغ الجدول من صفوفه مع بقاء تعريفه جاهزاً لاستقبال بيانات جديدة، بينما DROP يزيل الجدول كلياً."
  },
  {
    "id": "sql-13-008",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "ما الـ view في قواعد البيانات؟",
    "options": [
      "نسخة مادية كاملة من جدول تُحدَّث يدوياً",
      "فهرس خاص لتسريع البحث",
      "جدول مؤقت يُحذف بعد كل استعلام",
      "استعلام محفوظ يُعامَل كجدول افتراضي عند القراءة منه"
    ],
    "answer": 3,
    "explanation": "الـ view تعريف استعلام محفوظ؛ عند القراءة منه تُنفَّذ الاستعلام على الجداول الأساسية، فلا يخزّن البيانات بنفسه عادة."
  },
  {
    "id": "sql-13-009",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "بعد إنشاء view باسم active_users، كيف نقرأ بياناته؟",
    "code": "CREATE VIEW active_users AS\nSELECT id, name FROM users WHERE is_active = TRUE;",
    "options": [
      "SELECT * FROM active_users;",
      "READ active_users;",
      "OPEN VIEW active_users;",
      "EXECUTE active_users;"
    ],
    "answer": 0,
    "explanation": "يُستعلَم عن الـ view بأمر SELECT عادي كما لو كان جدولاً، فيُرجع فقط الصفوف المطابقة لشرطه."
  },
  {
    "id": "sql-13-010",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "ماذا يحدث لبيانات الجدول الأساسي عند تنفيذ DROP VIEW؟",
    "options": [
      "تُحذف الصفوف التي كان يعرضها الـ view",
      "يُفرَّغ الجدول الأساسي كاملاً",
      "لا تتأثر بيانات الجدول الأساسي؛ يُحذف تعريف الـ view فقط",
      "تتحول البيانات إلى جدول جديد"
    ],
    "answer": 2,
    "explanation": "الـ view مجرد تعريف استعلام، فحذفه يزيل التعريف ولا يمسّ بيانات الجداول التي كان يقرأ منها."
  },
  {
    "id": "sql-13-011",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "ما الذي يمنعه قيد UNIQUE على عمود email؟",
    "options": [
      "إدخال أي قيمة نصية طويلة",
      "وجود صفين لهما قيمة email نفسها غير الخالية",
      "ترك العمود دون قيمة في كل الحالات",
      "تحديث قيمة email لاحقاً"
    ],
    "answer": 1,
    "explanation": "UNIQUE يفرض تفرّد القيم غير الخالية، فيرفض تكرار البريد نفسه لصفين مختلفين."
  },
  {
    "id": "sql-13-012",
    "topic": "DDL and views",
    "difficulty": "easy",
    "question": "ما دور قيد CHECK في تعريف الجدول التالي؟",
    "code": "CREATE TABLE products (\n  id INT PRIMARY KEY,\n  price DECIMAL(10,2) CHECK (price >= 0)\n);",
    "options": [
      "ترتيب المنتجات حسب السعر",
      "حساب مجموع الأسعار تلقائياً",
      "جعل السعر فريداً لكل منتج",
      "رفض أي صف يكون سعره سالباً"
    ],
    "answer": 3,
    "explanation": "CHECK يتحقق من شرط منطقي على كل صف يُدخَل أو يُحدَّث، فيُرفض الصف إذا خالف الشرط."
  },
  {
    "id": "sql-13-013",
    "topic": "DDL and views",
    "difficulty": "medium",
    "question": "ماذا يحدث لبيانات عمود عند حذفه بـ ALTER TABLE ... DROP COLUMN؟",
    "options": [
      "تُفقد قيم ذلك العمود في كل الصفوف مع حذف تعريفه",
      "تبقى القيم مخزنة ويمكن استرجاعها بإعادة إضافة العمود",
      "تُنقل القيم تلقائياً إلى العمود المجاور",
      "يُحذف العمود من العرض فقط وتبقى بياناته"
    ],
    "answer": 0,
    "explanation": "حذف العمود عملية بنيوية تزيل تعريفه وقيمه المخزنة معاً، ولا يمكن استرجاعها إلا من نسخة احتياطية."
  },
  {
    "id": "sql-13-014",
    "topic": "DDL and views",
    "difficulty": "medium",
    "question": "جدول orders فيه مفتاح خارجي نحو customers مع ON DELETE CASCADE. ماذا يحدث عند حذف عميل له طلبات؟",
    "code": "FOREIGN KEY (customer_id) REFERENCES customers(id)\n  ON DELETE CASCADE",
    "options": [
      "يُمنع حذف العميل ما دامت له طلبات",
      "تصبح قيمة customer_id في طلباته NULL",
      "تُحذف طلبات العميل تلقائياً معه",
      "تبقى الطلبات مشيرة إلى عميل غير موجود"
    ],
    "answer": 2,
    "explanation": "CASCADE يعني انتشار الحذف: تُحذف الصفوف التابعة في orders تلقائياً عند حذف الصف الأب."
  },
  {
    "id": "sql-13-015",
    "topic": "DDL and views",
    "difficulty": "medium",
    "question": "لكي يعمل خيار ON DELETE SET NULL على مفتاح خارجي، ما الشرط اللازم في عمود المفتاح الخارجي؟",
    "options": [
      "أن يكون مفتاحاً أساسياً",
      "أن يكون قابلاً لقيم NULL",
      "أن يكون له قيد UNIQUE",
      "أن يكون من نوع رقمي"
    ],
    "answer": 1,
    "explanation": "SET NULL يكتب NULL في عمود المفتاح الخارجي عند حذف الأب، فإذا كان العمود NOT NULL فشلت العملية."
  },
  {
    "id": "sql-13-016",
    "topic": "DDL and views",
    "difficulty": "medium",
    "question": "عند إنشاء جدول بأسلوب CREATE TABLE AS SELECT، ما الذي ينتقل عادة إلى الجدول الجديد؟",
    "options": [
      "البيانات والقيود والمفاتيح والفهارس كلها",
      "البنية فقط دون أي صفوف",
      "القيود فقط دون البيانات",
      "أعمدة الاستعلام وصفوفه، دون ضمان انتقال المفاتيح والقيود والفهارس"
    ],
    "answer": 3,
    "explanation": "هذا الأسلوب ينسخ نتيجة الاستعلام بنيةً وبيانات، لكن المفاتيح الأساسية والخارجية والفهارس لا تُنسخ تلقائياً في معظم المحركات."
  },
  {
    "id": "sql-13-017",
    "topic": "DDL and views",
    "difficulty": "medium",
    "question": "لماذا لا يمكن عادة تنفيذ INSERT عبر view مبني على تجميع GROUP BY؟",
    "code": "CREATE VIEW dept_totals AS\nSELECT department, COUNT(*) AS emp_count\nFROM employees GROUP BY department;",
    "options": [
      "لأن كل صف في الـ view يلخّص صفوفاً متعددة فلا يقابل صفاً أساسياً واحداً يُدخَل فيه",
      "لأن الـ views لا تقبل الإدخال أبداً في أي حالة",
      "لأن اسم الـ view طويل",
      "لأن COUNT تمنع القراءة أيضاً"
    ],
    "answer": 0,
    "explanation": "الإدخال عبر view يتطلب مقابلة واضحة بين صف الـ view وصف واحد في الجدول الأساسي، والتجميع يكسر هذه المقابلة."
  },
  {
    "id": "sql-13-018",
    "topic": "DDL and views",
    "difficulty": "medium",
    "question": "ما فائدة كتابة DROP TABLE IF EXISTS بدل DROP TABLE وحده في سكربت إعداد؟",
    "options": [
      "تسريع حذف الجدول الكبير",
      "حذف الجدول مع كل الجداول المرتبطة به",
      "تجنّب خطأ إيقاف السكربت إذا لم يكن الجدول موجوداً أصلاً",
      "استعادة الجدول بعد حذفه"
    ],
    "answer": 2,
    "explanation": "IF EXISTS يجعل الأمر آمناً للتكرار: إن غاب الجدول لا يحدث خطأ، فيصلح لسكربتات الإعداد القابلة لإعادة التشغيل."
  },
  {
    "id": "sql-13-019",
    "topic": "DDL and views",
    "difficulty": "medium",
    "question": "ما الخاصية المميزة للجدول المؤقت TEMPORARY TABLE مقارنة بالجدول العادي؟",
    "options": [
      "يخزّن البيانات مضغوطة دائماً",
      "يقتصر وجوده على الجلسة الحالية ويختفي بانتهائها عادة",
      "لا يقبل إلا صفاً واحداً",
      "يُقرأ فقط ولا يقبل الإدخال"
    ],
    "answer": 1,
    "explanation": "الجدول المؤقت مرتبط بالجلسة التي أنشأته، فيفيد في الحسابات الوسيطة دون تلويث مخطط قاعدة البيانات الدائم."
  },
  {
    "id": "sql-13-020",
    "topic": "DDL and views",
    "difficulty": "medium",
    "question": "أي تعديل بنيوي يمكن تنفيذه بـ ALTER TABLE دون حذف الجدول وإعادة إنشائه؟",
    "options": [
      "استرجاع صفوف محذوفة سابقاً",
      "نسخ الجدول إلى قاعدة بيانات أخرى",
      "تحويل الجدول إلى view",
      "تغيير اسم عمود أو نوع بياناته"
    ],
    "answer": 3,
    "explanation": "ALTER TABLE يعدّل البنية القائمة مثل إعادة تسمية عمود أو تغيير نوعه، مع بقاء البيانات."
  },
  {
    "id": "sql-13-021",
    "topic": "DDL and views",
    "difficulty": "hard",
    "question": "في PostgreSQL تحديداً، أي عبارة صحيحة عن TRUNCATE TABLE؟",
    "options": [
      "يمكن التراجع عنه داخل معاملة، ولا يُطلق مشغّلات DELETE على الصفوف",
      "لا يمكن التراجع عنه أبداً لأنه خارج المعاملات",
      "يُطلق مشغّلات DELETE لكل صف محذوف",
      "يحذف بنية الجدول مع الصفوف"
    ],
    "answer": 0,
    "explanation": "في PostgreSQL أمر TRUNCATE معاملاتي قابل للتراجع، وهو أسرع من DELETE لأنه لا يعالج الصفوف فردياً ولا يُطلق مشغّلات DELETE."
  },
  {
    "id": "sql-13-022",
    "topic": "DDL and views",
    "difficulty": "hard",
    "question": "ما أثر إضافة WITH CHECK OPTION إلى view قابل للتحديث؟",
    "code": "CREATE VIEW cheap_products AS\nSELECT * FROM products WHERE price < 100\nWITH CHECK OPTION;",
    "options": [
      "يمنع قراءة المنتجات الرخيصة",
      "يسرّع الاستعلام عن الـ view",
      "يمنع إدخال أو تحديث صف عبر الـ view إذا خالف شرطه price < 100",
      "يجعل عمود price مفتاحاً أساسياً"
    ],
    "answer": 2,
    "explanation": "CHECK OPTION يضمن أن أي كتابة عبر الـ view تنتج صفاً ظاهراً فيه، فلا يُدخَل منتج بسعر 150 عبر view مخصص لما دون 100."
  },
  {
    "id": "sql-13-023",
    "topic": "DDL and views",
    "difficulty": "hard",
    "question": "جدول orders فيه صفوف بقيم customer_id لا تقابل أي عميل في customers. ماذا يحدث عند محاولة إضافة مفتاح خارجي بينهما؟",
    "options": [
      "ينجح ويحذف الصفوف اليتيمة تلقائياً",
      "يفشل إنشاء القيد حتى تُصلَح الصفوف المخالفة أو تُحذف",
      "ينجح ويحوّل القيم اليتيمة إلى NULL تلقائياً",
      "ينجح لكن القيد لا يُطبَّق على الصفوف القديمة"
    ],
    "answer": 1,
    "explanation": "إضافة قيد مفتاح خارجي تتحقق من البيانات القائمة أولاً، فوجود صفوف يتيمة يمنع إنشاء القيد."
  },
  {
    "id": "sql-13-024",
    "topic": "DDL and views",
    "difficulty": "hard",
    "question": "في جدول فيه عمود مولّد GENERATED ALWAYS AS (quantity * unit_price)، ما القاعدة عند الإدخال؟",
    "options": [
      "يجب إدخال قيمة العمود يدوياً دائماً",
      "تُدخَل القيمة وتُتجاهل الصيغة",
      "يُترك العمود فارغاً فيبقى NULL",
      "لا تُدخَل قيمة صريحة؛ تُحسب تلقائياً من الصيغة"
    ],
    "answer": 3,
    "explanation": "العمود المولّد قيمته مشتقة بصيغة معرّفة في البنية، فإدخال قيمة صريحة له مرفوض ويُحسب من الأعمدة الأخرى."
  },
  {
    "id": "sql-13-025",
    "topic": "DDL and views",
    "difficulty": "hard",
    "question": "ما الفرق الجوهري بين materialized view والـ view العادي في PostgreSQL؟",
    "options": [
      "الـ materialized view يخزّن نتيجة الاستعلام مادياً ويحتاج تحديثاً REFRESH ليعكس البيانات الجديدة",
      "الـ materialized view أسرع دائماً ولا يحتاج أي تحديث",
      "الـ view العادي يخزّن البيانات والـ materialized لا يخزّن شيئاً",
      "لا فرق إلا في الاسم"
    ],
    "answer": 0,
    "explanation": "التخزين المادي يسرّع القراءة للاستعلامات الثقيلة، لكن النتيجة قد تصبح قديمة حتى يُنفَّذ REFRESH MATERIALIZED VIEW."
  },
  {
    "id": "sql-14-001",
    "topic": "Indexes and query plans basics",
    "difficulty": "easy",
    "question": "ما الغرض الأساسي من إنشاء index على عمود يُبحث به كثيراً؟",
    "options": [
      "تقليل حجم الجدول على القرص",
      "منع إدخال قيم مكررة في كل الحالات",
      "تسريع الوصول إلى الصفوف المطابقة دون مسح الجدول كاملاً",
      "ترتيب صفوف الجدول فعلياً حسب العمود دائماً"
    ],
    "answer": 2,
    "explanation": "الفهرس بنية مساعدة تتيح القفز إلى الصفوف المطابقة مباشرة بدل قراءة كل صفوف الجدول."
  },
  {
    "id": "sql-14-002",
    "topic": "Indexes and query plans basics",
    "difficulty": "easy",
    "question": "أي نوع استعلام يناسب فهرس B-tree أكثر؟",
    "options": [
      "البحث عن نمط في منتصف النص فقط",
      "المساواة والمجالات مثل price BETWEEN 10 AND 50",
      "تجميع النصوص الطويلة",
      "حذف الصفوف المكررة"
    ],
    "answer": 1,
    "explanation": "B-tree يحفظ المفاتيح مرتبة، فيدعم المساواة والمقارنات المجالية والترتيب بكفاءة."
  },
  {
    "id": "sql-14-003",
    "topic": "Indexes and query plans basics",
    "difficulty": "easy",
    "question": "ما كلفة إضافة فهارس كثيرة إلى جدول يُكتب فيه بكثافة؟",
    "options": [
      "لا توجد أي كلفة",
      "تتحول كل الاستعلامات إلى مسح كامل",
      "تُلغى القيود على الجدول",
      "مساحة تخزين إضافية وبطء في INSERT وUPDATE وDELETE لأن كل فهرس يجب تحديثه"
    ],
    "answer": 3,
    "explanation": "كل فهرس بنية إضافية تُصان مع كل كتابة، فالفهارس تسرّع القراءة مقابل كلفة في الكتابة والتخزين."
  },
  {
    "id": "sql-14-004",
    "topic": "Indexes and query plans basics",
    "difficulty": "easy",
    "question": "في معظم محركات قواعد البيانات، ماذا يحدث عند تعريف PRIMARY KEY؟",
    "options": [
      "يُنشأ فهرس تلقائياً لدعم تفرّد المفتاح والبحث به",
      "لا يُنشأ أي فهرس ويبقى البحث مسحاً كاملاً",
      "يُحذف أي فهرس آخر على الجدول",
      "يتحول الجدول إلى view"
    ],
    "answer": 0,
    "explanation": "فرض التفرّد والبحث بالمفتاح يحتاج بنية فهرسية، لذلك تنشئ المحركات فهرساً للمفتاح الأساسي تلقائياً عادة."
  },
  {
    "id": "sql-14-005",
    "topic": "Indexes and query plans basics",
    "difficulty": "easy",
    "question": "ما وظيفة أمر EXPLAIN قبل استعلام SELECT؟",
    "options": [
      "تنفيذ الاستعلام وحفظ نتيجته في جدول",
      "إنشاء فهرس مناسب تلقائياً",
      "عرض خطة التنفيذ التي اختارها المخطِّط دون إرجاع نتيجة الاستعلام نفسها",
      "حذف الصفوف البطيئة من الجدول"
    ],
    "answer": 2,
    "explanation": "EXPLAIN يكشف كيف سيُنفَّذ الاستعلام: نوع المسح والفهارس المستخدمة والتكلفة التقديرية، فيساعد على تشخيص البطء."
  },
  {
    "id": "sql-14-006",
    "topic": "Indexes and query plans basics",
    "difficulty": "easy",
    "question": "ماذا يعني ظهور Seq Scan أو Full Table Scan في خطة التنفيذ؟",
    "options": [
      "استخدام فهرس للوصول المباشر",
      "قراءة كل صفوف الجدول وفحصها واحداً واحداً",
      "تنفيذ الاستعلام على خادم آخر",
      "ترتيب النتائج تصاعدياً"
    ],
    "answer": 1,
    "explanation": "المسح الكامل يقرأ الجدول كله؛ قد يكون مناسباً للجداول الصغيرة أو عند جلب نسبة كبيرة من الصفوف، لكنه مكلف للبحث الانتقائي."
  },
  {
    "id": "sql-14-007",
    "topic": "Indexes and query plans basics",
    "difficulty": "easy",
    "question": "فهرس مركّب على (last_name, first_name). أي بحث يستفيد منه مباشرة بفضل قاعدة البادئة اليسرى leftmost prefix؟",
    "options": [
      "البحث بـ first_name وحده",
      "البحث دون أي شرط",
      "البحث في جدول آخر",
      "البحث بـ last_name وحده أو بـ last_name وfirst_name معاً"
    ],
    "answer": 3,
    "explanation": "الفهرس المركّب مرتب أولاً بالعمود الأول، فالبحث يبدأ منه؛ أما العمود الثاني وحده فلا يشكّل بداية مرتبة قابلة للقفز."
  },
  {
    "id": "sql-14-008",
    "topic": "Indexes and query plans basics",
    "difficulty": "easy",
    "question": "ما الفرق بين unique index والفهرس العادي؟",
    "options": [
      "unique index يفرض أيضاً عدم تكرار القيم المفهرسة",
      "unique index لا يسرّع البحث إطلاقاً",
      "الفهرس العادي يمنع التكرار والـ unique يسمح به",
      "unique index يعمل على الأعمدة النصية فقط"
    ],
    "answer": 0,
    "explanation": "إلى جانب تسريع البحث، يعمل unique index قيداً يرفض إدخال قيم مكررة في الأعمدة المفهرسة."
  },
  {
    "id": "sql-14-009",
    "topic": "Indexes and query plans basics",
    "difficulty": "medium",
    "question": "لماذا يكون فهرس على عمود gender ذي قيمتين فقط غالباً قليل الفائدة لاستعلام يجلب نصف الصفوف؟",
    "options": [
      "لأن الفهارس لا تعمل على النصوص",
      "لأن العمود صغير الحجم",
      "لأن انتقائية selectivity الشرط منخفضة، فيفضّل المخطِّط المسح الكامل على قفزات فهرسية كثيرة",
      "لأن gender لا يمكن فهرسته قانونياً"
    ],
    "answer": 2,
    "explanation": "حين يطابق الشرط نسبة كبيرة من الصفوف تصبح قراءة الجدول تسلسلياً أرخص من تتبّع مؤشرات الفهرس لكل صف."
  },
  {
    "id": "sql-14-010",
    "topic": "Indexes and query plans basics",
    "difficulty": "medium",
    "question": "ما المقصود بـ covering index في استعلام يقرأ id وemail بشرط على email؟",
    "options": [
      "فهرس يغطي كل جداول قاعدة البيانات",
      "فهرس يحتوي الأعمدة المطلوبة كلها فيُجاب الاستعلام منه دون الرجوع إلى الجدول",
      "فهرس يُخفى عن المخطِّط",
      "فهرس على عمود واحد فقط دائماً"
    ],
    "answer": 1,
    "explanation": "إذا احتوى الفهرس أعمدة الشرط والإخراج معاً أمكن تنفيذ index-only scan دون زيارة صفحات الجدول."
  },
  {
    "id": "sql-14-011",
    "topic": "Indexes and query plans basics",
    "difficulty": "medium",
    "question": "لدينا فهرس على (city, street) واستعلام بشرط street = 'Main' فقط. ما التوقع الأدق؟",
    "options": [
      "يُستخدم الفهرس بكفاءة كاملة كأن الشرط على city",
      "يُرفض الاستعلام لعدم وجود شرط على city",
      "يتحول street إلى مفتاح أساسي",
      "لا يستطيع الفهرس القفز مباشرة لأن العمود الأول غائب من الشرط، فيُرجَّح مسح أوسع"
    ],
    "answer": 3,
    "explanation": "ترتيب الفهرس يبدأ بـ city، وقيم street موزعة داخل كل مدينة، فلا توجد نقطة بداية واحدة للبحث بـ street وحده."
  },
  {
    "id": "sql-14-012",
    "topic": "Indexes and query plans basics",
    "difficulty": "medium",
    "question": "كيف يمكن لفهرس على عمود created_at أن يسرّع استعلاماً فيه ORDER BY created_at؟",
    "options": [
      "يقرأ الصفوف بترتيب الفهرس الجاهز فيتجنب عملية فرز منفصلة",
      "يحوّل التاريخ إلى نص أقصر",
      "يلغي الحاجة إلى شرط WHERE",
      "يضغط الجدول كاملاً"
    ],
    "answer": 0,
    "explanation": "مداخل B-tree مرتبة بالمفتاح، فاجتيازها بالترتيب يعطي النتيجة مرتبة دون خطوة sort إضافية."
  },
  {
    "id": "sql-14-013",
    "topic": "Indexes and query plans basics",
    "difficulty": "medium",
    "question": "أي شرط LIKE يستطيع فهرس B-tree عادي على عمود name الاستفادة منه عادة؟",
    "code": "-- أ: WHERE name LIKE 'Sara%'\n-- ب: WHERE name LIKE '%Sara'\n-- ج: WHERE name LIKE '%Sara%'",
    "options": [
      "ب فقط",
      "ج فقط",
      "أ فقط، لأن البادئة الثابتة تحدد مجالاً مرتباً في الفهرس",
      "الثلاثة بالكفاءة نفسها"
    ],
    "answer": 2,
    "explanation": "البادئة الثابتة 'Sara' تحصر البحث في مجال متصل من الفهرس المرتب، أما البدء بـ % فيلغي نقطة البداية المعروفة."
  },
  {
    "id": "sql-14-014",
    "topic": "Indexes and query plans basics",
    "difficulty": "medium",
    "question": "استعلام بشرط LOWER(email) = 'a@b.com' بطيء رغم وجود فهرس عادي على email. ما الحل الأنسب؟",
    "options": [
      "حذف الفهرس الحالي",
      "إنشاء functional index على التعبير LOWER(email) نفسه",
      "إضافة ORDER BY إلى الاستعلام",
      "تحويل email إلى رقم"
    ],
    "answer": 1,
    "explanation": "الفهرس العادي مرتب بقيم email الأصلية لا بناتج LOWER، ففهرسة التعبير نفسه تجعل الشرط قابلاً للاستفادة من الفهرس."
  },
  {
    "id": "sql-14-015",
    "topic": "Indexes and query plans basics",
    "difficulty": "medium",
    "question": "على ماذا يعتمد مخطِّط الاستعلامات query planner عند اختيار خطة التنفيذ؟",
    "options": [
      "ترتيب الأعمدة في CREATE TABLE فقط",
      "اسم الجدول وطوله",
      "عدد المستخدمين المتصلين فقط",
      "إحصاءات توزيع البيانات لتقدير عدد الصفوف وتكلفة كل خطة بديلة"
    ],
    "answer": 3,
    "explanation": "المخطِّط يقدّر انتقائية الشروط من الإحصاءات ثم يقارن كلف المسح الكامل والفهارس والربط لاختيار الأرخص تقديرياً."
  },
  {
    "id": "sql-14-016",
    "topic": "Indexes and query plans basics",
    "difficulty": "medium",
    "question": "في مصطلحات SQL Server، ما الفرق بين clustered index وnonclustered index؟",
    "options": [
      "الـ clustered يرتب بيانات الجدول نفسها بمفتاحه، والـ nonclustered بنية منفصلة تشير إلى الصفوف",
      "الـ nonclustered يرتب بيانات الجدول والـ clustered يشير إليها",
      "لا يمكن وجود أكثر من nonclustered واحد",
      "الـ clustered يعمل على النصوص فقط"
    ],
    "answer": 0,
    "explanation": "لأن بيانات الجدول لها ترتيب مادي واحد، يوجد clustered index واحد على الأكثر، بينما تتعدد الفهارس غير العنقودية المنفصلة."
  },
  {
    "id": "sql-14-017",
    "topic": "Indexes and query plans basics",
    "difficulty": "hard",
    "question": "فهرس على (a, b, c) واستعلام بشرط a = 1 AND b > 10 AND c = 5. ما حدود استفادة الفهرس؟",
    "options": [
      "يُستخدم c للقفز المباشر قبل b",
      "لا يُستخدم الفهرس إطلاقاً لوجود مجال",
      "يُستخدم a للمساواة ثم b للمجال، ويُفحص c ترشيحاً داخل المجال دون تضييق القفزة به",
      "تُلغى شروط b وc من النتيجة"
    ],
    "answer": 2,
    "explanation": "بعد عمود المجال b تتوزع قيم c على مدى واسع، فلا تشكّل مجالاً متصلاً واحداً؛ يبقى c شرط ترشيح داخل الصفوف المجلوبة."
  },
  {
    "id": "sql-14-018",
    "topic": "Indexes and query plans basics",
    "difficulty": "hard",
    "question": "ما ميزة partial index في PostgreSQL مثل الفهرس التالي؟",
    "code": "CREATE INDEX idx_pending ON orders(created_at)\nWHERE status = 'pending';",
    "options": [
      "يفهرس كل الصفوف مرتين",
      "أصغر حجماً لأنه يفهرس الصفوف المعلّقة فقط، ويخدم الاستعلامات التي يتضمن شرطها status = 'pending'",
      "يمنع إدخال طلبات جديدة",
      "يحوّل status إلى مفتاح أساسي"
    ],
    "answer": 1,
    "explanation": "حصر الفهرس في شريحة الصفوف المهمة يقلل حجمه وكلفة صيانته، بشرط أن يثبت المخطِّط أن شرط الاستعلام يستلزم شرط الفهرس."
  },
  {
    "id": "sql-14-019",
    "topic": "Indexes and query plans basics",
    "difficulty": "hard",
    "question": "استعلام بشرط city = 'A' OR city = 'B' مع فهرس على city. ما الخطة الممكنة في محركات مثل PostgreSQL؟",
    "options": [
      "يُرفض الاستعلام لوجود OR",
      "يُمسح الجدول دائماً مهما كانت الانتقائية",
      "يُحذف الفهرس تلقائياً",
      "دمج نتائج بحثين فهرسيين عبر bitmap OR ثم جلب الصفوف"
    ],
    "answer": 3,
    "explanation": "يمكن تنفيذ كل طرف من OR ببحث فهرسي ثم دمج مجموعتي الصفوف، وهو أرخص من المسح الكامل إذا كانت النتيجتان انتقائيتين."
  },
  {
    "id": "sql-14-020",
    "topic": "Indexes and query plans basics",
    "difficulty": "hard",
    "question": "ما تحذير استخدام EXPLAIN ANALYZE في PostgreSQL على أمر UPDATE؟",
    "options": [
      "ينفّذ الأمر فعلياً ويغيّر البيانات، فلا يُستخدم للتجربة إلا داخل معاملة تُراجَع",
      "لا يعمل إلا على SELECT",
      "يحذف الفهارس قبل التنفيذ",
      "يحوّل UPDATE إلى SELECT تلقائياً"
    ],
    "answer": 0,
    "explanation": "ANALYZE يقيس التنفيذ الحقيقي بتنفيذه، لذلك يُلفّ داخل BEGIN ثم ROLLBACK عند فحص أوامر الكتابة."
  },
  {
    "id": "sql-14-021",
    "topic": "Indexes and query plans basics",
    "difficulty": "hard",
    "question": "متى يكون hash index مناسباً ومتى يعجز مقارنة بـ B-tree؟",
    "options": [
      "يناسب المجالات ويعجز عن المساواة",
      "يناسب الترتيب ويعجز عن المساواة",
      "يناسب المساواة الدقيقة، ويعجز عن المجالات والترتيب لأن التجزئة تدمّر ترتيب القيم",
      "يناسب كل الاستعلامات دون استثناء"
    ],
    "answer": 2,
    "explanation": "دالة التجزئة توزع القيم دون حفظ ترتيبها، فتصلح للبحث عن قيمة بعينها لا عن مدى أو ترتيب."
  },
  {
    "id": "sql-14-022",
    "topic": "Indexes and query plans basics",
    "difficulty": "hard",
    "question": "لماذا يُنصح غالباً بفهرسة عمود المفتاح الخارجي orders.customer_id رغم أنه ليس مفتاحاً أساسياً؟",
    "options": [
      "لأنه يصبح فريداً تلقائياً",
      "لأنه يسرّع الربط مع customers والتحقق عند حذف عميل أو تحديث مفتاحه",
      "لأنه يمنع حذف الطلبات",
      "لأنه يلغي الحاجة إلى قيد المفتاح الخارجي"
    ],
    "answer": 1,
    "explanation": "عمليات الربط وحذف الأب تبحث عن الصفوف التابعة بقيمة المفتاح الخارجي، وبدون فهرس تُمسح orders كاملة في كل مرة."
  },
  {
    "id": "sql-14-023",
    "topic": "Indexes and query plans basics",
    "difficulty": "hard",
    "question": "جدول فيه عشرون فهرساً واستعلامات قراءته سريعة لكن إدخاله بطيء جداً. ما التشخيص الأرجح؟",
    "options": [
      "الفهارس لا تؤثر في الإدخال أبداً",
      "الجدول يحتاج فهارس أكثر",
      "المفتاح الأساسي مفقود حتماً",
      "كل INSERT يحدّث الفهارس العشرين كلها، فكلفة الصيانة تفوق فائدة فهارس غير مستخدمة"
    ],
    "answer": 3,
    "explanation": "الفهرس غير المستخدم في القراءة كلفة صافية على الكتابة والتخزين، وحذفه بعد التحقق من عدم استخدامه يسرّع الإدخال."
  },
  {
    "id": "sql-14-024",
    "topic": "Indexes and query plans basics",
    "difficulty": "hard",
    "question": "في PostgreSQL، تقديرات المخطِّط لعدد الصفوف خاطئة بشدة عند الجمع بين شرطي city وzip المرتبطين ببعضهما. ما السبب والحل؟",
    "options": [
      "الإحصاءات أحادية العمود تفترض الاستقلال، والحل إنشاء extended statistics على العمودين معاً",
      "الفهرس تالف ويجب حذفه",
      "الاستعلام يحتاج ORDER BY",
      "نوع البيانات نصي فلا تُحسب إحصاءات"
    ],
    "answer": 0,
    "explanation": "ارتباط العمودين يجعل ضرب الانتقائيتين تقديراً مضللاً، والإحصاءات الموسعة تلتقط العلاقة بينهما لتحسين التقدير."
  },
  {
    "id": "sql-14-025",
    "topic": "Indexes and query plans basics",
    "difficulty": "hard",
    "question": "استعلام يرتّب بـ ORDER BY a ASC, b DESC باستمرار. ما الفهرس الأنسب لتجنّب الفرز في PostgreSQL؟",
    "code": "SELECT * FROM t ORDER BY a ASC, b DESC;",
    "options": [
      "فهرس على b وحده",
      "فهرس على (b, a) بأي اتجاه",
      "فهرس على (a ASC, b DESC) يطابق اتجاهي الترتيب المختلطين",
      "لا يمكن تجنّب الفرز بأي فهرس"
    ],
    "answer": 2,
    "explanation": "المسح العكسي للفهرس يعكس الاتجاهين معاً، فالترتيب المختلط يحتاج فهرساً معرّفاً باتجاه كل عمود كما في الاستعلام."
  },
  {
    "id": "sql-15-001",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "easy",
    "question": "ما المقصود بالمعاملة transaction في قواعد البيانات؟",
    "options": [
      "استعلام SELECT واحد فقط",
      "مجموعة عمليات تُعامل وحدة واحدة: تنجح كلها أو تُلغى كلها",
      "نسخة احتياطية من الجدول",
      "اتصال مستخدم واحد بقاعدة البيانات"
    ],
    "answer": 1,
    "explanation": "المعاملة تجمع عمليات مترابطة كتحويل مبلغ بين حسابين، فلا يصح تنفيذ نصفها دون الآخر."
  },
  {
    "id": "sql-15-002",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "easy",
    "question": "ماذا يفعل أمر COMMIT؟",
    "options": [
      "يلغي تغييرات المعاملة",
      "يبدأ معاملة جديدة",
      "يوقف قاعدة البيانات",
      "يثبّت تغييرات المعاملة نهائياً ويجعلها مرئية للآخرين"
    ],
    "answer": 3,
    "explanation": "COMMIT ينهي المعاملة بنجاح، فتصبح تغييراتها دائمة ومرئية للمعاملات الأخرى."
  },
  {
    "id": "sql-15-003",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "easy",
    "question": "ماذا يفعل أمر ROLLBACK؟",
    "options": [
      "يتراجع عن تغييرات المعاملة الحالية غير المثبّتة ويعيد البيانات إلى ما قبلها",
      "يثبّت التغييرات نهائياً",
      "يحذف الجداول التي لمستها المعاملة",
      "يبدأ معاملة جديدة تلقائياً"
    ],
    "answer": 0,
    "explanation": "ROLLBACK يلغي أثر المعاملة الجارية كأنها لم تحدث، وهو ما يحفظ سلامة البيانات عند وقوع خطأ."
  },
  {
    "id": "sql-15-004",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "easy",
    "question": "ماذا تعني الذرّية Atomicity في خصائص ACID؟",
    "options": [
      "سرعة تنفيذ المعاملة",
      "صغر حجم المعاملة",
      "الكل أو لا شيء: تُنفَّذ عمليات المعاملة جميعاً أو لا يُنفَّذ أي منها",
      "تنفيذ المعاملات واحدة تلو الأخرى فقط"
    ],
    "answer": 2,
    "explanation": "الذرّية تمنع بقاء أثر جزئي، ففي التحويل البنكي لا يُخصم من حساب دون أن يُضاف إلى الآخر."
  },
  {
    "id": "sql-15-005",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "easy",
    "question": "ماذا تعني الاتساقية Consistency في ACID؟",
    "options": [
      "ثبات سرعة الاستعلامات",
      "انتقال قاعدة البيانات من حالة صالحة تحترم القيود إلى حالة صالحة أخرى",
      "تطابق نسخ الجداول في كل الخوادم لحظياً",
      "عدم تغيّر البيانات أبداً"
    ],
    "answer": 1,
    "explanation": "المعاملة الناجحة يجب أن تحافظ على قواعد سلامة البيانات كالقيود والمفاتيح، فلا تترك حالة مخالفة لها."
  },
  {
    "id": "sql-15-006",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "easy",
    "question": "ماذا تعني العزلة Isolation في ACID؟",
    "options": [
      "فصل قاعدة البيانات عن الشبكة",
      "حذف البيانات المؤقتة",
      "تشفير البيانات أثناء التخزين",
      "ألا تتداخل المعاملات المتزامنة بحيث ترى كلٌّ منها حالة وسيطة غير مكتملة للأخرى بحسب مستوى العزل"
    ],
    "answer": 3,
    "explanation": "العزلة تنظّم رؤية المعاملات المتزامنة لتغييرات بعضها، ومستواها يحدد الظواهر المسموحة كالقراءة غير القابلة للتكرار."
  },
  {
    "id": "sql-15-007",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "easy",
    "question": "ماذا تعني الديمومة Durability في ACID؟",
    "options": [
      "بقاء تغييرات المعاملة المثبّتة حتى بعد انقطاع الكهرباء أو تعطل الخادم",
      "بقاء المعاملة مفتوحة مدة طويلة",
      "عدم حذف أي بيانات قديمة",
      "سرعة استرجاع النسخ الاحتياطية"
    ],
    "answer": 0,
    "explanation": "بعد COMMIT يجب ألا تضيع التغييرات عند أي عطل لاحق، ويتحقق ذلك عادة بسجل الكتابة المسبق WAL."
  },
  {
    "id": "sql-15-008",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "easy",
    "question": "ما دور أمر BEGIN في جلسة SQL؟",
    "options": [
      "إنهاء الاتصال",
      "تثبيت التغييرات السابقة",
      "بدء معاملة صريحة تجمع الأوامر التالية حتى COMMIT أو ROLLBACK",
      "إنشاء جدول مؤقت"
    ],
    "answer": 2,
    "explanation": "BEGIN يفتح حدود المعاملة، فلا تُثبَّت الأوامر التالية نهائياً حتى يصدر COMMIT."
  },
  {
    "id": "sql-15-009",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "easy",
    "question": "ما فائدة SAVEPOINT داخل معاملة طويلة؟",
    "options": [
      "حفظ نسخة من قاعدة البيانات كاملة",
      "التراجع عن جزء من المعاملة بعد النقطة دون إلغائها كلها",
      "تسريع تنفيذ المعاملة",
      "منع المعاملات الأخرى من القراءة"
    ],
    "answer": 1,
    "explanation": "نقطة الحفظ علامة وسيطة يمكن الرجوع إليها بـ ROLLBACK TO SAVEPOINT مع بقاء ما قبلها من عمل المعاملة."
  },
  {
    "id": "sql-15-010",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "medium",
    "question": "ما القراءة القذرة dirty read؟",
    "options": [
      "قراءة بيانات محذوفة نهائياً",
      "قراءة صفوف مكررة",
      "قراءة بيانات تالفة في القرص",
      "قراءة تغييرات معاملة أخرى لم تُثبَّت بعد وقد تُلغى لاحقاً"
    ],
    "answer": 3,
    "explanation": "الخطر أن تبني قراراً على قيمة لم تُثبَّت ثم تختفي بالتراجع، لذلك تمنعها مستويات العزل من Read Committed فأعلى."
  },
  {
    "id": "sql-15-011",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "medium",
    "question": "معاملة قرأت رصيد حساب فكان 100، ثم قرأته ثانية داخل المعاملة نفسها فكان 150 بعد تثبيت معاملة أخرى. ما اسم هذه الظاهرة؟",
    "options": [
      "non-repeatable read",
      "dirty read",
      "phantom read",
      "deadlock"
    ],
    "answer": 0,
    "explanation": "تغيّر قيمة الصف نفسه بين قراءتين داخل معاملة واحدة هو القراءة غير القابلة للتكرار."
  },
  {
    "id": "sql-15-012",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "medium",
    "question": "معاملة نفّذت الاستعلام نفسه بشرط مجال مرتين، فظهرت في المرة الثانية صفوف جديدة مطابقة لم تكن موجودة. ما اسم الظاهرة؟",
    "code": "SELECT * FROM orders WHERE total > 500;",
    "options": [
      "dirty read",
      "lost update",
      "phantom read",
      "write skew"
    ],
    "answer": 2,
    "explanation": "ظهور صفوف شبحية جديدة مطابقة لشرط الاستعلام بين تنفيذين داخل المعاملة هو phantom read."
  },
  {
    "id": "sql-15-013",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "medium",
    "question": "وفق تعريف SQL القياسي، ماذا يمنع مستوى Read Committed وماذا يسمح؟",
    "options": [
      "يمنع كل الظواهر الثلاث",
      "يمنع dirty read، ويسمح بـ non-repeatable read وphantom read",
      "يسمح بـ dirty read ويمنع الباقي",
      "يمنع phantom فقط"
    ],
    "answer": 1,
    "explanation": "Read Committed يضمن قراءة بيانات مثبّتة فقط، لكن كل قراءة جديدة قد ترى تثبيتات أحدث فتتغير النتائج داخل المعاملة."
  },
  {
    "id": "sql-15-014",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "medium",
    "question": "وفق تعريف SQL القياسي، ما الذي يضيفه Repeatable Read على Read Committed؟",
    "options": [
      "يسمح بالقراءة القذرة",
      "يلغي الحاجة إلى COMMIT",
      "يجعل المعاملات أسرع دائماً",
      "يمنع أيضاً non-repeatable read فيبقى الصف المقروء ثابتاً داخل المعاملة"
    ],
    "answer": 3,
    "explanation": "المستوى الأعلى يثبّت قيم الصفوف المقروءة طوال المعاملة، بينما قد تبقى الصفوف الشبحية ممكنة في التعريف القياسي."
  },
  {
    "id": "sql-15-015",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "medium",
    "question": "ماذا يضمن مستوى Serializable، وهو الأعلى عزلاً؟",
    "options": [
      "أن تكون نتيجة تنفيذ المعاملات المتزامنة مكافئة لتنفيذها متسلسلة بترتيب ما",
      "أن تعمل معاملة واحدة فقط في قاعدة البيانات كلها",
      "أن لا تحدث أخطاء أبداً",
      "أن تُنفَّذ المعاملات بأقصى سرعة"
    ],
    "answer": 0,
    "explanation": "القابلية للتسلسل تعني أن التزامن لا ينتج حالة مستحيلة لو نُفذت المعاملات واحدة بعد أخرى، وقد يتحقق ذلك بإلغاء بعضها عند التعارض."
  },
  {
    "id": "sql-15-016",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "medium",
    "question": "معاملتان قرأتا مخزون منتج = 10، وكلتاهما كتبت 9 بعد بيع قطعة، فأصبح المخزون 9 بدل 8. ما اسم المشكلة؟",
    "options": [
      "phantom read",
      "dirty read",
      "lost update",
      "deadlock"
    ],
    "answer": 2,
    "explanation": "كتابة المعاملة الثانية طمست أثر الأولى لأن كلتيهما بنتا على القيمة القديمة نفسها، وهو التحديث الضائع."
  },
  {
    "id": "sql-15-017",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "medium",
    "question": "معاملة A تقفل صفاً وتنتظر صفاً قفلته B، وB تنتظر صف A. ماذا يحدث عادة؟",
    "options": [
      "تنجح المعاملتان معاً دائماً",
      "يكتشف المحرك الجمود deadlock فيلغي إحدى المعاملتين لتتقدم الأخرى",
      "تُحذف الصفوف المقفلة",
      "يُعاد تشغيل قاعدة البيانات"
    ],
    "answer": 1,
    "explanation": "دورة الانتظار لا تنحل ذاتياً، فيختار المحرك ضحية يلغيها ويحرر أقفالها، وعلى التطبيق إعادة محاولة المعاملة الملغاة."
  },
  {
    "id": "sql-15-018",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "medium",
    "question": "ماذا يعني وضع autocommit المفعّل افتراضياً في كثير من الأدوات؟",
    "options": [
      "تُلغى كل الأوامر تلقائياً",
      "لا يمكن استخدام ROLLBACK أبداً",
      "تُحفظ نسخة احتياطية بعد كل أمر",
      "كل أمر منفرد يُثبَّت فور نجاحه كمعاملة مستقلة ما لم تبدأ معاملة صريحة"
    ],
    "answer": 3,
    "explanation": "في autocommit لا تنتظر الأوامر COMMIT يدوياً، فمن أراد تجميع أوامر ذرّياً وجب أن يبدأ معاملة صريحة."
  },
  {
    "id": "sql-15-019",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "hard",
    "question": "في PostgreSQL، معاملتان بمستوى Repeatable Read عدّلتا الصف نفسه بالتزامن. ما النتيجة المتوقعة؟",
    "options": [
      "تنجح واحدة وتتلقى الأخرى خطأ تسلسل serialization error يستوجب إعادة المعاملة",
      "تنجح الاثنتان ويُدمج التعديلان",
      "تُكتب القيمتان معاً في الصف",
      "يُقفل الجدول كاملاً حتى نهاية اليوم"
    ],
    "answer": 0,
    "explanation": "PostgreSQL يعمل بلقطة ثابتة في هذا المستوى، فتعديل صف غيّرته معاملة مثبّتة بعد اللقطة يرفع خطأ يجب معه إعادة المحاولة."
  },
  {
    "id": "sql-15-020",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "hard",
    "question": "لماذا يجب أن يكون كود التطبيق مستعداً لإعادة تنفيذ معاملة Serializable كاملة عند فشلها؟",
    "options": [
      "لأن Serializable لا يكتب البيانات أصلاً",
      "لأن COMMIT لا يعمل في هذا المستوى",
      "لأن المحرك قد يلغي المعاملة عند رصد تعارض تسلسل، والإعادة من البداية هي الطريق الصحيح",
      "لأن إعادة التنفيذ تسرّع الاستعلام"
    ],
    "answer": 2,
    "explanation": "العزل الأعلى يتحقق أحياناً بإلغاء معاملة متعارضة بدل حجبها، فإعادة المحاولة جزء طبيعي من التصميم لا استثناء نادر."
  },
  {
    "id": "sql-15-021",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "hard",
    "question": "في PostgreSQL بمستوى Read Committed، نفّذت معاملة الاستعلام نفسه مرتين وبينهما ثبّتت معاملة أخرى تغييراً. ماذا ترى؟",
    "options": [
      "اللقطة نفسها في المرتين حتماً",
      "النتيجة الثانية تعكس التغيير المثبّت، لأن كل أمر يأخذ لقطة جديدة",
      "خطأ تسلسل فوري",
      "لا ترى أي بيانات"
    ],
    "answer": 1,
    "explanation": "في Read Committed اللقطة على مستوى الأمر لا المعاملة، فالقراءات المتكررة قد تختلف داخل المعاملة الواحدة."
  },
  {
    "id": "sql-15-022",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "hard",
    "question": "ما فكرة القفل المتفائل optimistic locking باستخدام عمود version عند تحديث صف؟",
    "code": "UPDATE products SET price = 90, version = version + 1\nWHERE id = 5 AND version = 3;",
    "options": [
      "قفل الصف منذ لحظة قراءته حتى التحديث",
      "منع أي مستخدم آخر من قراءة الصف",
      "حذف الصف عند تعارض النسخ",
      "التحقق عند الكتابة أن النسخة لم تتغير منذ القراءة، فإن تغيّرت لم يُحدَّث أي صف وعولج التعارض"
    ],
    "answer": 3,
    "explanation": "لا يُحتجز قفل أثناء التفكير، بل يُشترط رقم النسخة المقروء في WHERE، فصفر صفوف محدّثة يعني أن آخر سبقك إلى التعديل."
  },
  {
    "id": "sql-15-023",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "hard",
    "question": "قاعدة عمل: يجب أن يبقى طبيب واحد على الأقل مناوباً، ومعاملتان ألغت كلٌّ منهما مناوبة طبيب مختلف بعد التحقق من بقاء الآخر. أي مستوى عزل يمنع هذا الخلل write skew؟",
    "options": [
      "Serializable، لأنه يمنع نتيجة مستحيلة في أي تنفيذ متسلسل",
      "Read Uncommitted",
      "Read Committed دائماً",
      "لا علاقة لمستوى العزل بالمشكلة"
    ],
    "answer": 0,
    "explanation": "كل معاملة رأت حالة صالحة وكتبت في صف مختلف فلم يتصادم قفل، وSerializable وحده يرصد أن النتيجة النهائية مستحيلة تسلسلياً."
  },
  {
    "id": "sql-15-024",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "hard",
    "question": "أرسل التطبيق COMMIT ثم انقطع الاتصال قبل وصول التأكيد. ما التصميم الآمن قبل إعادة إرسال عملية دفع؟",
    "options": [
      "إعادة الإرسال فوراً دون تحقق",
      "حذف العملية من قاعدة البيانات",
      "استخدام معرّف طلب فريد idempotency key بقيد UNIQUE للتحقق هل نُفذت العملية أصلاً",
      "فتح معاملة أطول في المرة التالية"
    ],
    "answer": 2,
    "explanation": "نتيجة COMMIT غير مؤكدة، فالمعرّف الفريد يجعل إعادة المحاولة آمنة: إن كانت العملية مثبّتة رُفض التكرار بدل خصم المبلغ مرتين."
  },
  {
    "id": "sql-15-025",
    "topic": "Transactions, ACID and isolation",
    "difficulty": "hard",
    "question": "ما المقايضة العملية لرفع مستوى العزل إلى Serializable في نظام كثير التزامن؟",
    "options": [
      "سرعة أعلى دائماً دون أي كلفة",
      "سلامة أقوى مقابل احتمال إلغاء معاملات متعارضة وإعادتها وانخفاض التزامن الفعّال",
      "إلغاء الحاجة إلى الفهارس",
      "منع القراءة نهائياً أثناء الكتابة في كل المحركات"
    ],
    "answer": 1,
    "explanation": "العزل الأقوى يقلل الشذوذات لكنه يزيد التعارضات والإلغاءات، فيُختار بحسب حساسية قواعد العمل لا افتراضياً لكل شيء."
  },
  {
    "id": "sql-16-001",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "easy",
    "question": "في نموذج الكيانات والعلاقات ERD، ماذا يمثل الصف الواحد في جدول students؟",
    "options": [
      "علاقة بين جدولين",
      "خاصية من خصائص الكيان",
      "مفتاحاً خارجياً",
      "مثيلاً واحداً instance من كيان الطالب"
    ],
    "answer": 3,
    "explanation": "الكيان نوع عام كالطالب، وكل صف يمثل فرداً بعينه منه، بينما الأعمدة هي خصائصه."
  },
  {
    "id": "sql-16-002",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "easy",
    "question": "ما وظيفة المفتاح الأساسي primary key في تصميم الجدول؟",
    "options": [
      "تعريف كل صف تعريفاً فريداً لا يتكرر",
      "ترتيب الصفوف عند العرض",
      "ربط الجدول بكل الجداول الأخرى",
      "تخزين أكبر قيمة في الجدول"
    ],
    "answer": 0,
    "explanation": "المفتاح الأساسي هو هوية الصف التي تشير إليها الجداول الأخرى وتميّزه عن سواه."
  },
  {
    "id": "sql-16-003",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "easy",
    "question": "ماذا يفعل المفتاح الخارجي foreign key في جدول orders مشيراً إلى customers؟",
    "options": [
      "ينسخ بيانات العميل كلها داخل الطلب",
      "يجعل كل طلب فريداً",
      "يضمن أن قيمة customer_id تقابل عميلاً موجوداً فعلاً في customers",
      "يمنع حذف أي طلب"
    ],
    "answer": 2,
    "explanation": "المفتاح الخارجي يفرض سلامة مرجعية: لا طلب لعميل غير موجود في الجدول الأب."
  },
  {
    "id": "sql-16-004",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "easy",
    "question": "عميل واحد له طلبات كثيرة، وكل طلب لعميل واحد. أين يوضع المفتاح الخارجي؟",
    "options": [
      "في customers مشيراً إلى orders",
      "في orders مشيراً إلى customers، أي في طرف الـ many",
      "في الجدولين معاً حتماً",
      "لا حاجة لمفتاح خارجي"
    ],
    "answer": 1,
    "explanation": "في علاقة واحد إلى كثير يوضع المفتاح الخارجي في جدول الطرف الكثير، فيحمل كل طلب معرّف عميله الواحد."
  },
  {
    "id": "sql-16-005",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "easy",
    "question": "طالب يسجل في مقررات كثيرة والمقرر يضم طلاباً كثيرين. ما التصميم الصحيح؟",
    "options": [
      "عمود course_ids نصي في students يضم قائمة مفصولة بفواصل",
      "مفتاح خارجي واحد في students نحو courses",
      "مفتاح خارجي واحد في courses نحو students",
      "جدول وسيط enrollments فيه مفتاحان خارجيان نحو الطالب والمقرر"
    ],
    "answer": 3,
    "explanation": "علاقة كثير إلى كثير لا تُخزَّن بمفتاح خارجي واحد، بل بجدول ربط يحوّلها إلى علاقتين واحد إلى كثير."
  },
  {
    "id": "sql-16-006",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "easy",
    "question": "ما الذي يتطلبه الشكل النظامي الأول 1NF؟",
    "options": [
      "قيم ذرّية atomic في كل خلية دون مجموعات أو قوائم متكررة داخل العمود",
      "حذف كل المفاتيح الخارجية",
      "جدول واحد لكل قاعدة البيانات",
      "أن تكون كل الأعمدة رقمية"
    ],
    "answer": 0,
    "explanation": "1NF يمنع تخزين قائمة هواتف في خلية واحدة؛ كل قيمة في صفها وعمودها لتصبح قابلة للبحث والتقييد."
  },
  {
    "id": "sql-16-007",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "easy",
    "question": "ما الذي يعالجه الشكل النظامي الثاني 2NF؟",
    "options": [
      "الاعتماد المتعدي عبر عمود وسيط",
      "القيم غير الذرية في الخلية",
      "الاعتماد الجزئي: عمود غير مفتاحي يعتمد على جزء فقط من مفتاح أساسي مركّب",
      "تكرار أسماء الجداول"
    ],
    "answer": 2,
    "explanation": "إذا كان المفتاح مركّباً واعتمد عمود على أحد جزأيه فقط، نُقل إلى جدول ذلك الجزء لإزالة التكرار وشذوذ التحديث."
  },
  {
    "id": "sql-16-008",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "easy",
    "question": "ما الذي يعالجه الشكل النظامي الثالث 3NF؟",
    "options": [
      "الاعتماد الجزئي على المفتاح المركّب",
      "الاعتماد المتعدي: عمود غير مفتاحي يعتمد على عمود غير مفتاحي آخر",
      "غياب المفتاح الأساسي",
      "كثرة الصفوف في الجدول"
    ],
    "answer": 1,
    "explanation": "في 3NF تعتمد الأعمدة غير المفتاحية على المفتاح مباشرة، لا عبر عمود وسيط يسبب تكراراً عند تغيّره."
  },
  {
    "id": "sql-16-009",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "easy",
    "question": "ماذا تعني العلاقة cardinality في مخطط ERD؟",
    "options": [
      "عدد أعمدة الجدول",
      "حجم قاعدة البيانات",
      "سرعة الاستعلام عن العلاقة",
      "عدد مثيلات كيان يمكن أن ترتبط بمثيل من الكيان الآخر، كواحد إلى كثير"
    ],
    "answer": 3,
    "explanation": "العددية تصف حدود الارتباط بين الكيانين، وهي ما يحدد موضع المفتاح الخارجي أو الحاجة لجدول وسيط."
  },
  {
    "id": "sql-16-010",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "easy",
    "question": "موظف قد لا يكون له مدير إذا كان في أعلى الهرم. كيف يُعبَّر عن ذلك في التصميم؟",
    "options": [
      "عمود manager_id مفتاح خارجي قابل لقيم NULL يشير إلى employees نفسه",
      "حذف عمود المدير نهائياً",
      "إنشاء جدول منفصل لكل موظف",
      "جعل manager_id مفتاحاً أساسياً"
    ],
    "answer": 0,
    "explanation": "المشاركة الاختيارية تُمثَّل بقابلية NULL في المفتاح الخارجي، والعلاقة ذاتية لأن المدير موظف أيضاً."
  },
  {
    "id": "sql-16-011",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "medium",
    "question": "لماذا يُفضَّل جعل (student_id, course_id) مفتاحاً أساسياً مركّباً في جدول enrollments؟",
    "options": [
      "لتسريع حذف الطلاب",
      "لإلغاء الحاجة إلى المفاتيح الخارجية",
      "لمنع تسجيل الطالب نفسه في المقرر نفسه مرتين",
      "لترتيب التسجيلات أبجدياً"
    ],
    "answer": 2,
    "explanation": "تفرّد الزوج يفرض قاعدة العمل أن التسجيل الواحد لا يتكرر، ويعمل مفتاحاً للجدول الوسيط في آن واحد."
  },
  {
    "id": "sql-16-012",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "medium",
    "question": "ما الكيان الضعيف weak entity في تصميم ERD؟",
    "options": [
      "كيان بلا أي خصائص",
      "كيان لا يمكن أن يوجد أو يُعرَّف إلا مرتبطاً بكيان مالك، فيدخل مفتاح المالك في مفتاحه",
      "كيان صغير عدد الصفوف",
      "كيان لا يقبل التحديث"
    ],
    "answer": 1,
    "explanation": "مثال بند الطلب: لا معنى له دون طلبه، فيتكون مفتاحه من معرّف الطلب ورقم البند داخله."
  },
  {
    "id": "sql-16-013",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "medium",
    "question": "ما مقايضة إلغاء التطبيع denormalization المتعمد بتكرار اسم العميل داخل orders؟",
    "options": [
      "سلامة أعلى وسرعة أعلى معاً دون كلفة",
      "إلغاء الحاجة إلى المفاتيح",
      "تصغير حجم قاعدة البيانات",
      "قراءة أسرع بلا ربط، مقابل خطر اختلاف الاسم المكرر عن الأصل عند تحديثه"
    ],
    "answer": 3,
    "explanation": "التكرار يشتري سرعة قراءة بثمن شذوذ التحديث، فلا يُلجأ إليه إلا بقياس وحاجة واضحة."
  },
  {
    "id": "sql-16-014",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "medium",
    "question": "لماذا يُفضَّل غالباً مفتاح بديل surrogate key مولّد على البريد الإلكتروني مفتاحاً أساسياً للمستخدمين؟",
    "options": [
      "لأن البريد قد يتغير ويحمل معنى عملاً، بينما البديل ثابت لا معنى له فلا يتأثر بتغير البيانات",
      "لأن البريد لا يمكن فهرسته",
      "لأن المفتاح البديل أطول دائماً",
      "لأن المفاتيح الأساسية يجب أن تكون نصية"
    ],
    "answer": 0,
    "explanation": "ثبات الهوية مهم لأن المفتاح يُنسخ مراجعَ في جداول كثيرة، فتغيّر قيمة طبيعية كالبريد يجرّ تحديثات واسعة."
  },
  {
    "id": "sql-16-015",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "medium",
    "question": "جدول employees فيه عمودا department_id وdepartment_name معاً. ما مشكلة التطبيع هنا؟",
    "options": [
      "لا مشكلة إطلاقاً",
      "غياب مفتاح أساسي",
      "اسم القسم يعتمد على department_id لا على مفتاح الموظف، فيتكرر مع كل موظف ويشذّ عند إعادة تسمية القسم",
      "كثرة الأعمدة النصية"
    ],
    "answer": 2,
    "explanation": "هذا اعتماد متعدٍّ يخالف 3NF؛ الحل جدول departments مستقل يبقى منه المعرّف فقط في employees."
  },
  {
    "id": "sql-16-016",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "medium",
    "question": "لشخص أرقام هواتف متعددة يجب البحث برقم منها. ما التصميم المطبّع؟",
    "options": [
      "أعمدة phone1 وphone2 وphone3 في جدول الأشخاص",
      "جدول phones منفصل فيه مفتاح خارجي نحو الشخص وصف لكل رقم",
      "عمود نصي واحد يضم الأرقام مفصولة بفواصل",
      "تجاهل الأرقام الإضافية"
    ],
    "answer": 1,
    "explanation": "الخاصية متعددة القيم تتحول إلى جدول تابع بعلاقة واحد إلى كثير، فيُضاف أي عدد من الأرقام ويُبحث بها مباشرة."
  },
  {
    "id": "sql-16-017",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "medium",
    "question": "أين توضع درجة الطالب في مقرر grade: في students أم courses أم enrollments؟",
    "options": [
      "في students",
      "في courses",
      "تُحسب دائماً ولا تُخزَّن",
      "في enrollments، لأنها خاصية العلاقة بين طالب بعينه ومقرر بعينه"
    ],
    "answer": 3,
    "explanation": "الدرجة لا تصف الطالب وحده ولا المقرر وحده بل ارتباطهما، فمكانها الجدول الوسيط."
  },
  {
    "id": "sql-16-018",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "medium",
    "question": "كل مستخدم له ملف تعريف واحد على الأكثر، وبعض المستخدمين بلا ملف. ما تصميم علاقة واحد إلى واحد الاختيارية الأنسب؟",
    "options": [
      "مفتاح خارجي فريد UNIQUE قابل لـ NULL في جدول profiles يشير إلى users",
      "عمود profile_id مكرر في users دون قيد",
      "جدول وسيط كثير إلى كثير",
      "دمج كل شيء في عمود نصي"
    ],
    "answer": 0,
    "explanation": "تفرّد المفتاح الخارجي يمنع أكثر من ملف للمستخدم، وقابلية غياب الصف أصلاً في profiles تمثل الاختيارية."
  },
  {
    "id": "sql-16-019",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "medium",
    "question": "ما شذوذ الحذف deletion anomaly الذي يعالجه التطبيع؟",
    "options": [
      "بطء حذف الصفوف الكبيرة",
      "منع حذف أي صف له مفتاح خارجي",
      "فقدان معلومة مستقلة عند حذف صف لأنها لم تكن مخزنة إلا مكررة داخله",
      "حذف الفهارس مع الجدول"
    ],
    "answer": 2,
    "explanation": "إذا خُزّن اسم القسم فقط داخل صفوف موظفيه، فحذف آخر موظف يمحو وجود القسم نفسه من قاعدة البيانات."
  },
  {
    "id": "sql-16-020",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "hard",
    "question": "علاقة R(student, course, instructor) فيها: كل مقرر يدرّسه مدرّس واحد، وكل مدرّس يدرّس مقرراً واحداً، والمفتاح (student, course). لماذا قد تخالف BCNF؟",
    "options": [
      "لأنها بلا مفتاح أساسي",
      "لأن instructor يحدد course، وinstructor ليس مفتاحاً مرشحاً، فيخالف شرط أن يكون كل محدِّد مفتاحاً مرشحاً",
      "لأن الأعمدة نصية",
      "لأن العلاقة فيها ثلاثة أعمدة"
    ],
    "answer": 1,
    "explanation": "BCNF يشترط أن يكون الطرف المحدِّد في كل اعتماد وظيفي مفتاحاً مرشحاً، واعتماد instructor نحو course يكسر ذلك فيسبب تكراراً."
  },
  {
    "id": "sql-16-021",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "hard",
    "question": "موظف له مهارات متعددة ولغات متعددة مستقلتان عن بعضهما، وخُزّنتا في جدول واحد فتكررت كل مهارة مع كل لغة. أي شكل نظامي يعالج هذا؟",
    "options": [
      "1NF فقط",
      "2NF",
      "3NF",
      "4NF، لأنه يعالج الاعتماديات متعددة القيم المستقلة بفصلها في جدولين"
    ],
    "answer": 3,
    "explanation": "استقلال المهارات عن اللغات يجعل اجتماعهما انفجاراً تركيبياً، وفصلهما في جدولين يزيل التكرار دون فقدان معلومة."
  },
  {
    "id": "sql-16-022",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "hard",
    "question": "علاقة R(A,B,C,D) باعتماديات: AB → C وC → D. ما المفتاح المرشح؟",
    "options": [
      "AB، لأنه يحدد C ثم D عبرها، ولا يكفي أيٌّ من A أو B وحده",
      "C وحده",
      "D وحده",
      "ABCD كاملاً حتماً"
    ],
    "answer": 0,
    "explanation": "إغلاق AB يشمل C بالاعتماد الأول وD بالتعدي عبر C، فيحدد كل الأعمدة وهو أصغري لأن إسقاط أي جزء يكسر التحديد."
  },
  {
    "id": "sql-16-023",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "hard",
    "question": "متى يكون تفكيك علاقة إلى جدولين بلا فقدان lossless عند إعادة ربطهما؟",
    "options": [
      "عندما يتساوى عدد صفوف الجدولين",
      "عندما لا يشتركان في أي عمود",
      "عندما تكون الأعمدة المشتركة مفتاحاً مرشحاً في أحد الجدولين على الأقل",
      "عندما يكون الجدولان بنفس الاسم"
    ],
    "answer": 2,
    "explanation": "إذا حدّدت الأعمدة المشتركة صفوف أحد الطرفين تفرّداً، لم يولّد الربط صفوفاً زائفة ولم تُفقد معلومة أصلية."
  },
  {
    "id": "sql-16-024",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "hard",
    "question": "لماذا قد يختار مصمم البقاء عند 3NF بدل دفع التفكيك إلى BCNF دائماً؟",
    "options": [
      "لأن BCNF أبطأ في كل الحالات",
      "لأن تفكيك BCNF قد يفقد الحفاظ على اعتماد وظيفي فيصعب فرضه دون ربط مكلف، بينما 3NF يضمن الحفاظ على الاعتماديات",
      "لأن 3NF يلغي الحاجة إلى مفاتيح",
      "لأن BCNF لا يعمل مع المفاتيح المركبة"
    ],
    "answer": 1,
    "explanation": "المقايضة بين إزالة التكرار وقابلية فرض القيود محلياً؛ 3NF توازن يبقي كل اعتماد قابلاً للتحقق داخل جدول واحد."
  },
  {
    "id": "sql-16-025",
    "topic": "Normalization, relationships and ERD reasoning",
    "difficulty": "hard",
    "question": "سعر المنتج يتغير مع الزمن، ويجب أن تعكس الفواتير القديمة السعر وقت الشراء. ما التصميم الصحيح؟",
    "options": [
      "قراءة السعر الحالي من products دائماً عند عرض فاتورة قديمة",
      "تحديث الفواتير القديمة عند كل تغيير سعر",
      "حذف عمود السعر من products",
      "تخزين unit_price لقطةً في order_items وقت البيع، مع بقاء السعر الحالي في products"
    ],
    "answer": 3,
    "explanation": "سعر البيع التاريخي حقيقة تخص بند الطلب لا المنتج الحالي، فنسخه لقطةً هنا ليس تكراراً مخلاً بل حفظ لمعلومة زمنية مختلفة."
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "ROW_NUMBER() ترقّم الصفوف 1،2،3... داخل كل partition حسب ORDER BY داخل OVER، دون دمج الصفوف.",
    "id": "sql-17-001",
    "options": [
      "إعطاء رقم تسلسلي فريد لكل صف ضمن النافذة حسب الترتيب المحدد",
      "حذف الصفوف المكررة تلقائياً",
      "حساب مجموع القيم في كل مجموعة",
      "ترتيب الجدول فعلياً على القرص"
    ],
    "question": "ما وظيفة ROW_NUMBER() في SQL؟",
    "topic": "Window functions"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "RANK() تعطي المتساوين الرقم نفسه ثم تتخطى الأرقام التالية، فيكون التسلسل 1،1،3.",
    "id": "sql-17-002",
    "options": [
      "2",
      "3",
      "1",
      "0"
    ],
    "question": "إذا تساوى صفان في المركز الأول عند استخدام RANK()، فما رقم الصف التالي بعدهما؟",
    "topic": "Window functions"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "مع DENSE_RANK يكون التسلسل 1،1،2، بينما RANK تعطي 1،1،3.",
    "id": "sql-17-003",
    "options": [
      "DENSE_RANK تحذف المتعادلين",
      "RANK لا تدعم ORDER BY",
      "DENSE_RANK لا تتخطى أرقاماً بعد التعادل",
      "لا يوجد أي فرق"
    ],
    "question": "ما الفرق الأساسي بين DENSE_RANK() وRANK() عند وجود تعادل؟",
    "topic": "Window functions"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "PARTITION BY يحدد حدود النافذة؛ تُحسب الدالة منفصلة لكل قيمة department دون تقليص عدد الصفوف.",
    "id": "sql-17-004",
    "options": [
      "يرتب النتيجة النهائية فقط",
      "يحذف الأقسام المكررة",
      "ينشئ جدولاً جديداً لكل قسم",
      "يقسم الصفوف إلى نوافذ مستقلة لكل قسم ويعيد الحساب من جديد داخل كل نافذة"
    ],
    "question": "ماذا يفعل PARTITION BY department داخل OVER؟",
    "topic": "Window functions"
  },
  {
    "answer": 0,
    "code": "SELECT name, RANK() OVER (ORDER BY salary DESC) AS r FROM employees;",
    "difficulty": "easy",
    "explanation": "ORDER BY داخل OVER يحدد تسلسل الصفوف داخل النافذة، وهو مستقل عن ORDER BY الخارجي لترتيب العرض.",
    "id": "sql-17-005",
    "options": [
      "يحدد ترتيب الصفوف داخل النافذة الذي تُحسب الرتبة على أساسه",
      "يغيّر ترتيب تخزين الجدول",
      "يصفّي الموظفين ذوي الراتب الأعلى فقط",
      "يحوّل الاستعلام إلى GROUP BY"
    ],
    "question": "ما دور ORDER BY salary DESC داخل OVER في دالة نافذة؟",
    "topic": "Window functions"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "النافذة الفارغة تشمل كل الصفوف، فيظهر المجموع الكلي في كل صف دون دمج الصفوف كما يفعل GROUP BY.",
    "id": "sql-17-006",
    "options": [
      "مجموع رواتب قسم كل موظف فقط",
      "المجموع الكلي لرواتب جميع الصفوف مكرراً في كل صف",
      "راتب الموظف نفسه",
      "عدد الموظفين"
    ],
    "question": "ماذا يعيد SUM(salary) OVER () بجانب كل صف موظف؟",
    "topic": "Window functions"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "LAG تنظر إلى الصف السابق ضمن النافذة المرتبة، وتعيد NULL عند عدم وجود صف سابق ما لم يُحدد بديل.",
    "id": "sql-17-007",
    "options": [
      "قيمة amount في الصف التالي",
      "أكبر amount في المتجر",
      "قيمة amount في الصف السابق داخل المتجر نفسه، وNULL لأول صف",
      "مجموع amount حتى الصف الحالي"
    ],
    "question": "جدول sales فيه صفوف مرتبة بالتاريخ داخل كل متجر. ماذا تعيد LAG(amount) OVER (PARTITION BY store_id ORDER BY sale_date)؟",
    "topic": "Window functions"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "وسائط LEAD هي: العمود، ثم الإزاحة 2، ثم القيمة الافتراضية 0 التي تُعاد عند تجاوز حدود النافذة.",
    "id": "sql-17-008",
    "options": [
      "NULL دائماً",
      "سعر الصف الحالي",
      "خطأ في التنفيذ",
      "القيمة 0 لأنها القيمة الافتراضية المحددة"
    ],
    "question": "ماذا تعيد LEAD(price, 2, 0) OVER (ORDER BY day) عندما لا يوجد صف بعد صفين؟",
    "topic": "Window functions"
  },
  {
    "answer": 0,
    "code": "SELECT * FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) rn FROM employees) t WHERE rn = 1;",
    "difficulty": "medium",
    "explanation": "ترتيب التنفيذ المنطقي: WHERE قبل دوال النوافذ، لذا تُحسب rn أولاً في طبقة داخلية ثم تُصفّى في طبقة خارجية.",
    "id": "sql-17-009",
    "options": [
      "لأن دوال النوافذ تُحسب بعد WHERE، فيلزم استعلام فرعي أو CTE ثم التصفية خارجه",
      "لأن ROW_NUMBER لا تعمل مع PARTITION BY",
      "لأن WHERE لا تقبل المساواة",
      "لأن الاستعلام الفرعي إلزامي في كل SELECT"
    ],
    "question": "لاختيار أعلى موظف راتباً في كل قسم باستخدام ROW_NUMBER، لماذا لا يكفي وضع الشرط rn = 1 في WHERE للاستعلام نفسه؟",
    "topic": "Window functions"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "النافذة مقسمة حسب dept، فيحصل كل موظف على مجموع قسمه مع بقاء صف لكل موظف.",
    "id": "sql-17-010",
    "options": [
      "المجموع الكلي لكل الشركة",
      "مجموع رواتب قسم الموظف مكرراً لكل موظف في القسم",
      "متوسط راتب القسم",
      "راتب أعلى موظف في القسم"
    ],
    "question": "ماذا يعيد SUM(salary) OVER (PARTITION BY dept) بجانب كل موظف؟",
    "topic": "Window functions"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "GROUP BY يدمج الصفوف في صف لكل مجموعة، بينما دالة النافذة تحافظ على كل صف وتضيف قيمة محسوبة.",
    "id": "sql-17-011",
    "options": [
      "كلاهما يعيد صفاً واحداً لكل قسم",
      "الأول يعيد كل الصفوف والثاني صفاً لكل قسم",
      "الأول يعيد صفاً لكل قسم، والثاني يعيد صفاً لكل موظف مع عدد قسمه",
      "لا فرق في عدد الصفوف أبداً"
    ],
    "question": "ما الفرق في عدد الصفوف بين COUNT(*) مع GROUP BY dept وبين COUNT(*) OVER (PARTITION BY dept)؟",
    "topic": "Window functions"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "NTILE(n) تقسم الصفوف المرتبة إلى n حزم (مثل الرباعيات عند n=4) وتعيد رقم الحزمة لكل صف.",
    "id": "sql-17-012",
    "options": [
      "تعيد أعلى 4 درجات فقط",
      "تقسم الدرجة على 4",
      "ترتب الصفوف في 4 جداول",
      "توزع الصفوف المرتبة على 4 مجموعات مرقمة من 1 إلى 4 بأحجام متقاربة قدر الإمكان"
    ],
    "question": "ماذا تفعل NTILE(4) OVER (ORDER BY score DESC)؟",
    "topic": "Window functions"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "FIRST_VALUE تعيد قيمة أول صف في إطار النافذة، وهنا أول طلب زمنياً لكل عميل بسبب ORDER BY.",
    "id": "sql-17-013",
    "options": [
      "قيمة amount لأول طلب لكل عميل مكررة في كل صفوفه",
      "قيمة amount لآخر طلب",
      "أصغر amount دائماً مهما كان الترتيب",
      "قيمة الصف السابق"
    ],
    "question": "جدول orders مرتب تصاعدياً بالتاريخ داخل كل عميل. ماذا تعيد FIRST_VALUE(amount) OVER (PARTITION BY customer_id ORDER BY order_date)؟",
    "topic": "Window functions"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "الراتبان المتساويان يأخذان الرتبة 2، ثم تتخطى RANK الرتبة 3 فيأخذ التالي 4.",
    "id": "sql-17-014",
    "options": [
      "1،2،2،3",
      "1،2،2،4",
      "1،2،3،4",
      "1،1،1،2"
    ],
    "question": "رواتب مرتبة تنازلياً: 9000، 8000، 8000، 7000. ما قيم RANK() على الترتيب؟",
    "topic": "Window functions"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "دوال النوافذ مسموحة أساساً في SELECT وORDER BY؛ للتصفية على نتيجتها نستخدم استعلاماً فرعياً أو CTE.",
    "id": "sql-17-015",
    "options": [
      "صحيحة وتعمل في كل المحركات",
      "تعمل فقط مع RANK دون غيرها",
      "غير مسموحة لأن WHERE تُقيَّم قبل دوال النوافذ",
      "تعمل إذا أضفنا GROUP BY"
    ],
    "question": "أي عبارة صحيحة عن استخدام دالة نافذة في شرط WHERE مباشرة مثل WHERE RANK() OVER (...) = 1؟",
    "topic": "Window functions"
  },
  {
    "answer": 3,
    "difficulty": "hard",
    "explanation": "إطار ROWS يبدأ من أول صف وينتهي عند الصف الحالي فعلياً، فينتج مجموع تراكمي (running total) يتغير مع كل صف.",
    "id": "sql-17-016",
    "options": [
      "مجموع كل الصفوف في كل صف",
      "مجموع الصف الحالي والتالي",
      "متوسطاً متحركاً لثلاثة صفوف",
      "مجموعاً تراكمياً من أول صف حتى الصف الحالي صفاً بصف"
    ],
    "question": "ماذا يحسب SUM(amount) OVER (ORDER BY day ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)؟",
    "topic": "Window functions"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "مع RANGE تدخل كل الصفوف ذات قيمة الترتيب نفسها في الإطار دفعة واحدة، أما ROWS فيتعامل مع مواقع الصفوف الفعلية.",
    "id": "sql-17-017",
    "options": [
      "ROWS يعدّ الصفوف فعلياً، بينما RANGE يشمل كل الصفوف المتساوية في قيمة ORDER BY (الأقران peers) معاً",
      "ROWS أسرع دائماً ولا فرق في النتيجة",
      "RANGE يعمل فقط مع النصوص",
      "ROWS يشمل الأقران وRANGE يعدّ الصفوف"
    ],
    "question": "ما الفرق الجوهري بين إطار ROWS وإطار RANGE في دوال النوافذ؟",
    "topic": "Window functions"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "الإطار يمتد صفين قبل الحالي حتى الحالي، أي نافذة منزلقة بحد أقصى 3 صفوف، وهو متوسط متحرك.",
    "id": "sql-17-018",
    "options": [
      "متوسط كل الصفوف السابقة منذ البداية",
      "متوسطاً متحركاً يشمل الصف الحالي والصفين السابقين له كحد أقصى",
      "متوسط الصفوف الثلاثة التالية",
      "مجموع آخر ثلاثة صفوف"
    ],
    "question": "ماذا يحسب AVG(amount) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)؟",
    "topic": "Window functions"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "أول صف لا سابق له فيكون LAG بقيمة NULL والطرح NULL، ثم 14-10=4، ثم 9-14=-5.",
    "id": "sql-17-019",
    "options": [
      "10،4،-5",
      "0،4،-5",
      "NULL،4،-5",
      "NULL،-4،5"
    ],
    "question": "جدول readings فيه (sensor_id, ts, value) مرتب بـ ts داخل كل حساس، وقيم حساس واحد: 10، 14، 9. ما قيم value - LAG(value) OVER (PARTITION BY sensor_id ORDER BY ts)؟",
    "topic": "Window functions"
  },
  {
    "answer": 3,
    "difficulty": "hard",
    "explanation": "DENSE_RANK ترقّم القيم المميزة دون تخطٍّ، فالشرط <=3 يشمل أعلى 3 قيم راتب وكل من يشاركها.",
    "id": "sql-17-020",
    "options": [
      "ROW_NUMBER() <= 3 لأنها تضمن 3 صفوف فقط",
      "LIMIT 3 دون ترتيب",
      "RANK() <= 3 دائماً تعطي 3 قيم مميزة",
      "DENSE_RANK() OVER (ORDER BY salary DESC) <= 3 في طبقة خارجية، وقد تعيد أكثر من 3 صفوف عند التعادل"
    ],
    "question": "للحصول على الموظفين أصحاب أعلى 3 رواتب مميزة في الشركة مع إبقاء كل المتعادلين، أي اختيار أنسب؟",
    "topic": "Window functions"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "عند التعادل لا يضمن SQL أي ترتيب بين الأقران؛ إضافة tie-breaker فريد مثل ORDER BY salary DESC, id تجعل النتيجة حتمية.",
    "id": "sql-17-021",
    "options": [
      "لأن ترتيب المتعادلين غير محدد دون مفتاح ترتيب ثانٍ فريد مثل id",
      "لأن ROW_NUMBER عشوائية بطبيعتها",
      "لأن salary عمود رقمي",
      "لأن قاعدة البيانات تعيد ترتيب الجدول كل مرة"
    ],
    "question": "لماذا قد تتغير نتيجة ROW_NUMBER() OVER (ORDER BY salary DESC) بين تشغيلين عند تساوي رواتب؟",
    "topic": "Window functions"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "عند وجود ORDER BY دون إطار، الافتراضي RANGE حتى الصف الحالي شاملاً أقرانه، فيتساوى المجموع التراكمي للصفوف المتساوية في day.",
    "id": "sql-17-022",
    "options": [
      "ROWS حتى الصف الحالي، فيختلف المجموع بين المتساويين",
      "RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW، فيأخذ المتساويان في day المجموع التراكمي نفسه شاملاً كليهما",
      "لا يوجد إطار افتراضي ويحدث خطأ",
      "الإطار يشمل كل الصفوف دائماً"
    ],
    "question": "في SUM(amount) OVER (ORDER BY day) دون تحديد إطار، ما الإطار الافتراضي وأثره عند تساوي day لصفين؟",
    "topic": "Window functions"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "SUM(amount) الداخلية تجمع كل قسم، ثم دالة النافذة الخارجية تجمع مجاميع الأقسام كلها في كل صف ناتج.",
    "id": "sql-17-023",
    "options": [
      "مجموع كل قسم فقط",
      "خطأ لأن لا يمكن الجمع بين GROUP BY ودالة نافذة",
      "المجموع الكلي عبر كل الأقسام مكرراً بجانب مجموع كل قسم",
      "عدد الأقسام"
    ],
    "question": "ماذا يحسب SUM(SUM(amount)) OVER () مع GROUP BY dept؟",
    "topic": "Window functions"
  },
  {
    "answer": 3,
    "difficulty": "hard",
    "explanation": "LAG مع التقسيم حسب العميل والترتيب بالتاريخ يجلب تاريخ الطلب السابق، وطرحه من الحالي يعطي الفجوة، وتكون NULL لأول طلب.",
    "id": "sql-17-024",
    "options": [
      "MAX(order_date) OVER () - order_date",
      "LEAD(order_date) OVER (PARTITION BY customer_id) دون ORDER BY",
      "COUNT(*) OVER (PARTITION BY customer_id)",
      "order_date - LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date)"
    ],
    "question": "لإيجاد الفجوة الزمنية بين كل طلب والطلب السابق للعميل نفسه، أي تعبير أنسب؟",
    "topic": "Window functions"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "PERCENT_RANK موضع نسبي يبدأ من 0 لأول صف، أما CUME_DIST فهي التوزيع التراكمي: نسبة الصفوف الأصغر من الحالي أو المساوية له.",
    "id": "sql-17-025",
    "options": [
      "PERCENT_RANK تعطي (rank-1)/(عدد الصفوف-1) وتبدأ من 0، بينما CUME_DIST تعطي نسبة الصفوف التي تسبق الحالي أو تساويه وتنتهي عند 1",
      "كلتاهما متطابقتان تماماً",
      "PERCENT_RANK تعيد عدد الصفوف وCUME_DIST تعيد المجموع",
      "CUME_DIST تبدأ من 0 وPERCENT_RANK تنتهي دائماً عند 0"
    ],
    "question": "ما الفرق بين PERCENT_RANK() وCUME_DIST()؟",
    "topic": "Window functions"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "UPPER تحوّل كل حروف النص إلى حروف كبيرة، فتعيد SARA.",
    "id": "sql-18-001",
    "options": [
      "sara",
      "SARA",
      "Sara",
      "خطأ"
    ],
    "question": "في MySQL، ماذا تعيد UPPER('Sara')؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "CONCAT تدمج وسائطها النصية بالترتيب في سلسلة واحدة.",
    "id": "sql-18-002",
    "options": [
      "مقارنة الاسمين",
      "حذف المسافات من الاسمين",
      "دمج الاسم الأول ومسافة والاسم الأخير في نص واحد",
      "تحويل الاسمين إلى أرقام"
    ],
    "question": "في MySQL، ما وظيفة CONCAT(first_name, ' ', last_name)؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "في ترميز مثل utf8mb4 الحرف العربي يشغل أكثر من بايت، فتكون LENGTH أكبر من CHAR_LENGTH.",
    "id": "sql-18-003",
    "options": [
      "لا فرق أبداً",
      "LENGTH تعدّ الحروف وCHAR_LENGTH تعدّ البايتات",
      "كلتاهما تعدّ الكلمات",
      "LENGTH تعدّ البايتات وCHAR_LENGTH تعدّ الحروف، وقد تختلفان مع الحروف متعددة البايتات"
    ],
    "question": "في MySQL، ما الفرق بين LENGTH() وCHAR_LENGTH() مع نص عربي؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "الترقيم في MySQL يبدأ من 1، فأخذ 4 حروف من الموضع الأول يعطي data.",
    "id": "sql-18-004",
    "options": [
      "data",
      "atab",
      "base",
      "datab"
    ],
    "question": "في MySQL، ماذا تعيد SUBSTRING('database', 1, 4)؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "TRIM تزيل المسافات الطرفية فقط افتراضياً ولا تمس المسافات داخل النص.",
    "id": "sql-18-005",
    "options": [
      "حذف كل المسافات الداخلية أيضاً",
      "إزالة المسافات من بداية النص ونهايته فتعيد hello",
      "تحويل النص إلى حروف كبيرة",
      "عكس النص"
    ],
    "question": "ما وظيفة TRIM('  hello  ')؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "ROUND تقرّب إلى منزلتين عشريتين، والرقم الثالث 7 يرفع المنزلة الثانية من 6 إلى 7.",
    "id": "sql-18-006",
    "options": [
      "3.56",
      "3.6",
      "3.57",
      "4"
    ],
    "question": "ماذا تعيد ROUND(3.567, 2)؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "ABS تعيد القيمة المطلقة، أي المسافة عن الصفر دون إشارة.",
    "id": "sql-18-007",
    "options": [
      "-15",
      "0",
      "خطأ لأن الوسيط سالب",
      "15"
    ],
    "question": "ماذا تعيد ABS(-15)؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "COALESCE تعيد أول وسيط غير NULL بالترتيب، وهو هنا name.",
    "id": "sql-18-008",
    "options": [
      "Sara",
      "NULL",
      "unknown",
      "nickname"
    ],
    "question": "ماذا تعيد COALESCE(nickname, name, 'unknown') إذا كان nickname بقيمة NULL وname بقيمة 'Sara'؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 1,
    "code": "CASE WHEN score >= 90 THEN 'A' WHEN score >= 80 THEN 'B' ELSE 'C' END",
    "difficulty": "easy",
    "explanation": "الشرط الأول غير متحقق (85 < 90) والثاني متحقق (85 >= 80) فيُعاد B.",
    "id": "sql-18-009",
    "options": [
      "A",
      "B",
      "C",
      "NULL"
    ],
    "question": "ماذا يعيد تعبير CASE التالي عندما تكون score = 85؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "CURDATE() من نوع DATE، بينما NOW() من نوع DATETIME تشمل الوقت.",
    "id": "sql-18-010",
    "options": [
      "كلتاهما تعيدان التاريخ فقط",
      "CURDATE تعيد الوقت وNOW تعيد التاريخ",
      "CURDATE تعيد التاريخ الحالي فقط، وNOW تعيد التاريخ والوقت الحاليين",
      "لا فرق بينهما"
    ],
    "question": "في MySQL، ما الفرق بين CURDATE() وNOW()؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "YEAR تستخرج مكوّن السنة من التاريخ كعدد صحيح.",
    "id": "sql-18-011",
    "options": [
      "12",
      "18",
      "20261218",
      "2026"
    ],
    "question": "في MySQL، ماذا تعيد YEAR('2026-12-18')؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "MOD تعيد باقي قسمة 17 على 5، وهو 2 لأن 5×3=15 والباقي 2.",
    "id": "sql-18-012",
    "options": [
      "2",
      "3",
      "12",
      "85"
    ],
    "question": "ماذا تعيد MOD(17, 5)؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "LEFT تأخذ أول 4 حروف prog، وRIGHT تأخذ آخر 3 حروف ing.",
    "id": "sql-18-013",
    "options": [
      "prog وing",
      "gram وmin",
      "prog وmin",
      "ming وpro"
    ],
    "question": "في MySQL، ماذا تعيد LEFT('programming', 4) وRIGHT('programming', 3) على الترتيب؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "REPLACE تستبدل كل ظهور للسلسلة الثانية بالثالثة، فتتحول كل شرطة إلى /.",
    "id": "sql-18-014",
    "options": [
      "a-b-c",
      "abc",
      "a/b/c",
      "/a/b/c"
    ],
    "question": "في MySQL، ماذا تعيد REPLACE('a-b-c', '-', '/')؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "عند إضافة شهر إلى 31 يناير لا يوجد 31 فبراير، فيضبط MySQL النتيجة إلى آخر يوم في فبراير 2026 وهو 28.",
    "id": "sql-18-015",
    "options": [
      "2026-03-03",
      "2026-02-31",
      "خطأ لأن فبراير لا يملك 31 يوماً",
      "2026-02-28 لأن MySQL يضبط اليوم لآخر يوم صالح في الشهر"
    ],
    "question": "في MySQL، ماذا يعيد DATE_ADD('2026-01-31', INTERVAL 1 MONTH)؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "DATEDIFF تعيد الفرق بالأيام بين التاريخ الأول والثاني (الأول ناقص الثاني)، أي 2.",
    "id": "sql-18-016",
    "options": [
      "2",
      "-2",
      "38",
      "يومان كنص"
    ],
    "question": "في MySQL، ماذا تعيد DATEDIFF('2026-12-20', '2026-12-18')؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "EXTRACT تستخرج مكوّن الشهر من التاريخ، وهو 12.",
    "id": "sql-18-017",
    "options": [
      "2026",
      "12",
      "18",
      "December"
    ],
    "question": "في PostgreSQL، ماذا يعيد EXTRACT(MONTH FROM DATE '2026-12-18')؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "CASE تقيّم الشروط بالترتيب وتتوقف عند أول شرط صحيح، لذا ترتيب الشروط مهم.",
    "id": "sql-18-018",
    "options": [
      "نتيجة آخر شرط متحقق",
      "تُدمج النتيجتان",
      "نتيجة أول شرط متحقق بالترتيب المكتوب",
      "NULL"
    ],
    "question": "في تعبير CASE متعدد الشروط، إذا تحقق شرطان معاً، أي نتيجة تُعاد؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "NULLIF تعيد NULL إذا تساوى الوسيطان، وإلا تعيد الوسيط الأول.",
    "id": "sql-18-019",
    "options": [
      "5 وNULL",
      "NULL وNULL",
      "5 و5",
      "NULL و5"
    ],
    "question": "ماذا تعيد NULLIF(5, 5) وNULLIF(5, 3) على الترتيب؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "FLOOR تقرّب نحو الأسفل (الأصغر) فتعطي -2، وCEIL نحو الأعلى فتعطي -1.",
    "id": "sql-18-020",
    "options": [
      "-2 و-1",
      "-1 و-2",
      "-1 و-1",
      "-2 و-2"
    ],
    "question": "ماذا تعيد FLOOR(-1.2) وCEIL(-1.2) على الترتيب؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "CONCAT_WS تستخدم الوسيط الأول فاصلاً وتتخطى القيم NULL، على عكس CONCAT التي تعيد NULL إذا كان أي وسيط NULL.",
    "id": "sql-18-021",
    "options": [
      "NULL",
      "a-c",
      "a--c",
      "a-NULL-c"
    ],
    "question": "في MySQL، ماذا تعيد CONCAT_WS('-', 'a', NULL, 'c')؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "POSITION تعيد موضع أول ظهور للسلسلة الفرعية بدءاً من 1، و@ هي الحرف الخامس.",
    "id": "sql-18-022",
    "options": [
      "4",
      "0",
      "5",
      "موضع النقطة"
    ],
    "question": "في PostgreSQL، ماذا يعيد POSITION('@' IN 'sara@example.com')؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 3,
    "difficulty": "hard",
    "explanation": "DATE_TRUNC تصفّر المكونات الأصغر من الشهر، فتتشارك كل صفوف الشهر نفسه قيمة واحدة تصلح مفتاح تجميع.",
    "id": "sql-18-023",
    "options": [
      "تحذف الصفوف القديمة",
      "تحوّل التاريخ إلى نص",
      "تضيف شهراً إلى التاريخ",
      "تقتطع التاريخ إلى بداية شهره فيمكن التجميع بـ GROUP BY على الشهر"
    ],
    "question": "في PostgreSQL، ما فائدة DATE_TRUNC('month', created_at) في تقارير التجميع الشهري؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "CASE داخل SUM يحوّل مبالغ غير المدفوعة إلى 0، فيبقى مجموع المدفوعة فقط، وهي تقنية التجميع الشرطي.",
    "id": "sql-18-024",
    "options": [
      "مجموع مبالغ الصفوف المدفوعة فقط ضمن التجميع",
      "عدد الصفوف المدفوعة",
      "مجموع كل المبالغ",
      "متوسط المبالغ المدفوعة"
    ],
    "question": "ماذا يحسب SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END)؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "في منطق SQL ثلاثي القيم، x = NULL نتيجته UNKNOWN دائماً، والفحص الصحيح هو x IS NULL.",
    "id": "sql-18-025",
    "options": [
      "لأن CASE لا تقبل NULL",
      "لأن مقارنة أي قيمة بـ NULL باستخدام = تعطي UNKNOWN لا TRUE، ويلزم IS NULL",
      "لأن x يجب أن يكون نصاً",
      "لأنه يسبب خطأ صياغة"
    ],
    "question": "لماذا لا يعمل الشرط CASE WHEN x = NULL THEN 'empty' أبداً كما هو متوقع؟",
    "topic": "String, date and numeric functions and CASE"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "الإجراء المخزن كود SQL محفوظ داخل قاعدة البيانات ويُستدعى بالاسم مع وسائط عند الحاجة.",
    "id": "sql-19-001",
    "options": [
      "جدول مؤقت في الذاكرة",
      "استعلام يُكتب في التطبيق فقط",
      "مجموعة تعليمات SQL محفوظة في قاعدة البيانات باسم معين وتُنفذ عند استدعائها",
      "نوع من الفهارس"
    ],
    "question": "ما هو Stored Procedure؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "الدالة المخزنة تعيد قيمة (scalar غالباً) وتُستدعى داخل الاستعلامات مثل الدوال المدمجة.",
    "id": "sql-19-002",
    "options": [
      "تُنفذ تلقائياً عند كل INSERT",
      "لا تقبل وسائط أبداً",
      "تحذف الجداول تلقائياً",
      "تعيد قيمة واحدة ويمكن استخدامها داخل تعبيرات SELECT"
    ],
    "question": "ما السمة الأساسية لـ Stored Function؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "المشغّل يرتبط بحدث على جدول ويعمل تلقائياً دون استدعاء صريح من التطبيق.",
    "id": "sql-19-003",
    "options": [
      "كود يُنفذ تلقائياً استجابة لحدث مثل INSERT أو UPDATE أو DELETE على جدول",
      "استعلام يجدوله المستخدم يدوياً كل مرة",
      "اسم آخر للمفتاح الأساسي",
      "أداة لنسخ قاعدة البيانات"
    ],
    "question": "ما هو Trigger؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "IN هو اتجاه الإدخال الافتراضي: قيمة تدخل الإجراء ولا تُكتب عودة إلى متغير المستدعي.",
    "id": "sql-19-004",
    "options": [
      "قيمة يعيدها الإجراء إلى المستدعي",
      "قيمة يمررها المستدعي إلى الإجراء للقراءة داخل الإجراء",
      "متغير عام لكل الجلسات",
      "اسم جدول الإدخال"
    ],
    "question": "في MySQL، ماذا يعني معامل IN في Stored Procedure؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "مع OUT يمرر المستدعي متغيراً مثل @total، وبعد CALL يقرأ قيمته بـ SELECT @total.",
    "id": "sql-19-005",
    "options": [
      "تظهر كعمود في جدول النظام",
      "لا يمكن استلامها",
      "يمرر المستدعي متغير جلسة مثل @total فيكتب الإجراء القيمة فيه",
      "تُطبع على الشاشة تلقائياً"
    ],
    "question": "في MySQL، كيف تُستلم قيمة معامل OUT من إجراء مخزن؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "التوقيت يحدد إن كان الكود يعمل قبل كتابة الصف (للتحقق أو التعديل) أو بعدها (للتسجيل مثلاً).",
    "id": "sql-19-006",
    "options": [
      "BEFORE يعمل مرة واحدة وAFTER يعمل دائماً",
      "لا فرق في التوقيت",
      "BEFORE للـ INSERT فقط وAFTER للـ DELETE فقط",
      "BEFORE يُنفذ قبل تنفيذ العملية على الصف، وAFTER بعد تنفيذها"
    ],
    "question": "ما الفرق بين BEFORE trigger وAFTER trigger؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "في MySQL تُستدعى الإجراءات المخزنة بتعليمة CALL مع الوسائط بين قوسين.",
    "id": "sql-19-007",
    "options": [
      "CALL get_users();",
      "RUN get_users;",
      "EXECUTE TABLE get_users;",
      "SELECT get_users FROM dual;"
    ],
    "question": "في MySQL، بأي تعليمة يُستدعى Stored Procedure اسمه get_users؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "المشغلات القياسية ترتبط بأحداث تعديل البيانات الثلاثة: الإدخال والتحديث والحذف.",
    "id": "sql-19-008",
    "options": [
      "SELECT فقط",
      "INSERT وUPDATE وDELETE",
      "CREATE TABLE فقط",
      "تسجيل دخول المستخدم فقط"
    ],
    "question": "على أي أحداث يمكن تعريف Trigger على جدول؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "الإجراء وحدة تنفيذ مستقلة، أما الدالة فمصممة لإعادة قيمة داخل استعلام.",
    "id": "sql-19-009",
    "options": [
      "لا فرق إطلاقاً",
      "Function أسرع دائماً",
      "Procedure تُستدعى بـ CALL وقد تعيد مجموعات نتائج أو تنفذ عمليات، بينما Function تعيد قيمة وتُستخدم داخل التعبيرات",
      "Procedure لا تقبل وسائط"
    ],
    "question": "ما الفرق العملي الأهم بين Procedure وFunction؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "INOUT يجمع الاتجاهين: قيمة داخلة قد تُعدَّل وتخرج إلى المتغير نفسه.",
    "id": "sql-19-010",
    "options": [
      "يمنع تمرير أي قيمة",
      "يحوّل القيمة إلى نص دائماً",
      "يقرأ القيمة فقط دون تغييرها",
      "يستقبل قيمة من المستدعي ويستطيع الإجراء تعديلها فتعود القيمة الجديدة إلى متغير المستدعي"
    ],
    "question": "في MySQL، ماذا يفعل معامل INOUT؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "في UPDATE تتوفر الصورتان: OLD قبل التغيير وNEW بعده، أما INSERT ففيه NEW فقط وDELETE فيه OLD فقط.",
    "id": "sql-19-011",
    "options": [
      "NEW قيم الصف بعد التحديث وOLD قيمه قبل التحديث",
      "NEW اسم الجدول الجديد وOLD اسم القديم",
      "كلتاهما تمثلان الصف قبل التحديث",
      "NEW للقراءة فقط في DELETE وOLD في INSERT"
    ],
    "question": "في MySQL، داخل UPDATE trigger، ماذا تمثل NEW وOLD؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "SIGNAL ترفع خطأً يوقف العملية، وهي الطريقة القياسية في MySQL لرفض صف من داخل المشغّل.",
    "id": "sql-19-012",
    "options": [
      "باستخدام SELECT فقط",
      "بتنفيذ SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = '...' فيتوقف الإدخال بخطأ",
      "بحذف الجدول",
      "بإعادة قيمة NULL"
    ],
    "question": "في MySQL، كيف يمنع BEFORE INSERT trigger إدخال قيمة غير صالحة مع رسالة خطأ مخصصة؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "المعالج (handler) يحدد ما يحدث عند وقوع خطأ، فيتيح معالجة منظمة كالـ ROLLBACK.",
    "id": "sql-19-013",
    "options": [
      "تسريع الاستعلامات",
      "إنشاء فهرس تلقائياً",
      "التقاط الأخطاء أثناء التنفيذ لتنفيذ معالجة مثل التراجع أو تسجيل الخطأ بدل توقف مفاجئ غير معالج",
      "حذف المعاملات"
    ],
    "question": "في MySQL، ما فائدة DECLARE CONTINUE HANDLER FOR SQLEXCEPTION داخل Procedure؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "IMMUTABLE وعد بأن الدالة حتمية وبلا آثار جانبية، فيستطيع المخطط تقييمها مسبقاً واستخدامها في فهارس.",
    "id": "sql-19-014",
    "options": [
      "لا يمكن حذفها أبداً",
      "تعمل فقط على جداول ثابتة",
      "تُخزن نتيجتها في جدول",
      "تعيد النتيجة نفسها دائماً لنفس الوسائط ولا تعدّل قاعدة البيانات، ما يتيح تحسينات مثل استخدامها في فهارس تعبيرية"
    ],
    "question": "في PostgreSQL، ماذا تعني دالة معلنة IMMUTABLE؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "MySQL يمنع تعديل الجدول الذي فعّل المشغّل لتفادي التكرار الذاتي وحالات غير متسقة أثناء التنفيذ.",
    "id": "sql-19-015",
    "options": [
      "لتجنب الحلقات اللانهائية وتعارض التعديل مع العملية الجارية على الجدول نفسه",
      "لأن UPDATE ممنوعة في كل المشغلات",
      "لأن orders اسم محجوز",
      "لأن المشغلات للقراءة فقط"
    ],
    "question": "في MySQL، لماذا يُمنع Trigger على جدول orders من تعديل جدول orders نفسه مباشرة؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "المعاملات واجهة الإجراء مع المستدعي، أما متغيرات DECLARE فهي مساحة عمل داخلية مؤقتة.",
    "id": "sql-19-016",
    "options": [
      "لا فرق بينهما",
      "المعامل يأتي من المستدعي، والمتغير المحلي يُنشأ داخل الإجراء لاستخدام مؤقت وينتهي بانتهائه",
      "المتغير المحلي يُحفظ في جدول النظام",
      "المعامل لا يمكن قراءته داخل الإجراء"
    ],
    "question": "في MySQL، ما الفرق بين معامل Procedure ومتغير محلي معلن بـ DECLARE داخلها؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "المشغّل بعد التحديث يضمن التسجيل مهما كان مصدر التعديل، ويملك OLD وNEW لتوثيق القيمتين في جدول منفصل.",
    "id": "sql-19-017",
    "options": [
      "BEFORE SELECT trigger يكتب في جدول الرواتب نفسه",
      "Procedure يستدعيها التطبيق اختيارياً قبل كل تحديث",
      "AFTER UPDATE trigger على employees يكتب في جدول audit_log قيم OLD.salary وNEW.salary ووقت التغيير",
      "Function تُستدعى داخل SELECT"
    ],
    "question": "لتصميم Audit log يسجل كل تغيير في راتب موظف مع القيمة القديمة والجديدة، أي تصميم أنسب؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 3,
    "difficulty": "hard",
    "explanation": "الدوال مقيدة عادة بلا آثار جانبية واسعة، بينما الإجراء مصمم لتنفيذ خطوات متعددة مع تحكم بالمعاملة.",
    "id": "sql-19-018",
    "options": [
      "عندما نريد استخدامها داخل WHERE",
      "عندما تعيد قيمة رقمية واحدة فقط",
      "عندما لا توجد وسائط",
      "لأن العملية تنفذ عدة تعليمات تعديل وفحوصاً ومعاملة (transaction) ولا تُستخدم داخل تعبير، وهذا مجال الإجراءات"
    ],
    "question": "متى يكون Stored Procedure أنسب من Function لعملية تحويل مبلغ بين حسابين مع فحص الرصيد وتحديث جدولين؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "MySQL يدعم عدة مشغلات للحدث نفسه، وتحدد FOLLOWS/PRECEDES ترتيب التنفيذ صراحة.",
    "id": "sql-19-019",
    "options": [
      "باستخدام FOLLOWS أو PRECEDES عند إنشاء المشغّل الثاني لتحديد موقعه بالنسبة للأول",
      "بالترتيب الأبجدي لأسمائهما حتماً",
      "لا يمكن وجود مشغّلين للحدث نفسه",
      "بترتيب عشوائي لا يمكن التحكم به"
    ],
    "question": "في MySQL، إذا وُجد مشغّلان AFTER UPDATE على الجدول نفسه، كيف يُتحكم بترتيب تنفيذهما؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "الذرّية (atomicity) تتطلب معاملة واحدة: COMMIT عند نجاح الكل وROLLBACK عند أي فشل.",
    "id": "sql-19-020",
    "options": [
      "تنفيذ الخطوتين دون أي معاملة والاعتماد على التطبيق",
      "لفّ الخطوتين في Transaction واحدة مع Handler ينفذ ROLLBACK عند الخطأ، فإما تنجحا معاً أو تُلغيا معاً",
      "استخدام Trigger على جدول الطلبات لحذف المخزون",
      "تكرار الخصم مرتين للاحتياط"
    ],
    "question": "إجراء يخصم من المخزون ثم يسجل الطلب؛ إذا فشلت الخطوة الثانية يجب ألا يبقى الخصم. أي تصميم صحيح؟",
    "topic": "Stored procedures, functions and triggers concepts"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "عند دمج مدخلات المستخدم في نص الاستعلام دون حماية، يستطيع المهاجم تعديل الاستعلام نفسه.",
    "id": "sql-20-001",
    "options": [
      "إدخال بيانات كثيرة بسرعة",
      "نوع من الفهارس",
      "حقن مدخلات خبيثة تُفسَّر كجزء من تعليمة SQL فتغيّر منطق الاستعلام",
      "ضغط قاعدة البيانات"
    ],
    "question": "ما هو SQL Injection؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "الاستعلام يُترجم أولاً ببنيته الثابتة، ثم تُربط القيم كبيانات فقط فلا تستطيع تغيير المنطق.",
    "id": "sql-20-002",
    "options": [
      "بتشفير قاعدة البيانات كلها",
      "بحذف المدخلات الطويلة",
      "بإخفاء اسم الجدول",
      "بفصل بنية الاستعلام عن البيانات، إذ تُرسل القيم كوسائط عبر placeholders ولا تُفسَّر ككود SQL"
    ],
    "question": "كيف تحمي Prepared Statements من SQL Injection؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "تقليل الصلاحيات يحدّ من الضرر عند اختراق حساب، فلا يملك إلا ما يحتاجه.",
    "id": "sql-20-003",
    "options": [
      "منح كل حساب أقل صلاحيات يحتاجها فعلياً لأداء مهمته فقط",
      "منح الجميع صلاحيات المدير لتسهيل العمل",
      "منع كل المستخدمين من القراءة",
      "استخدام حساب واحد مشترك لكل التطبيقات"
    ],
    "question": "ماذا يعني مبدأ Least Privilege في صلاحيات قاعدة البيانات؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "التقارير تحتاج القراءة فقط، فيُمنح SELECT على الجدول المطلوب وحده تطبيقاً لأقل صلاحية.",
    "id": "sql-20-004",
    "options": [
      "GRANT ALL PRIVILEGES ON *.*",
      "GRANT SELECT ON sales TO report_user",
      "GRANT DROP ON sales",
      "GRANT SELECT, UPDATE, DELETE ON sales"
    ],
    "question": "تطبيق تقارير يحتاج قراءة جدول sales فقط. أي منح صلاحية هو الأنسب؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "الفهرس بنية إضافية تُصان مع كل كتابة، لذا يُضاف حيث يفيد الاستعلامات فعلاً.",
    "id": "sql-20-005",
    "options": [
      "يبطئ القراءة ويسرّع الكتابة دائماً",
      "لا يؤثر في الأداء إطلاقاً",
      "يسرّع البحث والتصفية غالباً لكنه يستهلك مساحة ويبطئ INSERT وUPDATE لأنه يحتاج تحديثاً",
      "يلغي الحاجة إلى المفتاح الأساسي"
    ],
    "question": "ما المقايضة الأساسية عند إضافة Index إلى جدول؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "تحديد الأعمدة المطلوبة يقلل البيانات المنقولة ويجعل الكود أوضح وأكثر ثباتاً أمام تغييرات المخطط.",
    "id": "sql-20-006",
    "options": [
      "لأنه خطأ صياغة",
      "لأنه يمنع استخدام الفهارس دائماً",
      "لأنه يحذف الأعمدة الزائدة",
      "لأنه يجلب أعمدة غير مطلوبة ويهدر نقل البيانات ويتكسر عند تغيّر بنية الجدول"
    ],
    "question": "لماذا يُفضَّل تجنب SELECT * في كود التطبيق؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "الدمج النصي يجعل مدخلاً مثل ' OR '1'='1 جزءاً من منطق الاستعلام، بينما الربط بالوسائط آمن.",
    "id": "sql-20-007",
    "options": [
      "بناء الاستعلام بدمج مدخل المستخدم نصياً: \"SELECT * FROM users WHERE name = '\" + input + \"'\"",
      "استخدام placeholder مثل WHERE name = ? مع ربط القيمة",
      "استخدام LIMIT 10",
      "استخدام ORDER BY id"
    ],
    "question": "أي كود معرّض لـ SQL Injection؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "REVOKE هي عكس GRANT: إزالة صلاحية ممنوحة سابقاً.",
    "id": "sql-20-008",
    "options": [
      "تمنح صلاحيات جديدة",
      "تسحب صلاحية سبق منحها من مستخدم أو دور",
      "تحذف الجدول",
      "تلغي آخر معاملة"
    ],
    "question": "ماذا تفعل تعليمة REVOKE؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "خطة التنفيذ تكشف طريقة الوصول والتكلفة التقديرية، فتوجّه قرار إضافة فهرس أو إعادة كتابة الاستعلام.",
    "id": "sql-20-009",
    "options": [
      "تنفيذ الاستعلام مرتين",
      "حذف الصفوف البطيئة",
      "عرض خطة التنفيذ لمعرفة إن كان يستخدم فهرساً أم مسحاً كاملاً وكم صفاً يفحص تقريباً",
      "تشفير الاستعلام"
    ],
    "question": "ما فائدة EXPLAIN قبل استعلام بطيء؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "الفهرس يفيد عندما يضيّق البحث إلى صفوف قليلة، أي انتقائية عالية واستخدام متكرر في الشروط والربط.",
    "id": "sql-20-010",
    "options": [
      "عمود بقيمتين فقط مثل boolean في جدول صغير",
      "عمود لا يُستخدم في أي شرط",
      "عمود نصي طويل لا يُبحث به",
      "عمود يُستخدم كثيراً في WHERE أو JOIN وله قيم مميزة كثيرة (selectivity عالية)"
    ],
    "question": "أي عمود يستفيد عادة أكثر من Index؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "بدل جلب البيانات المرتبطة بـ JOIN أو استعلام مجمّع واحد، تتكرر استعلامات صغيرة بعدد العناصر فتتدهور السرعة.",
    "id": "sql-20-011",
    "options": [
      "تنفيذ استعلام لجلب قائمة ثم استعلام إضافي لكل عنصر فيها، فيتضخم عدد الاستعلامات مع حجم القائمة",
      "تنفيذ استعلام واحد كبير جداً",
      "وجود N جدولاً في قاعدة البيانات",
      "استخدام LIMIT أكبر من اللازم"
    ],
    "question": "ما مشكلة N+1 Queries؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "الفهرس مرتب من بداية القيمة؛ البادئة المجهولة تمنع القفز إلى موضع محدد، بخلاف LIKE 'sara%'.",
    "id": "sql-20-012",
    "options": [
      "لأن LIKE ممنوعة مع الفهارس",
      "لأن البحث يبدأ بحرف مجهول % فلا توجد بادئة ثابتة يبدأ منها الفهرس المرتب",
      "لأن النص قصير",
      "لأن الفهرس يعمل على الأرقام فقط"
    ],
    "question": "لماذا لا يستطيع فهرس B-tree عادي تسريع شرط LIKE '%sara%' غالباً؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "التجزئة البطيئة مع salt تجعل كسر كلمات المرور المسربة مكلفاً، ولا يُخزن النص الصريح أبداً.",
    "id": "sql-20-013",
    "options": [
      "نصاً صريحاً لسهولة الاسترجاع",
      "مشفرة بـ MD5 دون salt",
      "باستخدام خوارزمية تجزئة بطيئة مخصصة مثل Argon2id أو bcrypt مع salt فريد لكل مستخدم",
      "مخزنة في عمود مخفي فقط"
    ],
    "question": "كيف يجب تخزين كلمات مرور المستخدمين في قاعدة البيانات؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "الـ View واجهة مقيدة: يرى المستخدم ما يحتاجه فقط بينما تبقى الأعمدة الحساسة خارج صلاحياته.",
    "id": "sql-20-014",
    "options": [
      "بتشفير الجدول الأصلي",
      "بحذف الأعمدة الحساسة من الجدول",
      "بمنع كل الاستعلامات",
      "بعرض أعمدة وصفوف محددة فقط، فيُمنح المستخدم صلاحية على الـ View دون الجدول الأساسي الكامل"
    ],
    "question": "كيف يساعد View في تقليل تعرض البيانات الحساسة؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "الخطر يظهر في مرحلة لاحقة عندما تُقرأ البيانات المخزنة وتُدمج في SQL دون وسائط، لذا الربط الآمن لازم في كل استعلام.",
    "id": "sql-20-015",
    "options": [
      "تخزين مدخل خبيث بأمان أولاً ثم استخدامه لاحقاً في استعلام آخر بدمج نصي غير آمن فينفذ الحقن عندها",
      "حقن الاستعلام مرتين في الطلب نفسه",
      "استخدام فهرسين في استعلام واحد",
      "حقن عبر ملف نسخ احتياطي فقط"
    ],
    "question": "ما هو Second-order SQL Injection؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "تطبيق دالة على العمود يجعل الشرط غير sargable غالباً، بينما مجال القيم المباشر يتيح مسح نطاق في الفهرس.",
    "id": "sql-20-016",
    "options": [
      "WHERE YEAR(created_at) = 2024",
      "WHERE created_at >= '2024-01-01' AND created_at < '2025-01-01'",
      "WHERE CAST(created_at AS CHAR) LIKE '2024%'",
      "WHERE created_at + 0 >= 20240101"
    ],
    "question": "أي صياغة تستفيد من فهرس على created_at لطلبات سنة 2024؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "الفهرس المركب مرتب بـ dept أولاً ثم salary، فيُستخدم بكفاءة عند تقييد الأعمدة من اليسار بالترتيب.",
    "id": "sql-20-017",
    "options": [
      "WHERE salary > 5000 فقط بنفس كفاءة الشرطين معاً دائماً",
      "WHERE name = 'Sara'",
      "WHERE dept = 'IT' AND salary > 5000",
      "لا شرط يستفيد منه"
    ],
    "question": "لديك فهرس مركب (dept, salary). أي شرط يستفيد منه بكفاءة وفق قاعدة Leftmost Prefix؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 3,
    "difficulty": "hard",
    "explanation": "عندما تشمل أعمدة الفهرس أعمدة الشرط والإخراج، يتجنب المحرك قراءة صفوف الجدول فيسرع الاستعلام.",
    "id": "sql-20-018",
    "options": [
      "فهرس يغطي كل جداول قاعدة البيانات",
      "فهرس على كل الأعمدة دائماً دون تكلفة",
      "نسخة احتياطية من الجدول",
      "فهرس يحتوي كل الأعمدة التي يحتاجها الاستعلام، فيُجاب من الفهرس وحده دون الرجوع إلى الجدول"
    ],
    "question": "ما هو Covering Index ومتى يفيد؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "الدالة تعمل بصلاحيات المالك، فإذا تحكم المستدعي بمسار البحث قد تُحل الأسماء غير المؤهلة إلى كائنات مزروعة؛ الحل تثبيت search_path آمن وتأهيل الأسماء.",
    "id": "sql-20-019",
    "options": [
      "قد تُنفذ بصلاحيات مالكها بينما يوجّه search_path خبيث أسماء الجداول إلى كائنات المهاجم، فيحدث تصعيد صلاحيات",
      "تعمل ببطء فقط",
      "لا يمكن استدعاؤها من التطبيق",
      "تحذف صلاحيات المالك"
    ],
    "question": "في PostgreSQL، ما الخطر الأمني لدالة SECURITY DEFINER دون ضبط search_path؟",
    "topic": "Security and optimization best practices"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "OFFSET العميق يفحص كل الصفوف المتخطاة، بينما التصفح بالمفتاح يقفز بالفهرس مباشرة بعد آخر قيمة معروضة.",
    "id": "sql-20-020",
    "options": [
      "لأنه يحذف الصفوف السابقة؛ البديل حذف الفهرس",
      "لأن المحرك يقرأ ويتخطى 100000 صف قبل إرجاع 20؛ البديل Keyset Pagination بالشرط على آخر مفتاح مرئي مثل WHERE id > آخر_id ORDER BY id LIMIT 20",
      "لأن LIMIT لا تعمل مع OFFSET؛ البديل SELECT *",
      "لأنه يمنع استخدام ORDER BY؛ البديل إزالة الترتيب"
    ],
    "question": "لماذا يبطؤ LIMIT 20 OFFSET 100000 في جدول كبير، وما البديل الأفضل؟",
    "topic": "Security and optimization best practices"
  }
];
