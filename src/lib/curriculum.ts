export type ChallengeTest = {
  label: string;
  input: string;
  expected: string;
};

export type Lesson = {
  slug: string;
  title: string;
  duration: number;
  kind: "lesson" | "challenge";
  xp: number;
  intro: string;
  sections: { title: string; body: string; code?: string }[];
  starterCode?: string;
  functionName?: string;
  tests?: ChallengeTest[];
};

export type Course = {
  slug: string;
  title: string;
  language: string;
  code: string;
  description: string;
  level: string;
  category: string;
  color: string;
  lessons: Lesson[];
};

export const courses: Course[] = [
  {
    slug: "javascript",
    title: "أساسيات JavaScript",
    language: "JavaScript",
    code: "JS",
    description: "تعلّم بناء منطق الويب واكتب برامج صغيرة تعمل فعلًا.",
    level: "مبتدئ",
    category: "تطوير الويب",
    color: "#e9bd52",
    lessons: [
      {
        slug: "js-variables",
        title: "المتغيرات والقيم",
        duration: 6,
        kind: "lesson",
        xp: 20,
        intro: "المتغير اسم نستخدمه للاحتفاظ بقيمة وإعادة استخدامها في البرنامج.",
        sections: [
          { title: "أنشئ قيمة باسم واضح", body: "استخدم const للقيم التي لا تعيد إسنادها، وlet عندما تحتاج إلى تغيير القيمة لاحقًا. أسماء المتغيرات الواضحة تجعل الشيفرة أسهل في القراءة.", code: "const learner = \"سارة\";\nlet lessonsDone = 0;" },
          { title: "اختر نوع القيمة", body: "تتعامل البرامج مع نصوص وأرقام وقيم منطقية ومجموعات. نوع القيمة يحدد العمليات المنطقية التي يمكن تطبيقها عليها.", code: "const language = \"JavaScript\";\nconst minutes = 12;\nconst isLearning = true;" },
        ],
      },
      {
        slug: "js-greeting-challenge",
        title: "تحدي: رسالة ترحيب",
        duration: 10,
        kind: "challenge",
        xp: 40,
        intro: "اكتب الدالة greet لتعيد رسالة ترحيب بالاسم الذي تستقبله.",
        sections: [
          { title: "ما المطلوب؟", body: "الدالة تستقبل اسمًا نصيًا وتعيد Hello, ثم مسافة، ثم الاسم. لا تطبع النتيجة؛ أعدها باستخدام return." },
        ],
        functionName: "greet",
        starterCode: "function greet(name) {\n  // أعد رسالة الترحيب هنا\n  return \"\";\n}",
        tests: [
          { label: "اسم عادي", input: "\"Maya\"", expected: "Hello, Maya!" },
          { label: "اسم من أربعة أحرف", input: "\"Omar\"", expected: "Hello, Omar!" },
          { label: "سلسلة فارغة", input: "\"\"", expected: "Hello, !" },
        ],
      },
      {
        slug: "js-conditionals",
        title: "اتخاذ القرار بالشروط",
        duration: 8,
        kind: "lesson",
        xp: 25,
        intro: "تسمح الشروط للبرنامج باختيار مسار مختلف وفقًا لقيمة أو نتيجة مقارنة.",
        sections: [
          { title: "شرط if", body: "ينفذ البرنامج محتوى if عندما تكون النتيجة true. أضف else للتعامل مع الحالة المقابلة.", code: "const score = 82;\nif (score >= 60) {\n  console.log(\"ناجح\");\n} else {\n  console.log(\"حاول مرة أخرى\");\n}" },
          { title: "قارن القيم", body: "استخدم === للمقارنة الصارمة. تجنب = داخل الشرط؛ فهي تعيّن قيمة بدل أن تقارنها." },
        ],
      },
      {
        slug: "js-functions-challenge",
        title: "تحدي: حساب الخصم",
        duration: 10,
        kind: "challenge",
        xp: 40,
        intro: "اكتب دالة discountPrice تحسب السعر بعد خصم نسبة مئوية.",
        sections: [
          { title: "المعادلة", body: "السعر بعد الخصم = السعر الأصلي × (1 - نسبة الخصم / 100). أعد الناتج من الدالة." },
        ],
        functionName: "discountPrice",
        starterCode: "function discountPrice(price, percent) {\n  // احسب السعر بعد الخصم\n  return 0;\n}",
        tests: [
          { label: "خصم 20%", input: "100, 20", expected: "80" },
          { label: "دون خصم", input: "55, 0", expected: "55" },
          { label: "خصم كامل", input: "40, 100", expected: "0" },
        ],
      },
    ],
  },
  {
    slug: "python",
    title: "مقدمة إلى Python",
    language: "Python",
    code: "Py",
    description: "ابدأ من أول سطر، ثم تعلّم المتغيرات والشروط بخطوات قصيرة.",
    level: "مبتدئ",
    category: "البرمجة الأساسية",
    color: "#5685a7",
    lessons: [
      {
        slug: "py-first-program",
        title: "أول برنامج لك",
        duration: 5,
        kind: "lesson",
        xp: 20,
        intro: "Python لغة واضحة تساعدك على تحويل الأفكار إلى تعليمات قابلة للتنفيذ.",
        sections: [
          { title: "اطبع رسالة", body: "تستخدم print لعرض نص أو نتيجة في نافذة الإخراج. النصوص توضع بين علامتي اقتباس.", code: "print(\"مرحبًا بالعالم\")" },
          { title: "اقرأ رسالة الخطأ", body: "رسائل الخطأ تشير عادة إلى السطر ومكان المشكلة. ابدأ بقراءة آخر سطر، ثم راجع الأقواس والاقتباسات." },
        ],
      },
      {
        slug: "py-variables",
        title: "المتغيرات والأنواع",
        duration: 7,
        kind: "lesson",
        xp: 25,
        intro: "المتغير في Python اسم مرتبط بقيمة، ولا تحتاج إلى التصريح بنوعه مسبقًا.",
        sections: [
          { title: "أعطِ القيم أسماء", body: "استخدم أسماء تصف الغرض من القيمة. علامة = تربط الاسم بالقيمة.", code: "learner = \"ليلى\"\nlessons_done = 3\nis_active = True" },
          { title: "حوّل بين الأنواع", body: "استخدم int لتحويل نص رقمي إلى عدد صحيح، وstr لتحويل القيمة إلى نص.", code: "age = int(\"21\")\nmessage = \"العمر: \" + str(age)" },
        ],
      },
      {
        slug: "py-conditionals",
        title: "الشروط والمسافات البادئة",
        duration: 8,
        kind: "lesson",
        xp: 25,
        intro: "تتحكم الشروط في سير البرنامج، والمسافات البادئة تحدد الكتل في Python.",
        sections: [
          { title: "استخدم if و else", body: "ينفذ البرنامج فرعًا واحدًا وفق نتيجة الشرط. استخدم النقطتين بعد الشرط وحافظ على المسافة البادئة.", code: "score = 75\nif score >= 60:\n    print(\"ناجح\")\nelse:\n    print(\"حاول مرة أخرى\")" },
          { title: "قارن القيم", body: "تستخدم Python عوامل مثل == و!= و> و<. انتبه أن = للإسناد و== للمقارنة." },
        ],
      },
    ],
  },
  {
    slug: "html-css",
    title: "بناء الويب بـ HTML و CSS",
    language: "HTML + CSS",
    code: "H",
    description: "أنشئ صفحة منظمة، ثم نسّقها لتبدو كما تتخيل.",
    level: "مبتدئ",
    category: "تطوير الويب",
    color: "#e2765a",
    lessons: [
      {
        slug: "html-structure",
        title: "هيكل صفحة HTML",
        duration: 7,
        kind: "lesson",
        xp: 20,
        intro: "تصف HTML معنى عناصر الصفحة وترتيبها، مثل العناوين والفقرات والأزرار.",
        sections: [
          { title: "ابدأ بعناصر ذات معنى", body: "استخدم header للمقدمة وmain للمحتوى الأساسي وsection لمجموعة مترابطة. هذا يسهل القراءة والتنقل الميسّر.", code: "<main>\n  <h1>موقعي الأول</h1>\n  <p>أتعلم بناء صفحات الويب.</p>\n  <button>ابدأ</button>\n</main>" },
          { title: "العناوين تصنع تسلسلًا", body: "استخدم h1 للعنوان الأساسي، ثم h2 للأقسام. اختر العنوان حسب المعنى لا حسب حجمه المرئي." },
        ],
      },
      {
        slug: "css-selectors",
        title: "تنسيق العناصر بـ CSS",
        duration: 8,
        kind: "lesson",
        xp: 25,
        intro: "تحدد CSS شكل العناصر وألوانها ومسافاتها وطريقة توزيعها.",
        sections: [
          { title: "اكتب قاعدة تنسيق", body: "تتكون القاعدة من محدد يختار العنصر، ثم خصائص بين قوسين معقوفين.", code: "h1 {\n  color: #177e72;\n  font-size: 2rem;\n}\n.card {\n  padding: 1rem;\n  border-radius: 8px;\n}" },
          { title: "استخدم Flexbox", body: "display: flex يرتب العناصر بمحور واحد. استخدم gap للمسافة وalign-items لمحاذاة العناصر." },
        ],
      },
      {
        slug: "html-profile-challenge",
        title: "تحدي: بطاقة ملف شخصي",
        duration: 12,
        kind: "lesson",
        xp: 35,
        intro: "اكتب بنية بطاقة بسيطة تحتوي عنوانًا وفقرة ورابطًا واضحًا.",
        sections: [
          { title: "راجع المطلوب", body: "يجب أن تحتوي البطاقة على عنصر article، وعنوان h2، وفقرة p، ورابط a. يمكنك إضافة class للتنسيق." , code: "<article class=\"profile-card\">\n  <h2>اسم المتعلم</h2>\n  <p>نبذة قصيرة عني.</p>\n  <a href=\"#projects\">مشاريعي</a>\n</article>" },
        ],
      },
    ],
  },
  {
    slug: "sql",
    title: "أساسيات قواعد البيانات و SQL",
    language: "SQL",
    code: "DB",
    description: "استعلم عن البيانات، صفّ النتائج، وافهم الجداول والعلاقات.",
    level: "مبتدئ",
    category: "البيانات",
    color: "#8b79b5",
    lessons: [
      {
        slug: "sql-select",
        title: "قراءة البيانات بـ SELECT",
        duration: 6,
        kind: "lesson",
        xp: 20,
        intro: "تسترجع SELECT بيانات من جدول، ويمكنك تحديد الأعمدة التي تحتاجها.",
        sections: [
          { title: "اختر أعمدة محددة", body: "اكتب أسماء الأعمدة بدل النجمة عندما تعرف البيانات المطلوبة. FROM تحدد الجدول.", code: "SELECT name, email\nFROM learners;" },
          { title: "رتّب الاستعلام", body: "ينفذ محرك SQL الاستعلام حتى لو اختلفت حالة الأحرف، لكن كتابة الكلمات المحجوزة بأحرف كبيرة تجعل القراءة أسهل." },
        ],
      },
      {
        slug: "sql-filter",
        title: "تصفية النتائج بـ WHERE",
        duration: 8,
        kind: "lesson",
        xp: 25,
        intro: "تضيف WHERE شرطًا لتقليل الصفوف التي يعيدها الاستعلام.",
        sections: [
          { title: "حدّد شرطًا", body: "يمكنك استخدام = و> و< والمقارنات النصية. استخدم علامات الاقتباس حول النصوص.", code: "SELECT name, score\nFROM learners\nWHERE score >= 80;" },
          { title: "اجمع أكثر من شرط", body: "استخدم AND عندما يجب أن يتحقق الشرطان، وOR عندما يكفي تحقق أحدهما." },
        ],
      },
      {
        slug: "sql-order",
        title: "ترتيب النتائج",
        duration: 7,
        kind: "lesson",
        xp: 25,
        intro: "ترتب ORDER BY النتائج تصاعديًا أو تنازليًا، ويمكنك تحديد أكثر من عمود.",
        sections: [
          { title: "رتّب حسب عمود", body: "ASC هو الترتيب الافتراضي. استخدم DESC للترتيب التنازلي.", code: "SELECT name, score\nFROM learners\nORDER BY score DESC;" },
        ],
      },
    ],
  },
];

export const languageCatalog = [
  { slug: "javascript", name: "JavaScript", symbol: "JS", color: "#e9bd52", group: "الويب", available: true },
  { slug: "python", name: "Python", symbol: "Py", color: "#5685a7", group: "الأساسيات والبيانات", available: true },
  { slug: "html-css", name: "HTML + CSS", symbol: "H", color: "#e2765a", group: "الويب", available: true },
  { slug: "sql", name: "SQL", symbol: "DB", color: "#8b79b5", group: "البيانات", available: true },
  { slug: "typescript", name: "TypeScript", symbol: "TS", color: "#3178c6", group: "الويب", available: false },
  { slug: "java", name: "Java", symbol: "J", color: "#d27d43", group: "الأساسيات", available: false },
  { slug: "cpp", name: "C++", symbol: "C+", color: "#5792bd", group: "الأساسيات", available: false },
  { slug: "go", name: "Go", symbol: "Go", color: "#49a5b6", group: "الأنظمة", available: false },
];

export const quizQuestions = [
  { courseSlug: "javascript", question: "أي كلمة تناسب قيمة لن يعاد إسنادها؟", options: ["const", "let", "if", "for"], answer: 0, explanation: "const تمنع إعادة إسناد المتغير بعد إنشائه." },
  { courseSlug: "javascript", question: "ما ناتج 3 === \"3\"؟", options: ["true", "false", "3", "خطأ نحوي"], answer: 1, explanation: "المقارنة الصارمة تفحص القيمة والنوع، لذلك العدد لا يساوي النص." },
  { courseSlug: "javascript", question: "ما الغرض من return داخل الدالة؟", options: ["إنشاء متغير", "إعادة نتيجة الدالة", "طباعة نص فقط", "إيقاف المتصفح"], answer: 1, explanation: "return تعيد قيمة إلى مكان استدعاء الدالة." },
  { courseSlug: "python", question: "أي دالة تعرض قيمة في Python؟", options: ["echo()", "print()", "write()", "show()"], answer: 1, explanation: "print هي الدالة المدمجة لعرض النصوص والقيم." },
  { courseSlug: "python", question: "ما الرمز المستخدم للمقارنة في شرط المساواة؟", options: ["=", "==", ":=", "=>"], answer: 1, explanation: "العلامة == للمقارنة، أما = فلتعيين قيمة." },
  { courseSlug: "html-css", question: "أي عنصر يحمل العنوان الأهم في الصفحة؟", options: ["<h1>", "<p>", "<small>", "<span>"], answer: 0, explanation: "h1 هو عنوان المستوى الأول ويصف موضوع الصفحة الأساسي." },
  { courseSlug: "html-css", question: "ما الخاصية التي تغيّر لون النص في CSS؟", options: ["background", "font", "color", "text-style"], answer: 2, explanation: "خاصية color تغيّر لون النص." },
  { courseSlug: "sql", question: "أي كلمة تحدد الجدول الذي تقرأ منه؟", options: ["FROM", "WHERE", "ORDER", "INTO"], answer: 0, explanation: "FROM تحدد مصدر الصفوف في الاستعلام." },
  { courseSlug: "sql", question: "كيف ترتب النقاط من الأعلى إلى الأقل؟", options: ["ORDER BY score ASC", "SORT score", "ORDER score DOWN", "ORDER BY score DESC"], answer: 3, explanation: "DESC يرتب القيم ترتيبًا تنازليًا." },
];

export function findLesson(slug: string) {
  for (const course of courses) {
    const lesson = course.lessons.find((item) => item.slug === slug);
    if (lesson) return { course, lesson };
  }
  return null;
}

export function findCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export function getAllLessons() {
  return courses.flatMap((course) => course.lessons.map((lesson) => ({ course, lesson })));
}
