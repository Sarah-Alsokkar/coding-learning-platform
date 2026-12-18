// بنك أسئلة CSS — بيانات فقط، منفصلة عن واجهة الاختبار.
// كل سؤال بهدف تعليمي فريد، والإجابة الصحيحة فهرسها في answer قبل أي خلط في الواجهة.

export type CssDifficulty = "easy" | "medium" | "hard";

export type CssQuestion = {
  id: string;
  topic: string;
  difficulty: CssDifficulty;
  question: string;
  code?: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
};

export const cssQuestions: CssQuestion[] = [
  {
    "id": "css-01-001",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "ماذا يعني اختصار CSS؟",
    "options": [
      "Computer Styled Sections",
      "Cascading Style Sheets",
      "Creative Style System",
      "Cascading Sheet Syntax"
    ],
    "answer": 1,
    "explanation": "CSS هي Cascading Style Sheets، أي أوراق الأنماط المتتالية المستخدمة لتنسيق صفحات الويب."
  },
  {
    "id": "css-01-002",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "في قاعدة CSS التالية، ما اسم الجزء h1؟",
    "code": "h1 { color: blue; }",
    "options": [
      "Property",
      "Value",
      "Declaration",
      "Selector"
    ],
    "answer": 3,
    "explanation": "الـ Selector يحدد العناصر التي تُطبق عليها القاعدة، وهنا هو h1."
  },
  {
    "id": "css-01-003",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "ما الرمز الذي يفصل بين تصريحات CSS داخل القاعدة الواحدة؟",
    "code": "p { color: red; font-size: 16px; }",
    "options": [
      "الفاصلة ,",
      "النقطتان :",
      "الفاصلة المنقوطة ;",
      "علامة ="
    ],
    "answer": 2,
    "explanation": "تُفصل التصريحات Declaration بالفاصلة المنقوطة، ويُنصح بوضعها بعد كل تصريح."
  },
  {
    "id": "css-01-004",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "ما الصيغة الصحيحة لتعليق Comment في CSS؟",
    "options": [
      "// تعليق",
      "/* تعليق */",
      "<!-- تعليق -->",
      "# تعليق"
    ],
    "answer": 1,
    "explanation": "تعليقات CSS تُكتب بين /* و */ فقط، أما // فهي لتعليقات JavaScript."
  },
  {
    "id": "css-01-005",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "أي محدد يستهدف كل عناصر الفقرات في الصفحة؟",
    "options": [
      ".p",
      "p",
      "#p",
      "*p"
    ],
    "answer": 1,
    "explanation": "المحدد العنصري Type Selector يُكتب باسم العنصر مباشرة مثل p."
  },
  {
    "id": "css-01-006",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "ما الصيغة الصحيحة لاستهداف عناصر تحمل class باسم card؟",
    "code": "<div class=\"card\">محتوى</div>",
    "options": [
      "#card",
      "card",
      ".card",
      "*card"
    ],
    "answer": 2,
    "explanation": "يبدأ محدد الـ Class بنقطة تليها اسم الصنف."
  },
  {
    "id": "css-01-007",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "ما الصيغة الصحيحة لاستهداف عنصر يحمل id باسم header؟",
    "code": "<header id=\"header\">عنوان</header>",
    "options": [
      ".header",
      "#header",
      "header",
      "@header"
    ],
    "answer": 1,
    "explanation": "يبدأ محدد الـ ID بعلامة # تليها قيمة الـ id."
  },
  {
    "id": "css-01-008",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "ماذا يستهدف المحدد * في CSS؟",
    "options": [
      "كل العناصر",
      "كل العناصر ذات class فقط",
      "عنصر الجذر فقط",
      "أول عنصر في الصفحة"
    ],
    "answer": 0,
    "explanation": "المحدد الشامل Universal Selector يستهدف جميع العناصر."
  },
  {
    "id": "css-01-009",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "كيف نطبق القاعدة نفسها على h1 و h2 معاً؟",
    "options": [
      "h1 + h2 { color: navy; }",
      "h1 h2 { color: navy; }",
      "h1.h2 { color: navy; }",
      "h1, h2 { color: navy; }"
    ],
    "answer": 3,
    "explanation": "تُجمع المحددات في قائمة Selector List تفصل بينها فواصل."
  },
  {
    "id": "css-01-010",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "في التصريح color: red، ما هو الجزء color؟",
    "options": [
      "Property",
      "Value",
      "Selector",
      "Comment"
    ],
    "answer": 0,
    "explanation": "التصريح يتكون من خاصية Property وقيمة Value تفصل بينهما نقطتان."
  },
  {
    "id": "css-01-011",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "ما الطريقة الصحيحة لربط ملف CSS خارجي بصفحة HTML؟",
    "options": [
      "<style src=\"style.css\">",
      "<css href=\"style.css\">",
      "<link type=\"css\" src=\"style.css\">",
      "<link rel=\"stylesheet\" href=\"style.css\">"
    ],
    "answer": 3,
    "explanation": "يُربط الملف الخارجي بعنصر link مع rel=\"stylesheet\" و href لمسار الملف."
  },
  {
    "id": "css-01-012",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "أين تُكتب أنماط CSS الداخلية Internal داخل صفحة HTML؟",
    "options": [
      "داخل عنصر <script>",
      "في خاصية class",
      "داخل عنصر <style> في قسم <head>",
      "داخل تعليق HTML"
    ],
    "answer": 2,
    "explanation": "الأنماط الداخلية توضع داخل عنصر style، غالباً في head."
  },
  {
    "id": "css-01-013",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "كيف نطبق نمطاً مباشرة على عنصر واحد داخل وسمه؟",
    "options": [
      "باستخدام خاصية style داخل الوسم",
      "باستخدام خاصية css داخل الوسم",
      "باستخدام عنصر <link> داخل الوسم",
      "باستخدام تعليق CSS"
    ],
    "answer": 0,
    "explanation": "النمط المضمّن Inline Style يُكتب في خاصية style للعنصر نفسه."
  },
  {
    "id": "css-01-014",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "هل يمكن أن يحمل أكثر من عنصر قيمة class نفسها؟",
    "code": "<p class=\"note\">أ</p>\n<p class=\"note\">ب</p>",
    "options": [
      "لا، يجب أن تكون فريدة في الصفحة",
      "نعم، لكن لعنصرين فقط",
      "نعم، يمكن إعادة استخدامها على عناصر كثيرة",
      "لا، إلا داخل القسم نفسه"
    ],
    "answer": 2,
    "explanation": "الـ class مصمم لإعادة الاستخدام على عناصر متعددة تشترك في التنسيق."
  },
  {
    "id": "css-01-015",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "ما القاعدة المتوقعة لقيمة id داخل الصفحة الواحدة؟",
    "options": [
      "أن تتكرر على كل العناصر المتشابهة",
      "أن تطابق اسم class دائماً",
      "أن تبدأ برقم",
      "أن تكون فريدة لعنصر واحد"
    ],
    "answer": 3,
    "explanation": "يُفترض أن يكون id فريداً، ويُستخدم لاستهداف عنصر محدد بعينه."
  },
  {
    "id": "css-01-016",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "easy",
    "question": "هل يطابق المحدد .Card عنصراً يحمل class=\"card\"؟",
    "code": ".Card { color: red; }",
    "options": [
      "نعم، CSS تتجاهل حالة الأحرف دائماً",
      "نعم، إذا كان العنصر فقرة",
      "لا، أسماء class حساسة لحالة الأحرف",
      "لا، لأن النقطة غير صحيحة"
    ],
    "answer": 2,
    "explanation": "أسماء class حساسة لحالة الأحرف Case-Sensitive، فـ Card تختلف عن card."
  },
  {
    "id": "css-01-017",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "medium",
    "question": "ما نتيجة غياب النقطتين في التصريح الأول؟",
    "code": "p { color red; font-size: 16px; }",
    "options": [
      "تُلغى القاعدة كاملة",
      "يُتجاهل تصريح color ويُطبق font-size",
      "يُطبق اللون الأحمر كالمعتاد",
      "يتوقف تحميل الصفحة"
    ],
    "answer": 1,
    "explanation": "التصريح غير الصالح يُتجاهل وحده، وتستمر بقية التصريحات الصالحة في العمل."
  },
  {
    "id": "css-01-018",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "medium",
    "question": "عنصر يحمل class=\"btn primary\"، أي محدد يستهدفه بشرط وجود الصنفين معاً؟",
    "options": [
      ".btn .primary",
      ".btn.primary",
      ".btn, .primary",
      ".btn + .primary"
    ],
    "answer": 1,
    "explanation": "كتابة الصنفين دون مسافة تعني أن العنصر نفسه يحمل كليهما."
  },
  {
    "id": "css-01-019",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "medium",
    "question": "ما الفرق بين .a .b و .a.b؟",
    "options": [
      "لا يوجد فرق",
      "الأول يستهدف b داخل a، والثاني عنصراً يحمل الصنفين",
      "الأول لعنصر يحمل الصنفين، والثاني لعنصر داخل آخر",
      "الأول للأشقاء والثاني للأبناء"
    ],
    "answer": 1,
    "explanation": "المسافة تعني علاقة احتواء Descendant، وغيابها يعني اجتماع الشرطين على العنصر نفسه."
  },
  {
    "id": "css-01-020",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "medium",
    "question": "ماذا يحدث عند كتابة خاصية غير معروفة في قاعدة CSS؟",
    "code": "p { colourr: red; font-size: 16px; }",
    "options": [
      "تُلغى كل القواعد في الملف",
      "يظهر خطأ يوقف عرض الصفحة",
      "تُتجاهل الخاصية المجهولة ويُطبق الباقي",
      "تتحول تلقائياً إلى أقرب خاصية معروفة"
    ],
    "answer": 2,
    "explanation": "المتصفح يتجاهل التصريحات غير الصالحة ويكمل معالجة بقية الأنماط."
  },
  {
    "id": "css-01-021",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "medium",
    "question": "ماذا يحدث إذا لم يُغلق تعليق CSS بعلامة الإنهاء؟",
    "code": "p { color: red; }\n/* تعليق\n h1 { color: blue; }",
    "options": [
      "يُغلق التعليق تلقائياً عند نهاية السطر",
      "تُلغى القاعدة السابقة للتعليق فقط",
      "يُطبق لون h1 كالمعتاد",
      "يُعامل كل ما بعد بداية التعليق كتعليق حتى نهاية الملف"
    ],
    "answer": 3,
    "explanation": "التعليق غير المغلق يبتلع بقية الملف، فلا تُطبق قاعدة h1 هنا."
  },
  {
    "id": "css-01-022",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "hard",
    "question": "لماذا لا يعمل المحدد .123card رغم أن اسم class في HTML قد يبدأ برقم؟",
    "options": [
      "لأن معرفات CSS لا تبدأ برقم وتحتاج إلى Escape",
      "لأن أسماء class لا تقبل الأرقام مطلقاً",
      "لأن النقطة يجب أن تكون بعد الرقم",
      "لأنه يجب استخدام # بدلاً من النقطة"
    ],
    "answer": 0,
    "explanation": "معرف CSS Identifier لا يبدأ برقم، فيلزم هروب الرقم الأول مثل .\\31 23card."
  },
  {
    "id": "css-01-023",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "hard",
    "question": "ما نتيجة تداخل التعليقات في الكود التالي؟",
    "code": "/* خارجي /* داخلي */ p { color: red; } */",
    "options": [
      "يُعامل الكل كتعليق واحد متداخل",
      "ينتهي التعليق عند أول */ فتُطبق قاعدة p ويبقى */ الأخير غير صالح",
      "تُلغى قاعدة p لأنها داخل تعليق",
      "يحدث خطأ يمنع تحميل ملف CSS كله"
    ],
    "answer": 1,
    "explanation": "تعليقات CSS لا تتداخل Nested، فأول */ يُغلق التعليق."
  },
  {
    "id": "css-01-024",
    "topic": "Syntax, selectors basics, comments",
    "difficulty": "hard",
    "question": "أين يجب أن توضع قاعدة @import لتعمل؟",
    "options": [
      "في بداية الملف قبل القواعد العادية",
      "في نهاية الملف دائماً",
      "داخل قاعدة عنصر",
      "بعد كل قواعد @media حصراً"
    ],
    "answer": 0,
    "explanation": "يجب أن تسبق @import بقية القواعد باستثناء @charset وتصريحات @layer، وإلا تُتجاهل."
  },
  {
    "id": "css-02-001",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "easy",
    "question": "أي محدد يستهدف كل فقرة داخل عنصر div في أي مستوى عمق؟",
    "code": "<div><section><p>نص</p></section></div>",
    "options": [
      "div > p",
      "div p",
      "div + p",
      "div ~ p"
    ],
    "answer": 1,
    "explanation": "المسافة هي محدد النسل Descendant Combinator وتشمل أي عمق."
  },
  {
    "id": "css-02-002",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "easy",
    "question": "أي محدد يستهدف الفقرات الأبناء المباشرين لعنصر div فقط؟",
    "options": [
      "div p",
      "div + p",
      "div ~ p",
      "div > p"
    ],
    "answer": 3,
    "explanation": "علامة > هي محدد الابن المباشر Child Combinator."
  },
  {
    "id": "css-02-003",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "easy",
    "question": "أي محدد يستهدف الفقرة التي تلي h2 مباشرة كشقيق؟",
    "options": [
      "h2 + p",
      "h2 ~ p",
      "h2 > p",
      "h2 p"
    ],
    "answer": 0,
    "explanation": "علامة + هي محدد الشقيق المجاور Adjacent Sibling."
  },
  {
    "id": "css-02-004",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "easy",
    "question": "أي محدد يستهدف كل الفقرات الأشقاء التي تأتي بعد h2؟",
    "options": [
      "h2 ~ p",
      "h2 + p",
      "h2 > p",
      "h2 p"
    ],
    "answer": 0,
    "explanation": "علامة ~ هي محدد الأشقاء العام General Sibling وتشمل كل الأشقاء اللاحقين."
  },
  {
    "id": "css-02-005",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "easy",
    "question": "أي محدد يستهدف العناصر التي تحمل خاصية disabled؟",
    "code": "<button disabled>إرسال</button>",
    "options": [
      ".disabled",
      "[disabled]",
      "#disabled",
      ":disabled-only"
    ],
    "answer": 1,
    "explanation": "وجود الخاصية يُختبر بوضع اسمها بين قوسين مربعين."
  },
  {
    "id": "css-02-006",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "easy",
    "question": "أي محدد يستهدف حقول الإدخال من نوع text تحديداً؟",
    "options": [
      "input[type=\"text\"]",
      "input.text",
      "input#text",
      "input:text"
    ],
    "answer": 0,
    "explanation": "محدد الخاصية [type=\"text\"] يطابق القيمة الكاملة للخاصية."
  },
  {
    "id": "css-02-007",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "easy",
    "question": "أي محدد يطبق نمطاً عند مرور مؤشر الفأرة فوق الرابط؟",
    "options": [
      "a:hover",
      "a::hover",
      "a.hover",
      "a[hover]"
    ],
    "answer": 0,
    "explanation": ":hover هي Pseudo-class تصف حالة العنصر عند التمرير فوقه."
  },
  {
    "id": "css-02-008",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "easy",
    "question": "أي محدد يضيف محتوى قبل محتوى العنصر؟",
    "options": [
      "p:before-content",
      "p.before",
      "p[before]",
      "p::before"
    ],
    "answer": 3,
    "explanation": "::before هي Pseudo-element تنشئ جزءاً وهمياً قبل محتوى العنصر."
  },
  {
    "id": "css-02-009",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "easy",
    "question": "أي محدد يستهدف العنصر إذا كان أول ابن لوالده؟",
    "code": "<ul><li>أ</li><li>ب</li></ul>",
    "options": [
      "li:first-child",
      "li:first",
      "li:nth-first",
      "li::first-child"
    ],
    "answer": 0,
    "explanation": ":first-child تطابق العنصر الذي هو أول ابن لوالده."
  },
  {
    "id": "css-02-010",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "easy",
    "question": "ماذا يستهدف المحدد li:nth-child(2)؟",
    "options": [
      "ثاني عنصر li مهما كان موقعه بين الأشقاء",
      "كل عنصرين من li",
      "عنصر li الذي هو الابن الثاني لوالده",
      "عنصر li الثاني من النهاية"
    ],
    "answer": 2,
    "explanation": ":nth-child تحسب الموضع بين كل الأشقاء، لا بين العناصر من النوع نفسه."
  },
  {
    "id": "css-02-011",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "medium",
    "question": "أي محدد يستهدف الروابط التي تبدأ قيمة href فيها بـ https؟",
    "code": "<a href=\"https://example.com\">رابط</a>",
    "options": [
      "a[href^=\"https\"]",
      "a[href$=\"https\"]",
      "a[href*=\"https\"]",
      "a[href~=\"https\"]"
    ],
    "answer": 0,
    "explanation": "العامل ^= يطابق بداية قيمة الخاصية."
  },
  {
    "id": "css-02-012",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "medium",
    "question": "أي محدد يستهدف الروابط التي تنتهي بـ .pdf؟",
    "options": [
      "a[href^=\".pdf\"]",
      "a[href|=\".pdf\"]",
      "a[href$=\".pdf\"]",
      "a[href~=\".pdf\"]"
    ],
    "answer": 2,
    "explanation": "العامل $= يطابق نهاية قيمة الخاصية."
  },
  {
    "id": "css-02-013",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "medium",
    "question": "أي محدد يستهدف العناصر التي تحتوي قيمة class فيها على النص btn في أي موضع؟",
    "options": [
      "[class~=\"btn\"]",
      "[class|=\"btn\"]",
      "[class^=\"btn\"]",
      "[class*=\"btn\"]"
    ],
    "answer": 3,
    "explanation": "العامل *= يطابق احتواء القيمة على النص كجزء منها Substring."
  },
  {
    "id": "css-02-014",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "medium",
    "question": "ماذا يطابق المحدد [lang|=\"en\"]؟",
    "options": [
      "قيمة en أو قيمة تبدأ بـ en- مثل en-US",
      "أي قيمة تحتوي en في أي موضع",
      "قيمة en فقط دون غيرها",
      "قيمة تنتهي بـ en"
    ],
    "answer": 0,
    "explanation": "العامل |= يطابق القيمة كاملة أو متبوعة بشرطة، وهو مفيد لرموز اللغات."
  },
  {
    "id": "css-02-015",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "medium",
    "question": "ماذا يطابق المحدد [data-tags~=\"new\"]؟",
    "options": [
      "قيمة تحتوي كلمة new ضمن قائمة مفصولة بمسافات",
      "قيمة تبدأ بـ new",
      "قيمة تحتوي new كجزء من كلمة أخرى",
      "قيمة تساوي new فقط"
    ],
    "answer": 0,
    "explanation": "العامل ~= يطابق كلمة كاملة داخل قائمة مفصولة بمسافات."
  },
  {
    "id": "css-02-016",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "medium",
    "question": "أي صيغة تستهدف الصفوف الفردية في جدول؟",
    "code": "<table><tr>1</tr><tr>2</tr><tr>3</tr></table>",
    "options": [
      "tr:nth-child(even)",
      "tr:nth-child(2n)",
      "tr:nth-child(0)",
      "tr:nth-child(odd)"
    ],
    "answer": 3,
    "explanation": "odd تعني المواضع الفردية 1 و3 و5، وتكافئ 2n+1."
  },
  {
    "id": "css-02-017",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "medium",
    "question": "ما الفرق بين p:nth-of-type(2) و p:nth-child(2)؟",
    "options": [
      "لا فرق بينهما",
      "الأول يحسب من النهاية والثاني من البداية",
      "الأول للأبناء والثاني للأشقاء",
      "الأول ثاني فقرة بين أشقائها، والثاني فقرة هي الابن الثاني عموماً"
    ],
    "answer": 3,
    "explanation": "nth-of-type تحسب بين العناصر من النوع نفسه، و nth-child بين كل الأشقاء."
  },
  {
    "id": "css-02-018",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "medium",
    "question": "أي محدد يستهدف عناصر li التي لا تحمل class باسم active؟",
    "code": "<li class=\"active\">أ</li>\n<li>ب</li>",
    "options": [
      "li:not(.active)",
      "li:exclude(.active)",
      "li:not-active",
      "li[not=\".active\"]"
    ],
    "answer": 0,
    "explanation": ":not() تستبعد العناصر المطابقة للمحدد داخلها."
  },
  {
    "id": "css-02-019",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "medium",
    "question": "هل يطابق div:empty عنصراً يحتوي مسافة نصية فقط؟",
    "code": "<div> </div>",
    "options": [
      "نعم، لأن المسافات تُتجاهل دائماً",
      "نعم، إذا لم يحمل class",
      "لا، المسافة عقدة نصية تُعد محتوى",
      "لا، لأن div لا يدعم :empty"
    ],
    "answer": 2,
    "explanation": ":empty تطابق العنصر الخالي من الأبناء والمحتوى النصي، والمسافة محتوى نصي."
  },
  {
    "id": "css-02-020",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "medium",
    "question": "أي محدد ينسق السطر الأول من فقرة؟",
    "options": [
      "p:first-line-text",
      "p::line(1)",
      "p::first-line",
      "p:first-child"
    ],
    "answer": 2,
    "explanation": "::first-line هي Pseudo-element تستهدف السطر الأول المعروض من النص."
  },
  {
    "id": "css-02-021",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "hard",
    "question": "في البنية التالية، أي روابط يطابقها nav > ul a؟",
    "code": "<nav><ul><li><a>1</a></li></ul><a>2</a></nav>",
    "options": [
      "الرابط 2 فقط",
      "الرابطان معاً",
      "الرابط 1 فقط",
      "لا شيء"
    ],
    "answer": 2,
    "explanation": "ul يجب أن تكون ابناً مباشراً لـ nav، والرابط داخلها في أي عمق، فيطابق الرابط 1 فقط."
  },
  {
    "id": "css-02-022",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "hard",
    "question": "ماذا يستهدف المحدد figure:has(> img)؟",
    "code": "<figure><img src=\"a.png\" alt=\"\"></figure>",
    "options": [
      "عناصر figure التي تحتوي صورة ابنة مباشرة",
      "الصور داخل figure",
      "عناصر figure داخل صورة",
      "كل عناصر figure و img"
    ],
    "answer": 0,
    "explanation": ":has() تختبر احتواء العنصر على ما يطابق المحدد النسبي داخلها."
  },
  {
    "id": "css-02-023",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "hard",
    "question": "ما العلاقة بين :is(h1, h2) a والمحددين h1 a, h2 a من حيث المطابقة؟",
    "options": [
      "الأول يطابق h1 و h2 أنفسهما",
      "الثاني يطابق روابط أكثر",
      "الأول لا يطابق شيئاً دون class",
      "يطابقان الروابط نفسها داخل h1 أو h2"
    ],
    "answer": 3,
    "explanation": ":is() تجمع البدائل، فتطابق الروابط الواقعة داخل أي من العنوانين."
  },
  {
    "id": "css-02-024",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "hard",
    "question": "ما أثر الحرف i في المحدد [type=\"TEXT\" i]؟",
    "options": [
      "يجعله يطابق العناصر المهمة فقط",
      "يحوله إلى محدد id",
      "يجعل مطابقة قيمة الخاصية غير حساسة لحالة الأحرف",
      "يجعله يطابق القيم الفارغة"
    ],
    "answer": 2,
    "explanation": "العلم i في محدد الخاصية يجعل المقارنة Case-Insensitive."
  },
  {
    "id": "css-02-025",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "hard",
    "question": "أي عناصر يطابقها li:nth-child(-n+3)؟",
    "options": [
      "العناصر من الثالث فصاعداً",
      "كل ثالث عنصر",
      "آخر ثلاثة عناصر",
      "أول ثلاثة عناصر li بين الأشقاء"
    ],
    "answer": 3,
    "explanation": "الصيغة -n+3 تنتج المواضع 3 و2 و1، أي أول ثلاثة."
  },
  {
    "id": "css-02-026",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "hard",
    "question": "ماذا يستهدف المحدد li:nth-last-child(2)؟",
    "options": [
      "ثاني عنصر li من البداية",
      "كل عنصرين بدءاً من النهاية",
      "عنصر li الذي هو ثاني ابن من النهاية",
      "عنصر li قبل الأخير من نوعه فقط"
    ],
    "answer": 2,
    "explanation": ":nth-last-child تحسب الموضع من نهاية الأشقاء."
  },
  {
    "id": "css-02-027",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "hard",
    "question": "لماذا يعمل input:checked + label ولا يعمل بالترتيب المعكوس label + input:checked لتنسيق التسمية؟",
    "options": [
      "لأن label لا تقبل التنسيق",
      "لأن :checked تعمل على label فقط",
      "لأن + يستهدف الشقيق اللاحق فقط، والتسمية تأتي بعد الحقل",
      "لأن + يستهدف الوالد"
    ],
    "answer": 2,
    "explanation": "محدد الشقيق المجاور يتجه للأمام في ترتيب المستند، فيستهدف ما يلي الحقل."
  },
  {
    "id": "css-02-028",
    "topic": "Selectors advanced, combinators, attribute selectors",
    "difficulty": "hard",
    "question": "متى يطابق المحدد form:focus-within؟",
    "code": "<form><input type=\"text\"></form>",
    "options": [
      "عندما يكون أي عنصر داخل النموذج في حالة تركيز",
      "عندما يكون النموذج نفسه قابلاً للتركيز فقط",
      "عند إرسال النموذج",
      "عند تمرير الفأرة فوق النموذج"
    ],
    "answer": 0,
    "explanation": ":focus-within تطابق العنصر إذا كان هو أو أي من نسله في حالة Focus."
  },
  {
    "id": "css-03-001",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "easy",
    "question": "أي محدد له الأسبقية Specificity الأعلى؟",
    "code": "<h1 id=\"title\" class=\"title\">عنوان</h1>",
    "options": [
      ".title",
      "h1",
      "#title",
      "*"
    ],
    "answer": 2,
    "explanation": "محدد id أعلى أسبقية من class، و class أعلى من العنصر، والمحدد الشامل أسبقيته صفر."
  },
  {
    "id": "css-03-002",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "easy",
    "question": "إذا تساوت أسبقية قاعدتين تتعارضان على الخاصية نفسها، أيهما يفوز؟",
    "options": [
      "القاعدة الأقصر",
      "القاعدة الأولى دائماً",
      "القاعدة التي تظهر لاحقاً في ترتيب المصدر",
      "القاعدة ذات الاسم الأطول"
    ],
    "answer": 2,
    "explanation": "عند تساوي الأسبقية يحسم ترتيب الظهور Source Order لصالح اللاحقة."
  },
  {
    "id": "css-03-003",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "easy",
    "question": "أيهما يفوز عادة: نمط مضمّن Inline أم قاعدة بمحدد id في ملف خارجي؟",
    "code": "<p id=\"x\" style=\"color: green\">نص</p>\n/* #x { color: red; } */",
    "options": [
      "قاعدة id",
      "يتساويان فيفوز الأحدث",
      "النمط المضمّن",
      "يعتمد على اسم الملف"
    ],
    "answer": 2,
    "explanation": "النمط المضمّن له أسبقية أعلى من أي محدد في ورقة أنماط خارجية عند غياب !important."
  },
  {
    "id": "css-03-004",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "easy",
    "question": "أي خاصية تُورث Inheritance افتراضياً من الوالد إلى الأبناء؟",
    "options": [
      "border",
      "margin",
      "color",
      "padding"
    ],
    "answer": 2,
    "explanation": "خصائص النص مثل color تُورث، بينما خصائص الصندوق كـ border و margin لا تُورث."
  },
  {
    "id": "css-03-005",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "easy",
    "question": "إذا عيّنا border للوالد، هل يحصل الأبناء على الحدود نفسها تلقائياً؟",
    "options": [
      "لا، لأن border لا تُورث افتراضياً",
      "نعم دائماً",
      "نعم إذا كانوا نصوصاً",
      "نعم عند استخدام class"
    ],
    "answer": 0,
    "explanation": "خاصية border غير موروثة، فيحتاج كل عنصر إلى تعيينها بنفسه."
  },
  {
    "id": "css-03-006",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "easy",
    "question": "ما أثر إضافة !important إلى تصريح؟",
    "code": ".note { color: red !important; }\n#main { color: blue; }",
    "options": [
      "يجعله يُطبق أخيراً في التحميل",
      "يرفع أولويته فوق التصريحات العادية المتعارضة",
      "يحوله إلى نمط مضمّن",
      "يمنع وراثته"
    ],
    "answer": 1,
    "explanation": "!important ينقل التصريح إلى طبقة أولوية أعلى في التتالي Cascade."
  },
  {
    "id": "css-03-007",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "medium",
    "question": "ما أسبقية المحدد .nav a:hover بصيغة (id, class, element)؟",
    "options": [
      "(0, 1, 2)",
      "(1, 1, 1)",
      "(0, 2, 1)",
      "(0, 3, 0)"
    ],
    "answer": 2,
    "explanation": "class و :hover في عمود class فيكون 2، وعنصر a في عمود العناصر فيكون 1."
  },
  {
    "id": "css-03-008",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "medium",
    "question": "ما أسبقية المحدد #header .title span؟",
    "options": [
      "(0, 2, 1)",
      "(1, 1, 1)",
      "(1, 2, 0)",
      "(3, 0, 0)"
    ],
    "answer": 1,
    "explanation": "id واحد و class واحد وعنصر واحد يعطي (1,1,1)."
  },
  {
    "id": "css-03-009",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "medium",
    "question": "ما أسبقية المحدد الشامل *؟",
    "options": [
      "(0, 0, 0)",
      "(0, 0, 1)",
      "(0, 1, 0)",
      "أعلى أسبقية ممكنة"
    ],
    "answer": 0,
    "explanation": "المحدد الشامل لا يضيف أي أسبقية."
  },
  {
    "id": "css-03-010",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "medium",
    "question": "ماذا تفعل القيمة inherit لخاصية لا تُورث عادة مثل border؟",
    "code": ".parent { border: 2px solid black; }\n.child { border: inherit; }",
    "options": [
      "تعيدها إلى قيمتها الابتدائية",
      "تجبر العنصر على أخذ قيمة والده المحسوبة",
      "تلغي الخاصية",
      "تجعلها موروثة لكل الصفحة"
    ],
    "answer": 1,
    "explanation": "inherit تفرض الوراثة صراحة حتى للخصائص غير الموروثة افتراضياً."
  },
  {
    "id": "css-03-011",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "medium",
    "question": "ماذا تفعل القيمة initial؟",
    "options": [
      "تأخذ قيمة الوالد",
      "تعيد الخاصية إلى قيمتها الابتدائية المعرفة في المواصفة",
      "تلغي قاعدة CSS كاملة",
      "تأخذ قيمة المتصفح الافتراضية للعنصر"
    ],
    "answer": 1,
    "explanation": "initial تعني القيمة الابتدائية للخاصية كما تعرفها المواصفة، وقد تختلف عن نمط المتصفح."
  },
  {
    "id": "css-03-012",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "medium",
    "question": "كيف تتصرف القيمة unset؟",
    "options": [
      "تلغي العنصر من العرض",
      "تعمل كـ initial دائماً",
      "تعمل كـ inherit دائماً",
      "تعمل كـ inherit للخصائص الموروثة وكـ initial لغيرها"
    ],
    "answer": 3,
    "explanation": "unset تتصرف بحسب طبيعة الخاصية: وراثة إن كانت موروثة وإلا القيمة الابتدائية."
  },
  {
    "id": "css-03-013",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "medium",
    "question": "عند تعارض نمط المتصفح الافتراضي User-Agent مع نمط المؤلف Author العادي، أيهما يفوز؟",
    "options": [
      "نمط المتصفح",
      "نمط المؤلف",
      "الأقصر منهما",
      "يتوقف على نوع العنصر"
    ],
    "answer": 1,
    "explanation": "أنماط المؤلف العادية تتغلب على أنماط المتصفح الافتراضية في التتالي."
  },
  {
    "id": "css-03-014",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "medium",
    "question": "أيهما أعلى أسبقية: (0, 11, 0) أم (1, 0, 0)؟",
    "options": [
      "(0, 11, 0) لأن المجموع أكبر",
      "يتساويان",
      "يعتمد على ترتيب المصدر",
      "(1, 0, 0) لأن عمود id يُقارن أولاً"
    ],
    "answer": 3,
    "explanation": "الأسبقية تُقارن عموداً بعمود دون ترحيل، فأي id يتغلب على أي عدد من class."
  },
  {
    "id": "css-03-015",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "medium",
    "question": "عنصر يحمل class=\"a b\" وقاعدتا .a و .b متعارضتان و .b مكتوبة أولاً في الملف. أي لون يفوز؟",
    "code": ".b { color: blue; }\n.a { color: red; }",
    "options": [
      "الأحمر، لأن .a لاحقة في الملف",
      "الأزرق، لأن b أخيرة في خاصية class",
      "يمتزج اللونان",
      "لا يُطبق أي لون"
    ],
    "answer": 0,
    "explanation": "ترتيب الأسماء داخل خاصية class لا أثر له، والحسم لترتيب القواعد في المصدر."
  },
  {
    "id": "css-03-016",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "hard",
    "question": "ما أسبقية المحدد :is(#hero, .card) p؟",
    "code": ":is(#hero, .card) p { color: red; }",
    "options": [
      "(1, 0, 1)",
      "(0, 1, 1)",
      "(1, 1, 1)",
      "(0, 0, 1)"
    ],
    "answer": 0,
    "explanation": "أسبقية :is() هي أسبقية أكثر بدائلها أسبقية، أي #hero، مضافاً إليها عنصر p."
  },
  {
    "id": "css-03-017",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "hard",
    "question": "ما أسبقية المحدد :where(#hero) p؟",
    "options": [
      "(0, 0, 1)",
      "(1, 0, 1)",
      "(1, 1, 1)",
      "(0, 1, 1)"
    ],
    "answer": 0,
    "explanation": ":where() أسبقيتها صفر دائماً مهما احتوت، فيبقى عنصر p فقط."
  },
  {
    "id": "css-03-018",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "hard",
    "question": "ما أسبقية المحدد div:not(.hidden)؟",
    "options": [
      "(0, 0, 1)",
      "(0, 1, 1)",
      "(0, 2, 0)",
      "(1, 1, 1)"
    ],
    "answer": 1,
    "explanation": ":not() تأخذ أسبقية وسيطها .hidden، مضافاً إليها عنصر div."
  },
  {
    "id": "css-03-019",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "hard",
    "question": "في أي عمود تُحسب ::before عند حساب الأسبقية؟",
    "options": [
      "عمود class",
      "عمود العناصر",
      "عمود id",
      "لا تُحسب إطلاقاً"
    ],
    "answer": 1,
    "explanation": "العناصر الوهمية Pseudo-elements تُحسب كعنصر في عمود العناصر."
  },
  {
    "id": "css-03-020",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "hard",
    "question": "قاعدة داخل @layer وقاعدة عادية خارج أي طبقة تتعارضان وبنفس الأسبقية. أيهما يفوز؟",
    "code": "@layer base { p { color: red; } }\np { color: blue; }",
    "options": [
      "قاعدة الطبقة",
      "الأحدث في الملف",
      "قاعدة الطبقة إذا سُميت أولاً",
      "القاعدة غير المطبقة Unlayered"
    ],
    "answer": 3,
    "explanation": "الأنماط العادية خارج الطبقات تتغلب على الأنماط داخل @layer."
  },
  {
    "id": "css-03-021",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "hard",
    "question": "تصريحان !important داخل طبقتين مختلفتين يتعارضان. أي طبقة تفوز؟",
    "options": [
      "الطبقة الأحدث",
      "الطبقة الأسبق في ترتيب الطبقات",
      "غير المطبقة دائماً",
      "الأعلى أسبقية فقط"
    ],
    "answer": 1,
    "explanation": "مع !important ينعكس ترتيب الطبقات، فتفوز الطبقة الأسبق."
  },
  {
    "id": "css-03-022",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "hard",
    "question": "ماذا تفعل القيمة revert؟",
    "options": [
      "تعيدها إلى القيمة الابتدائية",
      "تورثها من الوالد",
      "تلغي كل أنماط العنصر",
      "تعيد الخاصية إلى ما كانت عليه في أصل تتالٍ سابق"
    ],
    "answer": 3,
    "explanation": "revert تتراجع عن أنماط الأصل الحالي وتعود لقيمة الأصل السابق مثل أنماط المتصفح."
  },
  {
    "id": "css-03-023",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "hard",
    "question": "والد لونه أحمر وقاعدة * { color: blue } موجودة. ما لون الابن؟",
    "code": ".parent { color: red; }\n* { color: blue; }",
    "options": [
      "أحمر، لأن الوراثة أقوى من *",
      "أزرق، لأن القاعدة تستهدفه مباشرة رغم أسبقيتها الصفرية",
      "أسود افتراضياً",
      "أحمر إذا كان نصاً"
    ],
    "answer": 1,
    "explanation": "أي قيمة مستهدفة مباشرة تتغلب على القيمة الموروثة مهما انخفضت أسبقيتها."
  },
  {
    "id": "css-03-024",
    "topic": "Specificity, cascade, inheritance",
    "difficulty": "hard",
    "question": "ما القيمة النهائية لـ margin-top في الكود التالي؟",
    "code": "div { margin-top: 5px; margin: 20px; }",
    "options": [
      "5px لأنها الأكثر تحديداً",
      "25px بجمعهما",
      "0 لأن التعارض يلغي الاثنين",
      "20px لأن الاختصار اللاحق يغطيها"
    ],
    "answer": 3,
    "explanation": "خاصية الاختصار Shorthand اللاحقة تعيد تعيين كل مكوناتها، فتغطي margin-top السابقة."
  },
  {
    "id": "css-04-001",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "ما اللون الذي يمثله #ff0000؟",
    "code": ".box { color: #ff0000; }",
    "options": [
      "أخضر",
      "أزرق",
      "أحمر",
      "أسود"
    ],
    "answer": 2,
    "explanation": "في صيغة Hex القنوات هي أحمر وأخضر وأزرق، و ff في الأولى تعني أحمر كاملاً."
  },
  {
    "id": "css-04-002",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "ماذا تعني القيم في rgb(255, 0, 0)؟",
    "options": [
      "أبيض",
      "أحمر كامل دون أخضر أو أزرق",
      "شفاف تماماً",
      "رمادي"
    ],
    "answer": 1,
    "explanation": "قيم RGB من 0 إلى 255 لكل قناة، وهنا الأحمر بأقصاه والباقي صفر."
  },
  {
    "id": "css-04-003",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "ما وظيفة القيمة الرابعة في rgba(0, 0, 0, 0.5)؟",
    "options": [
      "تحديد الشفافية Alpha",
      "تحديد التشبع",
      "تحديد الإضاءة",
      "تحديد عرض الحدود"
    ],
    "answer": 0,
    "explanation": "القيمة الرابعة هي قناة Alpha للشفافية بين 0 و1."
  },
  {
    "id": "css-04-004",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "في hsl(120, 100%, 50%) ماذا تمثل القيمة 120؟",
    "options": [
      "التشبع",
      "درجة اللون Hue على عجلة الألوان",
      "الإضاءة",
      "الشفافية"
    ],
    "answer": 1,
    "explanation": "HSL تتكون من Hue بالدرجات ثم Saturation ثم Lightness."
  },
  {
    "id": "css-04-005",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "ماذا تعني القيمة transparent؟",
    "options": [
      "أبيض",
      "أسود",
      "لون الوالد",
      "لون شفاف تماماً"
    ],
    "answer": 3,
    "explanation": "transparent تعادل rgba(0,0,0,0) أي شفافية كاملة."
  },
  {
    "id": "css-04-006",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "ما طبيعة وحدة px في CSS؟",
    "options": [
      "وحدة طول مرجعية ثابتة نسبياً على الشاشة",
      "نسبة من عرض النافذة",
      "حجم خط الوالد",
      "نسبة من حجم الخط الجذري"
    ],
    "answer": 0,
    "explanation": "px وحدة طول مطلقة في CSS تُقاس بالنسبة لمرجع الشاشة."
  },
  {
    "id": "css-04-007",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "عند استخدام em في font-size، نسبة إلى ماذا تُحسب؟",
    "code": ".parent { font-size: 20px; }\n.child { font-size: 1.5em; }",
    "options": [
      "حجم خط الجذر",
      "عرض النافذة",
      "عرض العنصر نفسه",
      "حجم خط العنصر الوالد"
    ],
    "answer": 3,
    "explanation": "em في font-size نسبية لحجم خط الوالد، وفي خصائص أخرى لحجم خط العنصر نفسه."
  },
  {
    "id": "css-04-008",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "نسبة إلى ماذا تُحسب وحدة rem؟",
    "options": [
      "حجم خط عنصر الجذر html",
      "حجم خط الوالد المباشر",
      "ارتفاع النافذة",
      "عرض الحاوية"
    ],
    "answer": 0,
    "explanation": "rem نسبية دائماً لحجم خط الجذر، فلا تتراكم عبر التداخل."
  },
  {
    "id": "css-04-009",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "إذا كان عرض الحاوية 400px وعرض الابن 50%، فما عرضه؟",
    "code": ".container { width: 400px; }\n.child { width: 50%; }",
    "options": [
      "50px",
      "400px",
      "200px",
      "100px"
    ],
    "answer": 2,
    "explanation": "النسبة المئوية للعرض تُحسب من عرض الكتلة الحاوية Containing Block."
  },
  {
    "id": "css-04-010",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "ماذا تعني القيمة 100vh؟",
    "options": [
      "كامل عرض منطقة العرض",
      "ارتفاع الوالد",
      "ارتفاع الخط",
      "كامل ارتفاع منطقة العرض Viewport"
    ],
    "answer": 3,
    "explanation": "vh وحدة نسبية لارتفاع نافذة العرض، و 100vh تساويه كاملاً."
  },
  {
    "id": "css-04-011",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "أي كتابة صحيحة لقيمة طول صفرية؟",
    "options": [
      "margin: 0pxx",
      "margin: zero",
      "margin: none-px",
      "margin: 0"
    ],
    "answer": 3,
    "explanation": "الصفر في الأطوال لا يحتاج وحدة، فيصح margin: 0."
  },
  {
    "id": "css-04-012",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "easy",
    "question": "ما القيمة الرقمية المكافئة لـ font-weight: bold؟",
    "options": [
      "400",
      "700",
      "100",
      "900"
    ],
    "answer": 1,
    "explanation": "bold تكافئ 700، و normal تكافئ 400."
  },
  {
    "id": "css-04-013",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "medium",
    "question": "إلى ماذا يتوسع الاختصار #f00؟",
    "code": ".box { color: #f00; }",
    "options": [
      "#f00000",
      "#0f0000",
      "#ff0000",
      "#fff000"
    ],
    "answer": 2,
    "explanation": "صيغة Hex الثلاثية تكرر كل رقم، فيصبح f00 هو ff0000."
  },
  {
    "id": "css-04-014",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "medium",
    "question": "ماذا تضيف الصيغة #ff000080 مقارنة بـ #ff0000؟",
    "options": [
      "درجة إضاءة إضافية",
      "قناة شفافية Alpha في آخر رقمين",
      "لوناً رابعاً",
      "عرض حدود"
    ],
    "answer": 1,
    "explanation": "صيغة Hex الثمانية تضيف رقمين لقناة Alpha في النهاية."
  },
  {
    "id": "css-04-015",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "medium",
    "question": "والد خطه 20px وابن font-size: 1.5em وحفيد 1.5em أيضاً. ما حجم خط الحفيد؟",
    "options": [
      "30px",
      "45px",
      "60px",
      "22.5px"
    ],
    "answer": 1,
    "explanation": "em تتراكم عبر التداخل: الابن 30px والحفيد مرة ونصف منه فيكون 45px."
  },
  {
    "id": "css-04-016",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "medium",
    "question": "نسبة إلى ماذا تُحسب padding-top: 10% في التخطيط الأفقي المعتاد؟",
    "options": [
      "عرض الكتلة الحاوية",
      "ارتفاع الكتلة الحاوية",
      "ارتفاع العنصر نفسه",
      "حجم الخط"
    ],
    "answer": 0,
    "explanation": "نسب الحشو والهامش العمودية تُحسب من عرض الحاوية، لا ارتفاعها."
  },
  {
    "id": "css-04-017",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "medium",
    "question": "لماذا تُعد calc(100%-20px) غير صالحة؟",
    "options": [
      "لأن النسب لا تُجمع مع px",
      "لأن calc لا تقبل الطرح",
      "لأن 100% قيمة غير صالحة",
      "لأن علامة الطرح تحتاج مسافات حولها داخل calc"
    ],
    "answer": 3,
    "explanation": "داخل calc() يجب إحاطة + و - بمسافات لتمييزهما عن الإشارات."
  },
  {
    "id": "css-04-018",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "medium",
    "question": "ماذا تفعل القيمة var(--main, blue) إذا لم يُعرّف المتغير --main؟",
    "options": [
      "تُلغى الخاصية نهائياً",
      "تستخدم الأسود دائماً",
      "توقف تحميل الملف",
      "تستخدم blue كقيمة احتياطية Fallback"
    ],
    "answer": 3,
    "explanation": "الوسيط الثاني في var() هو القيمة الاحتياطية عند غياب المتغير."
  },
  {
    "id": "css-04-019",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "hard",
    "question": "ما نتيجة clamp(16px, 5vw, 24px) عندما يكون عرض النافذة 1000px؟",
    "code": "h1 { font-size: clamp(16px, 5vw, 24px); }",
    "options": [
      "50px",
      "16px",
      "24px",
      "5px"
    ],
    "answer": 2,
    "explanation": "القيمة المفضلة 5vw تساوي 50px فتُقيّد بالحد الأقصى 24px."
  },
  {
    "id": "css-04-020",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "hard",
    "question": "ما نتيجة width: min(90%, 600px) داخل حاوية عرضها 500px؟",
    "options": [
      "600px",
      "500px",
      "90px",
      "450px"
    ],
    "answer": 3,
    "explanation": "min() تختار الأصغر: 90% من 500 تساوي 450px وهي أصغر من 600px."
  },
  {
    "id": "css-04-021",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "hard",
    "question": "ماذا تعني القيمة currentColor عند استخدامها في border-color؟",
    "code": ".box { color: teal; border: 1px solid currentColor; }",
    "options": [
      "تأخذ لون الوالد دائماً",
      "تعني الشفاف",
      "تأخذ قيمة خاصية color الحالية للعنصر",
      "تعني الأسود الافتراضي"
    ],
    "answer": 2,
    "explanation": "currentColor تشير إلى قيمة color المحسوبة للعنصر نفسه."
  },
  {
    "id": "css-04-022",
    "topic": "Colors, units, values, functions basics",
    "difficulty": "hard",
    "question": "لماذا يُفضّل line-height: 1.5 على line-height: 1.5em عند الوراثة؟",
    "code": "body { line-height: 1.5; }",
    "options": [
      "لأن em غير صالحة في line-height",
      "لأن الرقم المجرد يُورث كعامل يُضرب في خط كل ابن، بينما em تُورث قيمة محسوبة ثابتة",
      "لأن الرقم المجرد أكبر دائماً",
      "لا فرق بينهما"
    ],
    "answer": 1,
    "explanation": "القيمة بلا وحدة تُورث كمعامل، فتتناسب مع حجم خط كل عنصر ابن."
  },
  {
    "id": "css-05-001",
    "topic": "Box model, sizing, overflow",
    "difficulty": "easy",
    "question": "في نموذج Box Model الافتراضي، ماذا تمثّل قيمة width عندما تكون box-sizing: content-box؟",
    "options": [
      "عرض منطقة المحتوى content فقط",
      "العرض الكلي شاملاً padding وborder وmargin",
      "العرض شاملاً padding فقط دون border",
      "العرض شاملاً border فقط دون padding"
    ],
    "answer": 0,
    "explanation": "مع content-box تُحسب width للمحتوى وحده، ثم يُضاف padding وborder خارجها في العرض الكلي للعنصر."
  },
  {
    "id": "css-05-002",
    "topic": "Box model, sizing, overflow",
    "difficulty": "easy",
    "question": "ماذا تشمل قيمة width عند استخدام box-sizing: border-box؟",
    "options": [
      "المحتوى فقط",
      "المحتوى وpadding وborder، دون margin",
      "المحتوى وpadding وborder وmargin",
      "padding وborder فقط دون المحتوى"
    ],
    "answer": 1,
    "explanation": "في border-box تكون width هي عرض صندوق الحدود كاملاً، ويبقى margin مسافة خارجية لا تدخل في هذه القيمة."
  },
  {
    "id": "css-05-003",
    "topic": "Box model, sizing, overflow",
    "difficulty": "easy",
    "question": "أين يقع margin في Box Model، وما وظيفته الأساسية؟",
    "options": [
      "بين المحتوى وpadding، ويوسّع منطقة النص",
      "داخل border، ويرسم إطار العنصر",
      "خارج border، ويفصل العنصر عمّا حوله",
      "بين padding وborder، ويُلوَّن بخلفية العنصر"
    ],
    "answer": 2,
    "explanation": "الـmargin مساحة شفافة خارج حدود العنصر، وظيفتها إبعاده عن العناصر المجاورة لا توسيع صندوقه المرئي."
  },
  {
    "id": "css-05-004",
    "topic": "Box model, sizing, overflow",
    "difficulty": "easy",
    "question": "أين يقع padding بالنسبة إلى المحتوى وborder؟",
    "options": [
      "خارج border مباشرة",
      "بين border وmargin",
      "داخل منطقة المحتوى نفسها فيُقتطع من النص",
      "بين المحتوى وborder، داخل صندوق العنصر"
    ],
    "answer": 3,
    "explanation": "الـpadding مسافة داخلية تحيط بالمحتوى وتقع قبل border، وتمتد خلفية العنصر إليها عادةً."
  },
  {
    "id": "css-05-005",
    "topic": "Box model, sizing, overflow",
    "difficulty": "easy",
    "question": "ما العرض الكلي الذي يشغله العنصر التالي دون حساب margin؟",
    "code": ".box { width: 200px; padding: 20px; border: 5px solid; box-sizing: content-box; }",
    "options": [
      "250px",
      "200px",
      "225px",
      "240px"
    ],
    "answer": 0,
    "explanation": "مع content-box نجمع المحتوى 200 مع padding من الجهتين 40 ومع border من الجهتين 10، فيكون المجموع 250px."
  },
  {
    "id": "css-05-006",
    "topic": "Box model, sizing, overflow",
    "difficulty": "easy",
    "question": "ما عرض منطقة المحتوى في العنصر التالي؟",
    "code": ".box { width: 200px; padding: 20px; border: 5px solid; box-sizing: border-box; }",
    "options": [
      "200px",
      "150px",
      "170px",
      "160px"
    ],
    "answer": 1,
    "explanation": "مع border-box تُطرح قيمتا padding ‏(40px) وborder ‏(10px) من width البالغة 200px، فيتبقى للمحتوى 150px."
  },
  {
    "id": "css-05-007",
    "topic": "Box model, sizing, overflow",
    "difficulty": "easy",
    "question": "عنصر عرضه width: 90% وله max-width: 600px داخل حاوية واسعة جداً. ما أقصى عرض يصل إليه؟",
    "code": ".box { width: 90%; max-width: 600px; }",
    "options": [
      "90% من الحاوية دائماً دون أي حد",
      "540px لأن النسبة تُطبَّق على max-width",
      "600px مهما اتسعت الحاوية",
      "لا حدّ له لأن width النسبية تلغي max-width"
    ],
    "answer": 2,
    "explanation": "خاصية max-width تضع سقفاً للعرض المحسوب، فإذا تجاوزته النسبة توقّف العرض عند 600px."
  },
  {
    "id": "css-05-008",
    "topic": "Box model, sizing, overflow",
    "difficulty": "easy",
    "question": "عنصر محتواه قصير وله min-height: 200px مع height: auto. ما ارتفاعه؟",
    "options": [
      "ارتفاع المحتوى فقط لأن height: auto تلغي الحد الأدنى",
      "صفر حتى يُحدَّد height صراحة",
      "200px مضافاً إليها ارتفاع المحتوى دائماً",
      "200px على الأقل رغم قصر المحتوى"
    ],
    "answer": 3,
    "explanation": "الـmin-height حدّ أدنى لا ينقص الارتفاع عنه، فيمتد العنصر إلى 200px حتى لو كان محتواه أقصر."
  },
  {
    "id": "css-05-009",
    "topic": "Box model, sizing, overflow",
    "difficulty": "easy",
    "question": "ماذا يفعل overflow: hidden بالمحتوى الذي يتجاوز صندوق العنصر؟",
    "options": [
      "يقتطعه ويخفيه دون أشرطة تمرير",
      "يُظهر أشرطة تمرير دائماً",
      "يُصغّر المحتوى تلقائياً ليناسب الصندوق",
      "يوسّع الصندوق حتى يستوعب المحتوى كله"
    ],
    "answer": 0,
    "explanation": "قيمة hidden تقصّ ما يخرج عن حدود الصندوق ولا توفّر وسيلة تمرير للوصول إليه."
  },
  {
    "id": "css-05-010",
    "topic": "Box model, sizing, overflow",
    "difficulty": "easy",
    "question": "متى تظهر أشرطة التمرير مع overflow: auto؟",
    "options": [
      "دائماً حتى لو كان المحتوى أصغر من الصندوق",
      "عند الحاجة فقط، أي عندما يتجاوز المحتوى الصندوق",
      "أبداً، فهي تخفي المحتوى مثل hidden",
      "عند تمرير مؤشر الفأرة فوق العنصر فقط"
    ],
    "answer": 1,
    "explanation": "قيمة auto تترك للمتصفح إظهار أشرطة التمرير عند وجود تجاوز فعلي للمحتوى، وتخفيها عند عدم الحاجة."
  },
  {
    "id": "css-05-011",
    "topic": "Box model, sizing, overflow",
    "difficulty": "medium",
    "question": "عنصران متجاوران عمودياً: margin-bottom للأول 30px وmargin-top للثاني 20px، دون حدود أو حشو بينهما. ما المسافة الفعلية بينهما؟",
    "code": ".a { margin-bottom: 30px; }\n.b { margin-top: 20px; }",
    "options": [
      "50px",
      "20px",
      "30px",
      "10px"
    ],
    "answer": 2,
    "explanation": "الهوامش العمودية المتجاورة تنهار margin collapsing فتُؤخذ القيمة الأكبر 30px بدل جمع القيمتين."
  },
  {
    "id": "css-05-012",
    "topic": "Box model, sizing, overflow",
    "difficulty": "medium",
    "question": "أبٌ بلا padding أو border علوي، وابنه الأول له margin-top: 40px. ماذا يحدث غالباً؟",
    "options": [
      "يبقى الهامش داخل الأب فيبتعد الابن عن حافته العلوية 40px",
      "يُلغى هامش الابن تماماً ولا يظهر أي أثر",
      "يتضاعف الهامش فيصبح 80px فوق الابن",
      "ينهار هامش الابن مع هامش الأب فيدفع الأبَ نفسه إلى الأسفل"
    ],
    "answer": 3,
    "explanation": "عند غياب ما يفصل بينهما ينهار هامش الابن العلوي مع هامش الأب، فيظهر الأثر خارج الأب لا داخله."
  },
  {
    "id": "css-05-013",
    "topic": "Box model, sizing, overflow",
    "difficulty": "medium",
    "question": "الأب له box-sizing: border-box والابن لم تُضبط له الخاصية. ما قيمة box-sizing عند الابن؟",
    "code": ".parent { box-sizing: border-box; }",
    "options": [
      "content-box، لأن الخاصية لا تُورَث تلقائياً",
      "border-box، لأنها تُورَث من الأب دائماً",
      "القيمة نفسها التي يحددها المتصفح لعناصر inline فقط",
      "لا قيمة لها حتى يُحدَّد width للابن"
    ],
    "answer": 0,
    "explanation": "خاصية box-sizing غير موروثة افتراضياً، ولهذا يُستخدم نمط box-sizing: inherit مع ضبطها على الجذر لتعميم border-box."
  },
  {
    "id": "css-05-014",
    "topic": "Box model, sizing, overflow",
    "difficulty": "medium",
    "question": "عنصر له width: 50% داخل حاوية. نسبةً إلى ماذا تُحسب هذه النسبة؟",
    "options": [
      "إلى عرض نافذة المتصفح دائماً",
      "إلى عرض منطقة محتوى الحاوية containing block",
      "إلى ارتفاع الحاوية",
      "إلى عرض العنصر نفسه قبل تطبيق النسبة"
    ],
    "answer": 1,
    "explanation": "النسب المئوية لعرض العنصر تُحسب من العرض الداخلي للحاوية التي تحتويه، لا من النافذة."
  },
  {
    "id": "css-05-015",
    "topic": "Box model, sizing, overflow",
    "difficulty": "medium",
    "question": "عنصر له padding-top: 10% داخل حاوية عرضها 400px وارتفاعها 100px. كم تكون الحشوة العلوية؟",
    "code": ".box { padding-top: 10%; }",
    "options": [
      "10px",
      "50px",
      "40px",
      "4px"
    ],
    "answer": 2,
    "explanation": "نسب padding المئوية، حتى العمودية منها، تُحسب من عرض الحاوية لا ارتفاعها، فتكون 10% من 400 تساوي 40px."
  },
  {
    "id": "css-05-016",
    "topic": "Box model, sizing, overflow",
    "difficulty": "medium",
    "question": "عنصر له height: 50% وأبوه ارتفاعه height: auto يعتمد على المحتوى. ما النتيجة في التدفق العادي؟",
    "options": [
      "يأخذ نصف ارتفاع النافذة",
      "ينهار ارتفاعه إلى صفر دائماً",
      "يأخذ نصف ارتفاع أطول عنصر مجاور",
      "تتصرّف النسبة كأنها auto فيتحدد الارتفاع بالمحتوى"
    ],
    "answer": 3,
    "explanation": "النسبة المئوية للارتفاع تحتاج ارتفاعاً محدداً definite للأب، وبدونه لا يمكن حسابها فتعود إلى auto."
  },
  {
    "id": "css-05-017",
    "topic": "Box model, sizing, overflow",
    "difficulty": "medium",
    "question": "إذا ضبطنا overflow-x: hidden وتركنا overflow-y: visible، فما القيمة المحسوبة فعلياً لـoverflow-y؟",
    "code": ".box { overflow-x: hidden; overflow-y: visible; }",
    "options": [
      "auto",
      "visible كما هي دون تغيير",
      "hidden مثل المحور الآخر",
      "scroll دائماً"
    ],
    "answer": 0,
    "explanation": "لا يمكن أن يكون أحد المحورين visible والآخر مقصوصاً، فيحوّل المتصفح visible إلى auto تلقائياً."
  },
  {
    "id": "css-05-018",
    "topic": "Box model, sizing, overflow",
    "difficulty": "medium",
    "question": "عنصر له width: 350px وmax-width: 300px وmin-width: 400px. ما عرضه المستخدم؟",
    "code": ".box { width: 350px; max-width: 300px; min-width: 400px; }",
    "options": [
      "300px لأن max-width له الأولوية دائماً",
      "400px لأن min-width يتغلب عند التعارض",
      "350px كما هو مكتوب في width",
      "متوسط القيمتين 350px بعد التسوية"
    ],
    "answer": 1,
    "explanation": "عند تعارض الحدّين يفوز min-width على max-width، فيُرفع العرض إلى 400px."
  },
  {
    "id": "css-05-019",
    "topic": "Box model, sizing, overflow",
    "difficulty": "medium",
    "question": "عنصر له width: 320px وaspect-ratio: 16 / 9 وheight: auto. ما ارتفاعه؟",
    "options": [
      "320px",
      "90px",
      "180px",
      "240px"
    ],
    "answer": 2,
    "explanation": "النسبة 16 إلى 9 تعني أن الارتفاع يساوي 320 × 9 ÷ 16، أي 180px."
  },
  {
    "id": "css-05-020",
    "topic": "Box model, sizing, overflow",
    "difficulty": "hard",
    "question": "عنصر inline مثل span له width: 100px وheight: 100px وpadding عمودي كبير. ما الأثر الفعلي؟",
    "code": "span { width: 100px; height: 100px; padding: 30px 10px; }",
    "options": [
      "يأخذ صندوقاً 100×100 كأي عنصر block",
      "تُطبَّق width فقط وتُتجاهل height",
      "يدفع padding العمودي الأسطر المجاورة كأنه margin",
      "تُتجاهل width وheight، وقد يتداخل padding العمودي بصرياً دون دفع الأسطر المجاورة"
    ],
    "answer": 3,
    "explanation": "العناصر inline غير المستبدَلة لا تقبل width وheight، وحشوتها العمودية تُرسم لكنها لا تزيد ارتفاع السطر في التخطيط."
  },
  {
    "id": "css-05-021",
    "topic": "Box model, sizing, overflow",
    "difficulty": "hard",
    "question": "صورة عرضها الأصلي 800px وُضعت في حاوية عرضها 400px مع القواعد التالية. ما نتيجتها؟",
    "code": "img { max-width: 100%; height: auto; }",
    "options": [
      "تتقلص إلى 400px ويتعدّل ارتفاعها محافظاً على نسبة أبعادها",
      "تبقى 800px وتتجاوز الحاوية",
      "تتقلص إلى 400px ويبقى ارتفاعها الأصلي فتتشوه",
      "تُقتطع من المنتصف لتناسب الحاوية"
    ],
    "answer": 0,
    "explanation": "max-width: 100% يمنع تجاوز الحاوية، وheight: auto يجعل الارتفاع يتبع العرض الجديد بنفس النسبة الأصلية."
  },
  {
    "id": "css-05-022",
    "topic": "Box model, sizing, overflow",
    "difficulty": "hard",
    "question": "أبٌ كل أبنائه floated فانهار ارتفاعه، ثم أضفنا له overflow: hidden. لماذا يستعيد ارتفاعه؟",
    "code": ".parent { overflow: hidden; }\n.child { float: left; }",
    "options": [
      "لأن hidden تُحوّل الأبناء إلى عناصر block عادية",
      "لأنه ينشئ Block Formatting Context يحتوي العناصر العائمة",
      "لأن overflow يضيف clear تلقائياً بعد كل ابن",
      "لأن المتصفح يلغي float عند وجود overflow"
    ],
    "answer": 1,
    "explanation": "قيم overflow غير visible تنشئ سياق تنسيق كتلياً BFC، ومن خصائصه احتواء العناصر العائمة داخل ارتفاع الأب."
  },
  {
    "id": "css-05-023",
    "topic": "Box model, sizing, overflow",
    "difficulty": "hard",
    "question": "أضفنا outline: 10px وbox-shadow كبيراً لعنصر. كيف يتأثر تخطيط العناصر المجاورة؟",
    "options": [
      "يبتعد المجاورون بمقدار سماكة outline",
      "يزداد عرض العنصر المحسوب بمقدار الظل",
      "لا يتأثر؛ فكلاهما يُرسم دون أن يشغل مساحة في التخطيط",
      "ينهار margin المجاور مع outline"
    ],
    "answer": 2,
    "explanation": "الـoutline والظل تأثيرات بصرية فقط لا تدخل في Box Model ولا تدفع أي عنصر آخر."
  },
  {
    "id": "css-05-024",
    "topic": "Box model, sizing, overflow",
    "difficulty": "hard",
    "question": "حاوية عرض محتواها 500px، وعنصر فيها بالقواعد التالية. ما عرض محتوى العنصر؟",
    "code": ".box { width: calc(100% - 40px); padding: 20px; border: 5px solid; box-sizing: border-box; }",
    "options": [
      "460px",
      "450px",
      "420px",
      "410px"
    ],
    "answer": 3,
    "explanation": "العرض الكلي 500 ناقص 40 يساوي 460px، وبطرح padding ‏(40) وborder ‏(10) بسبب border-box يتبقى للمحتوى 410px."
  },
  {
    "id": "css-06-001",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "easy",
    "question": "ما السلوك الافتراضي لعنصر display: block؟",
    "options": [
      "يبدأ في سطر جديد ويمتد بعرض الحاوية المتاح",
      "يجلس بجوار العناصر في السطر نفسه دائماً",
      "يختفي من الصفحة دون أن يشغل مساحة",
      "يطفو إلى اليسار ويلتف النص حوله"
    ],
    "answer": 0,
    "explanation": "العنصر الكتلي يحجز سطراً كاملاً ويمتد أفقياً بقدر ما تسمح به حاويته ما لم يُحدَّد عرضه."
  },
  {
    "id": "css-06-002",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "easy",
    "question": "ما الذي يميّز عنصراً display: inline مثل span؟",
    "options": [
      "يبدأ دائماً في سطر جديد",
      "يتدفق داخل السطر مع النص ويتحدد عرضه بمحتواه",
      "يمتد بعرض الحاوية كاملاً",
      "يقبل width وheight ويطبّقهما كالكتلي"
    ],
    "answer": 1,
    "explanation": "العنصر المضمّن جزء من تدفق النص، فلا يكسر السطر ولا يمتد إلى ما بعد محتواه."
  },
  {
    "id": "css-06-003",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "easy",
    "question": "متى نختار display: inline-block بدل inline؟",
    "options": [
      "عندما نريد إخفاءه مع بقاء مساحته",
      "عندما نريد أن يبدأ في سطر جديد دائماً",
      "عندما نريد تدفقه داخل السطر مع قبول width وheight وهوامش عمودية مؤثرة",
      "عندما نريد أن يطفو فوق بقية العناصر"
    ],
    "answer": 2,
    "explanation": "inline-block يجمع بين الجلوس في السطر واحترام أبعاد الصندوق وهوامشه العمودية في التخطيط."
  },
  {
    "id": "css-06-004",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "easy",
    "question": "ماذا يحدث لعنصر له display: none؟",
    "options": [
      "يبقى مكانه فارغاً محجوزاً في التخطيط",
      "يظهر أبناؤه دون خلفيته وحدوده",
      "يُخفى بصرياً لكنه يبقى قابلاً للنقر",
      "لا يُولَّد له صندوق أصلاً فلا يشغل أي مساحة ولا يظهر أبناؤه"
    ],
    "answer": 3,
    "explanation": "display: none يزيل العنصر وشجرته الفرعية من التخطيط والرسم معاً، كأنه غير موجود في الصفحة."
  },
  {
    "id": "css-06-005",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "easy",
    "question": "ما الفرق الجوهري بين visibility: hidden وdisplay: none؟",
    "options": [
      "الأول يخفي العنصر مع بقاء مساحته محجوزة، والثاني يزيل المساحة أيضاً",
      "الأول يزيل المساحة والثاني يبقيها",
      "لا فرق بينهما في التخطيط",
      "الأول يخفي الأبناء فقط دون العنصر نفسه"
    ],
    "answer": 0,
    "explanation": "visibility تؤثر في الرسم فقط فيبقى الصندوق في مكانه، بينما display: none يلغي الصندوق من الأساس."
  },
  {
    "id": "css-06-006",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "easy",
    "question": "ماذا يفعل float: left بصورة داخل فقرة؟",
    "options": [
      "يُخرجها من الصفحة ويخفيها",
      "يدفعها إلى اليسار ويجعل النص يلتف حولها",
      "يوسّطها أفقياً داخل الفقرة",
      "يجعلها ثابتة أثناء التمرير"
    ],
    "answer": 1,
    "explanation": "العنصر العائم يلتصق بالجهة المحددة وتتدفق الأسطر النصية حوله في المساحة المتبقية."
  },
  {
    "id": "css-06-007",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "easy",
    "question": "ما وظيفة clear: both على عنصر يلي عناصر عائمة؟",
    "options": [
      "يلغي تعويم العناصر السابقة",
      "يوسّطه بين العناصر العائمة",
      "يدفعه إلى أسفل العناصر العائمة من الجهتين قبل أن يبدأ",
      "يخفي العناصر العائمة من الجهتين"
    ],
    "answer": 2,
    "explanation": "clear يمنع العنصر من الجلوس بجوار العائمات، فينزل تحت أطولها من الجهتين معاً."
  },
  {
    "id": "css-06-008",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "easy",
    "question": "ما قيمة display الافتراضية لعنصر li؟",
    "options": [
      "block",
      "inline",
      "inline-block",
      "list-item"
    ],
    "answer": 3,
    "explanation": "عنصر li افتراضياً list-item، وهي قيمة كتلية تولّد أيضاً صندوق العلامة marker كالنقطة أو الرقم."
  },
  {
    "id": "css-06-009",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "easy",
    "question": "زرّان inline-block بينهما سطر جديد في كود HTML ظهرت بينهما مسافة صغيرة غير مرغوبة. ما سببها الأرجح؟",
    "code": "<button>حفظ</button>\n<button>إلغاء</button>",
    "options": [
      "المسافة البيضاء بين الوسمين تُعامَل كنص في التدفق المضمّن",
      "هامش افتراضي يضيفه المتصفح لكل زر",
      "border خفي حول كل زر",
      "خاصية gap تعمل تلقائياً خارج Flexbox"
    ],
    "answer": 0,
    "explanation": "العناصر inline-block تجلس في تدفق النص، فتتحول المسافة أو السطر الجديد بينها إلى فراغ نصي مرئي."
  },
  {
    "id": "css-06-010",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "medium",
    "question": "طبّقنا float: left وwidth: 100px على span. لماذا يعمل العرض رغم أن span عنصر inline؟",
    "code": "span { float: left; width: 100px; }",
    "options": [
      "لأن width تعمل على inline عند وجود float فقط كاستثناء بصري",
      "لأن التعويم يحوّل قيمة display المحسوبة إلى block",
      "لأن span يتحول إلى inline-block تلقائياً",
      "لأن المتصفح يتجاهل نوع العنصر عند التعويم"
    ],
    "answer": 1,
    "explanation": "العنصر العائم يُكتَّل blockified، أي تصبح display المحسوبة block فيقبل الأبعاد كاملة."
  },
  {
    "id": "css-06-011",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "medium",
    "question": "أبٌ يحتوي فقط على أبناء floated وبلا ارتفاع محدد. ما ارتفاعه الافتراضي؟",
    "options": [
      "يساوي ارتفاع أطول ابن عائم تلقائياً",
      "يساوي مجموع ارتفاعات الأبناء",
      "ينهار إلى ما يقارب الصفر لأن العائمات خارج التدفق العادي",
      "يساوي ارتفاع سطر نصي واحد دائماً"
    ],
    "answer": 2,
    "explanation": "العناصر العائمة لا تساهم في ارتفاع الأب العادي، فينهار ما لم يُنشئ سياقاً يحتويها أو يُستخدم clear."
  },
  {
    "id": "css-06-012",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "medium",
    "question": "ما الفكرة وراء نمط clearfix باستخدام ::after؟",
    "code": ".parent::after { content: \"\"; display: block; clear: both; }",
    "options": [
      "إخفاء العناصر العائمة بعد انتهاء الأب",
      "تحويل الأب إلى Flex container",
      "إلغاء float عن الأبناء عند الطباعة",
      "إضافة عنصر وهمي في النهاية يُجبَر على النزول تحت العائمات فيمتد الأب لاحتوائها"
    ],
    "answer": 3,
    "explanation": "العنصر الوهمي الممسوح clear يجلس تحت العائمات داخل الأب، فيُحسب موضعه ضمن ارتفاع الأب."
  },
  {
    "id": "css-06-013",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "medium",
    "question": "أبٌ له visibility: hidden وابنه له visibility: visible. ما الذي يظهر؟",
    "code": ".parent { visibility: hidden; }\n.child { visibility: visible; }",
    "options": [
      "يظهر الابن رغم إخفاء الأب، وتبقى مساحة الأب محجوزة",
      "يختفي الابن حتماً لأن الإخفاء يرث ولا يُلغى",
      "يظهر الأب والابن معاً",
      "ينهار مكان الأب ويظهر الابن خارجه"
    ],
    "answer": 0,
    "explanation": "visibility خاصية موروثة يمكن تجاوزها عند الابن، فيعود الابن مرئياً بينما يبقى بقية الأب مخفياً."
  },
  {
    "id": "css-06-014",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "medium",
    "question": "عنصر له opacity: 0. ما حالته مقارنةً بـvisibility: hidden؟",
    "options": [
      "غير مرئي ولا يستقبل أي نقر مثل hidden تماماً",
      "غير مرئي لكنه يشغل مساحته ويبقى قابلاً للنقر والتفاعل",
      "يُزال من التخطيط كلياً",
      "يظهر عند تمرير الفأرة تلقائياً"
    ],
    "answer": 1,
    "explanation": "الشفافية الكاملة تخفي الرسم فقط، فيبقى العنصر حاضراً في التخطيط ويستقبل أحداث المؤشر بخلاف visibility: hidden."
  },
  {
    "id": "css-06-015",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "medium",
    "question": "صورتان floated عرضهما 60% و50% من الحاوية في السطر نفسه نظرياً. ماذا يحدث للثانية؟",
    "code": ".a { float: left; width: 60%; }\n.b { float: left; width: 50%; }",
    "options": [
      "تتقلص تلقائياً إلى 40% لتناسب السطر",
      "تتداخل فوق الأولى جزئياً",
      "تنزل إلى أسفل الأولى لعدم كفاية العرض المتبقي بجانبها",
      "تتجاوز الحاوية وتبقى بجانب الأولى"
    ],
    "answer": 2,
    "explanation": "العنصر العائم الذي لا يتسع بجانب سابقه ينزل حتى يجد عرضاً كافياً، ولا يتقلص من تلقاء نفسه."
  },
  {
    "id": "css-06-016",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "hard",
    "question": "ماذا يفعل display: contents بعنصر يغلّف مجموعة أزرار؟",
    "code": ".wrapper { display: contents; }",
    "options": [
      "يخفي الأبناء ويبقي صندوق الغلاف",
      "يحوّل الغلاف إلى حاوية تمرير",
      "يجعل الأبناء عناصر عائمة تلقائياً",
      "لا يُولَّد صندوق للعنصر نفسه، ويشارك أبناؤه مباشرة في تخطيط الأب"
    ],
    "answer": 3,
    "explanation": "مع contents تختفي خلفية الغلاف وحدوده وحشوته من الرسم، ويتصرّف أبناؤه كأنهم أبناء مباشرون للحاوية الأعلى."
  },
  {
    "id": "css-06-017",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "hard",
    "question": "فقرة نصية تلي صورة floated دون clear. كيف يتصرّف صندوق الفقرة ونصّها؟",
    "options": [
      "يمتد صندوق الفقرة بعرض الحاوية خلف الصورة، بينما تقصر أسطر النص لتلتف حولها",
      "ينكمش صندوق الفقرة كله إلى العرض المتبقي بجانب الصورة",
      "ينزل صندوق الفقرة تحت الصورة تلقائياً",
      "يتداخل النص فوق الصورة دون التفاف"
    ],
    "answer": 0,
    "explanation": "التعويم يؤثر في صناديق الأسطر line boxes لا في صندوق الكتلة نفسه، فتمتد خلفية الفقرة خلف الصورة ويلتف النص حولها."
  },
  {
    "id": "css-06-018",
    "topic": "Display, visibility, float/clear legacy",
    "difficulty": "hard",
    "question": "عنصر له float: right وclear: left معاً، وهناك عائم أيسر طويل. ما أثر clear هنا؟",
    "code": ".a { float: right; clear: left; }",
    "options": [
      "تُلغى clear لأن العنصر عائم",
      "ينزل العنصر تحت العائم الأيسر رغم أنه هو نفسه عائم إلى اليمين",
      "يتحول تعويمه إلى اليسار تلقائياً",
      "يبقى بجانب العائم الأيسر لأن الجهتين مختلفتان"
    ],
    "answer": 1,
    "explanation": "خاصية clear تعمل على العناصر العائمة أيضاً، فتمنع جلوسه بجانب عائمات الجهة المذكورة وتدفعه تحتها."
  },
  {
    "id": "css-07-001",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "easy",
    "question": "عنصر position: static له top: 50px. ما أثر top؟",
    "options": [
      "ينزاح 50px إلى الأسفل مع بقاء مكانه محجوزاً",
      "ينزاح ويُغلق مكانه الأصلي",
      "لا أثر لها؛ فالعنصر في موضعه الطبيعي والإزاحات لا تعمل مع static",
      "يثبت على بعد 50px من أعلى النافذة"
    ],
    "answer": 2,
    "explanation": "static هي الوضع الافتراضي في التدفق، وخصائص الإزاحة top وleft وغيرها لا تنطبق عليها."
  },
  {
    "id": "css-07-002",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "easy",
    "question": "ما أثر position: relative مع top: 10px على العنصر وجيرانه؟",
    "code": ".box { position: relative; top: 10px; }",
    "options": [
      "يتحرك الجيران لملء مكانه الأصلي",
      "يخرج من التدفق ويطفو فوق النص",
      "يثبت أثناء تمرير الصفحة",
      "ينزاح بصرياً 10px للأسفل ويبقى مكانه الأصلي محجوزاً فلا يتحرك الجيران"
    ],
    "answer": 3,
    "explanation": "الإزاحة النسبية بصرية فقط؛ التخطيط يحسب العنصر في موضعه الأصلي وكأن الإزاحة غير موجودة."
  },
  {
    "id": "css-07-003",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "easy",
    "question": "عنصر position: absolute داخل بطاقة position: relative. نسبةً إلى ماذا يتموضع؟",
    "code": ".card { position: relative; }\n.badge { position: absolute; top: 8px; right: 8px; }",
    "options": [
      "إلى صندوق padding الخاص بالبطاقة، أقرب جدّ متموضع",
      "إلى نافذة المتصفح دائماً",
      "إلى أبيه المباشر مهما كان وضعه",
      "إلى موضعه الأصلي في التدفق"
    ],
    "answer": 0,
    "explanation": "العنصر المطلق يبحث عن أقرب جدّ له position غير static ليكون كتلته الحاوية containing block."
  },
  {
    "id": "css-07-004",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "easy",
    "question": "شريط علوي position: fixed مع top: 0. كيف يتصرّف عند تمرير الصفحة؟",
    "options": [
      "يتحرك مع المحتوى كأي عنصر عادي",
      "يبقى ملتصقاً بأعلى نافذة العرض ولا يتحرك مع المحتوى",
      "يلتصق فقط بعد وصول التمرير إليه",
      "يختفي عند بدء التمرير"
    ],
    "answer": 1,
    "explanation": "العنصر الثابت يتموضع نسبةً إلى نافذة العرض viewport في الحالة العادية، فيبقى ظاهراً أثناء التمرير."
  },
  {
    "id": "css-07-005",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "easy",
    "question": "عنوان قسم له position: sticky وtop: 0 داخل قسم طويل. متى يلتصق؟",
    "code": "h2 { position: sticky; top: 0; }",
    "options": [
      "يلتصق بأعلى النافذة منذ تحميل الصفحة",
      "يلتصق بأسفل قسمه دائماً",
      "يتدفق عادياً حتى يبلغ أعلى منطقة التمرير ثم يلتصق ما دام داخل قسمه",
      "لا يلتصق إلا عند تمرير الفأرة فوقه"
    ],
    "answer": 2,
    "explanation": "sticky هجين بين relative وfixed: يتحرك مع التدفق حتى يصل حدّ الالتصاق، ثم يثبت ضمن حدود أبيه."
  },
  {
    "id": "css-07-006",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "easy",
    "question": "عنصران متموضعان متداخلان في سياق التراص نفسه، أحدهما z-index: 2 والآخر z-index: 5. أيهما في المقدمة؟",
    "options": [
      "صاحب z-index: 2 لأنه أقرب إلى التدفق",
      "الأخير في كود HTML دائماً مهما كانت القيم",
      "الأكبر مساحةً منهما",
      "صاحب z-index: 5"
    ],
    "answer": 3,
    "explanation": "داخل سياق التراص نفسه تُرسم القيم الأعلى فوق الأدنى عند التداخل."
  },
  {
    "id": "css-07-007",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "medium",
    "question": "عنصر absolute ولا يوجد أي جدّ متموضع في الصفحة. ما كتلته الحاوية؟",
    "options": [
      "الكتلة الحاوية الابتدائية initial containing block بحجم نافذة العرض عند أصل المستند",
      "عنصر body دائماً بحدوده الكاملة مهما طال",
      "نافذة العرض الثابتة أثناء التمرير كـfixed",
      "أبوه المباشر رغم أنه static"
    ],
    "answer": 0,
    "explanation": "عند غياب جدّ متموضع يرجع العنصر إلى الكتلة الابتدائية، فيتموضع عند بداية المستند ولا يتبع التمرير كـfixed."
  },
  {
    "id": "css-07-008",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "medium",
    "question": "عنصر absolute له top: 0 وbottom: 0 وheight: auto داخل جدّ متموضع. ما ارتفاعه؟",
    "options": [
      "ارتفاع محتواه فقط ويتجاهل bottom",
      "يتمدد ليملأ ارتفاع الكتلة الحاوية بين الحدّين",
      "صفر لأن height غير محدد",
      "نصف ارتفاع الحاوية"
    ],
    "answer": 1,
    "explanation": "عند تحديد الحدّين المتقابلين مع حجم auto يتمدد العنصر المطلق ليشغل المسافة بينهما."
  },
  {
    "id": "css-07-009",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "medium",
    "question": "عنصر absolute له left: 0 وright: 0 وwidth: 200px في صفحة اتجاهها LTR. أي قيمة تُتجاهل؟",
    "options": [
      "left، لأن right تُكتب بعدها",
      "width، لأن الحدّين يكفيان",
      "right، لأن القيم مفرطة التقييد over-constrained",
      "لا تُتجاهل أي قيمة ويتمدد العنصر"
    ],
    "answer": 2,
    "explanation": "عند تعارض left وwidth وright معاً يُحسم الأمر بتجاهل right في اتجاه LTR وتجاهل left في RTL."
  },
  {
    "id": "css-07-010",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "medium",
    "question": "عنصر متموضع z-index: auto يتداخل مع فقرة عادية غير متموضعة بعده في الكود. أيهما يُرسم فوق الآخر؟",
    "options": [
      "الفقرة لأنها الأخيرة في الكود",
      "الأكبر z-index ضمناً وهو الفقرة",
      "يتناوبان بحسب حجم التداخل",
      "العنصر المتموضع، لأن طبقة المتموضعات فوق المحتوى العادي في سياق التراص نفسه"
    ],
    "answer": 3,
    "explanation": "في ترتيب الرسم تُرسم العناصر المتموضعة ذات z-index: auto فوق الكتل والنصوص العادية غير المتموضعة."
  },
  {
    "id": "css-07-011",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "medium",
    "question": "ابن متموضع له z-index: -1 داخل أب عادي لا ينشئ سياق تراص. أين يُرسم؟",
    "options": [
      "خلف خلفية الأب نفسه، وقد يختفي إن كانت الخلفية معتمة",
      "فوق خلفية الأب لكن تحت نصّه دائماً",
      "فوق كل عناصر الصفحة",
      "لا يُرسم أصلاً لأن القيم السالبة ممنوعة"
    ],
    "answer": 0,
    "explanation": "القيم السالبة تُرسم مبكراً في سياق التراص الجدّي، فتقع خلف خلفيات الكتل العادية ومنها خلفية الأب."
  },
  {
    "id": "css-07-012",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "medium",
    "question": "ما قيم الإزاحات الناتجة عن inset: 10px 20px؟",
    "code": ".box { position: absolute; inset: 10px 20px; }",
    "options": [
      "top بقيمة 10px وبقية الجهات 20px",
      "top وbottom بقيمة 10px، وleft وright بقيمة 20px",
      "left وright بقيمة 10px وtop وbottom بقيمة 20px",
      "الجهات الأربع كلها 10px ثم تُستبدل بـ20px"
    ],
    "answer": 1,
    "explanation": "خاصية inset اختصار يتبع منطق القيمتين: الأولى للعمودي top/bottom والثانية للأفقي left/right."
  },
  {
    "id": "css-07-013",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "medium",
    "question": "عنصر sticky داخل أبٍ ارتفاعه يساوي ارتفاع العنصر نفسه تماماً. لماذا لا يلتصق أبداً؟",
    "options": [
      "لأن sticky يحتاج z-index صريحاً ليعمل",
      "لأن top: 0 قيمة غير صالحة مع sticky",
      "لأنه لا توجد مساحة داخل الأب يتحرك فيها العنصر أثناء التمرير",
      "لأن الأب يجب أن يكون position: fixed"
    ],
    "answer": 2,
    "explanation": "العنصر اللاصق مقيد بحدود أبيه، فإذا لم يكن الأب أطول منه فلا مجال للالتصاق والحركة."
  },
  {
    "id": "css-07-014",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "medium",
    "question": "نريد شارة إشعار عند زاوية بطاقة من الخارج قليلاً. ما التركيبة الصحيحة؟",
    "options": [
      "البطاقة absolute والشارة relative",
      "الشارة float: right مع margin سالب فقط",
      "الشارة fixed نسبةً إلى البطاقة",
      "البطاقة position: relative والشارة position: absolute مع top وright سالبتين صغيرتين"
    ],
    "answer": 3,
    "explanation": "جعل البطاقة جدّاً متموضعاً يربط الشارة المطلقة بها، والقيم السالبة الصغيرة تخرجها جزئياً عن الزاوية."
  },
  {
    "id": "css-07-015",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "hard",
    "question": "عنصر له opacity: 0.99 وأبناؤه لهم z-index كبيرة. ما الأثر الجانبي المهم؟",
    "options": [
      "ينشئ سياق تراص stacking context جديداً يحبس ترتيب أبنائه داخله",
      "يجعل الأبناء شفافين بنسبة 99% إضافية",
      "يلغي عمل z-index عند الأبناء تماماً",
      "يحوّل العنصر إلى position: fixed ضمناً"
    ],
    "answer": 0,
    "explanation": "أي opacity أقل من 1 ينشئ سياق تراص، فلا تستطيع قيم الأبناء تجاوز عناصر خارج هذا السياق."
  },
  {
    "id": "css-07-016",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "hard",
    "question": "شريط fixed داخل حاوية لها transform: translateX(0). لماذا لا يثبت نسبةً إلى النافذة؟",
    "code": ".wrap { transform: translateX(0); }\n.bar { position: fixed; top: 0; }",
    "options": [
      "لأن translateX(0) تلغي position عند الأبناء",
      "لأن transform على الجدّ يجعله الكتلة الحاوية للعناصر الثابتة داخله",
      "لأن fixed لا يعمل داخل أي حاوية",
      "لأن transform يخفي العناصر الثابتة"
    ],
    "answer": 1,
    "explanation": "الجدّ المتحوّل transform يصبح مرجع تموضع حتى لأبناء fixed، فيتحرك الشريط مع الحاوية بدل النافذة."
  },
  {
    "id": "css-07-017",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "hard",
    "question": "بطاقة A لها z-index: 1 وبداخلها زر z-index: 9999، وبطاقة B مجاورة لها z-index: 2، والبطاقتان تنشئان سياقي تراص. من في المقدمة عند التداخل؟",
    "options": [
      "زر A لأنه صاحب أكبر قيمة في الصفحة",
      "البطاقة A لأن ابنها الأعلى قيمة",
      "البطاقة B كاملة بما فيها فوق زر A، لأن مقارنة z-index تتم بين السياقين الأبويين",
      "الأخيرة في الكود بغض النظر عن القيم"
    ],
    "answer": 2,
    "explanation": "قيم z-index لا تُقارن إلا داخل السياق نفسه؛ فسياق A كله بقيمة 1 يخسر أمام سياق B بقيمة 2 مهما كبرت قيم داخله."
  },
  {
    "id": "css-07-018",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "hard",
    "question": "ما فائدة isolation: isolate على مكوّن؟",
    "options": [
      "يعزل المكوّن عن تمرير الصفحة",
      "يمنع النقر على ما خلف المكوّن",
      "يجعل المكوّن ثابتاً أثناء التمرير",
      "ينشئ سياق تراص جديداً دون أي أثر بصري جانبي كالشفافية أو التحويل"
    ],
    "answer": 3,
    "explanation": "isolation وُجدت خصيصاً لحبس تراص الأبناء داخل المكوّن دون الحيل البصرية الأخرى."
  },
  {
    "id": "css-07-019",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "hard",
    "question": "عنصر له filter: blur(0) دون أي تغيير بصري. ما أثره على التراص؟",
    "options": [
      "ينشئ سياق تراص جديداً رغم غياب الأثر البصري",
      "لا أثر له لأن قيمة blur صفر",
      "يلغي z-index عند أبنائه",
      "يحوّل أبناءه إلى عناصر fixed"
    ],
    "answer": 0,
    "explanation": "وجود filter بقيمة غير none ينشئ سياق تراص، حتى لو كانت النتيجة البصرية مطابقة للأصل."
  },
  {
    "id": "css-07-020",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "hard",
    "question": "لتوسيط عنصر absolute نستخدم left: 50% وtop: 50% ثم transform: translate(-50%, -50%). نسبةً إلى ماذا تُحسب نسب translate؟",
    "code": ".box { position: absolute; left: 50%; top: 50%;\n  transform: translate(-50%, -50%); }",
    "options": [
      "إلى الكتلة الحاوية مثل left وtop تماماً",
      "إلى حجم العنصر نفسه، بينما نسب left وtop إلى الكتلة الحاوية",
      "إلى نافذة العرض دائماً",
      "إلى حجم العنصر الأب المباشر"
    ],
    "answer": 1,
    "explanation": "نسب الإزاحة ترجع للحاوية فتصل بحافة العنصر إلى المنتصف، ونسب translate ترجع لصندوق العنصر فترجعه بنصف حجمه."
  },
  {
    "id": "css-07-021",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "hard",
    "question": "عنصر Flex item له z-index: 3 دون أي position. هل تعمل القيمة؟",
    "options": [
      "لا؛ فـz-index لا يعمل أبداً دون position",
      "تعمل فقط إذا كان الأب position: relative",
      "نعم؛ فعناصر Flex تقبل z-index حتى وهي static وتنشئ سياق تراص عندها",
      "تعمل بصرياً لكن دون إنشاء سياق تراص"
    ],
    "answer": 2,
    "explanation": "استثناء مهم: أبناء Flex وGrid يطبّقون z-index دون تموضع، ويُنشئون سياق تراص إذا كانت القيمة غير auto."
  },
  {
    "id": "css-07-022",
    "topic": "Positioning, z-index, stacking contexts",
    "difficulty": "hard",
    "question": "عنصر sticky له z-index: auto. هل ينشئ سياق تراص؟",
    "options": [
      "لا، يحتاج قيمة z-index رقمية",
      "ينشئه فقط أثناء الالتصاق الفعلي",
      "ينشئه فقط إذا كان له transform",
      "نعم دائماً، حتى مع z-index: auto"
    ],
    "answer": 3,
    "explanation": "العناصر اللاصقة تنشئ سياق تراص بطبيعتها، فيُحبس ترتيب أبنائها داخلها مهما كانت قيمة z-index."
  },
  {
    "id": "css-08-001",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "ما المحور الرئيسي main axis افتراضياً في حاوية display: flex؟",
    "options": [
      "أفقي، من اليسار إلى اليمين في اتجاه LTR",
      "عمودي من الأعلى إلى الأسفل",
      "قطري بحسب حجم الحاوية",
      "يتحدد بعدد العناصر الأبناء"
    ],
    "answer": 0,
    "explanation": "القيمة الافتراضية flex-direction: row تجعل المحور الرئيسي أفقياً والمحور المتقاطع عمودياً."
  },
  {
    "id": "css-08-002",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "ماذا تفعل flex-direction: column بالمحاور؟",
    "options": [
      "تعكس ترتيب العناصر فقط دون تغيير المحاور",
      "تجعل المحور الرئيسي عمودياً فتترتب العناصر من الأعلى إلى الأسفل",
      "تجعل العناصر تلتف إلى أعمدة متعددة تلقائياً",
      "تلغي المحور المتقاطع"
    ],
    "answer": 1,
    "explanation": "مع column يصبح اتجاه التدفق الرئيسي عمودياً، فتتبادل خصائص المحورين أدوارهما."
  },
  {
    "id": "css-08-003",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "على أي محور تعمل justify-content؟",
    "options": [
      "المحور المتقاطع cross axis دائماً",
      "المحور الأفقي دائماً مهما كان الاتجاه",
      "المحور الرئيسي main axis",
      "محور العمق z-index"
    ],
    "answer": 2,
    "explanation": "justify-content توزّع العناصر والمساحة الحرة على طول المحور الرئيسي أياً كان اتجاهه."
  },
  {
    "id": "css-08-004",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "على أي محور تعمل align-items؟",
    "options": [
      "المحور الرئيسي main axis",
      "المحور الأفقي دائماً",
      "محور التمرير في الصفحة",
      "المحور المتقاطع cross axis"
    ],
    "answer": 3,
    "explanation": "align-items تحاذي العناصر داخل سطرها على المحور المتقاطع، عمودياً في التخطيط الأفقي المعتاد."
  },
  {
    "id": "css-08-005",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "ما أثر flex-wrap: wrap على العناصر التي لا تتسع في سطر واحد؟",
    "options": [
      "تنزل إلى أسطر جديدة داخل الحاوية بدل الانضغاط أو التجاوز",
      "تُخفى العناصر الزائدة",
      "تتقلص كل العناصر حتى تتسع حتماً",
      "تتجاوز الحاوية أفقياً مع شريط تمرير"
    ],
    "answer": 0,
    "explanation": "الالتفاف يسمح بتعدد الأسطر flex lines عند ضيق المساحة بدل إجبار كل شيء في سطر واحد."
  },
  {
    "id": "css-08-006",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "ما وظيفة gap في حاوية Flex؟",
    "options": [
      "تضيف حشوة داخل كل عنصر",
      "تضيف مسافة ثابتة بين العناصر والأسطر دون هوامش على العناصر نفسها",
      "توسّع الحاوية من الخارج",
      "تحدد الحد الأدنى لعرض كل عنصر"
    ],
    "answer": 1,
    "explanation": "gap تضع فراغات بين العناصر فقط، فلا تظهر مسافة زائدة عند الحواف كما يحدث مع margin."
  },
  {
    "id": "css-08-007",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "عنصر له order: 2 وبقية العناصر order: 0. أين يظهر؟",
    "options": [
      "في المقدمة لأنه الأكبر قيمة",
      "في مكانه الأصلي لأن order للطباعة فقط",
      "بعد العناصر ذات القيمة الأصغر في الترتيب البصري",
      "يختفي حتى تُضبط قيم البقية"
    ],
    "answer": 2,
    "explanation": "تُرتب العناصر بصرياً تصاعدياً بحسب order، والقيمة الافتراضية صفر للجميع."
  },
  {
    "id": "css-08-008",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "ماذا تعني flex-grow: 1 لعنصر في حاوية فيها مساحة حرة؟",
    "options": [
      "يكبر خطّه تلقائياً",
      "يتمدد عمودياً فقط",
      "يتضاعف حجمه مرة واحدة دائماً",
      "يتمدد ليأخذ حصته من المساحة الحرة على المحور الرئيسي"
    ],
    "answer": 3,
    "explanation": "flex-grow توزّع المساحة الحرة المتبقية بعد الأحجام الأساسية على العناصر القابلة للنمو."
  },
  {
    "id": "css-08-009",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "متى يعمل flex-shrink على عنصر؟",
    "options": [
      "عندما يتجاوز مجموع الأحجام الأساسية مساحة الحاوية فينكمش العنصر",
      "عندما توجد مساحة حرة زائدة",
      "عند تصغير نافذة المتصفح فقط مهما كان المحتوى",
      "عند تمرير الفأرة فوق العنصر"
    ],
    "answer": 0,
    "explanation": "الانكماش يعالج الفائض عن مساحة الحاوية، وقيمته الافتراضية 1 أي أن العناصر تنكمش افتراضياً."
  },
  {
    "id": "css-08-010",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "ما دور flex-basis؟",
    "options": [
      "يحدد أقصى حجم يصل إليه العنصر",
      "يحدد الحجم الأساسي للعنصر على المحور الرئيسي قبل توزيع النمو أو الانكماش",
      "يحدد المسافة بين العناصر",
      "يحدد ترتيب العنصر بصرياً"
    ],
    "answer": 1,
    "explanation": "flex-basis هي نقطة الانطلاق التي تُبنى عليها حسابات flex-grow وflex-shrink."
  },
  {
    "id": "css-08-011",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "ما الفرق بين align-items وalign-self؟",
    "options": [
      "الأولى للمحور الرئيسي والثانية للمتقاطع",
      "الثانية تعمل على الحاوية والأولى على العنصر",
      "الأولى تضبط محاذاة كل العناصر من الحاوية، والثانية تتجاوزها لعنصر واحد بعينه",
      "لا فرق؛ إحداهما اسم قديم للأخرى"
    ],
    "answer": 2,
    "explanation": "align-self تُكتب على العنصر نفسه لتستثنيه من محاذاة الحاوية العامة على المحور المتقاطع."
  },
  {
    "id": "css-08-012",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "كيف توزّع justify-content: space-between ثلاثة عناصر؟",
    "options": [
      "مساحات متساوية حول كل عنصر بما فيها الحواف",
      "تتجمع العناصر في المنتصف دون مسافات",
      "مسافة بعد كل عنصر بما فيه الأخير",
      "الأول عند البداية والأخير عند النهاية والمساحة الحرة بين العناصر"
    ],
    "answer": 3,
    "explanation": "في space-between تلتصق العناصر الطرفية بالحواف وتتوزع المساحة الحرة في الفجوات الداخلية فقط."
  },
  {
    "id": "css-08-013",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "متى يكون لـalign-content أثر فعلي؟",
    "options": [
      "عند وجود أسطر متعددة بسبب flex-wrap، فتوزّع الأسطر على المحور المتقاطع",
      "دائماً حتى مع سطر واحد",
      "عندما يكون الاتجاه column فقط",
      "عندما تحمل العناصر order مختلفة"
    ],
    "answer": 0,
    "explanation": "align-content تتعامل مع الأسطر كمجموعات، فلا معنى لها إذا كان كل شيء في سطر واحد."
  },
  {
    "id": "css-08-014",
    "topic": "Flexbox",
    "difficulty": "easy",
    "question": "في صفحة LTR، من أين تبدأ العناصر مع flex-direction: row-reverse؟",
    "options": [
      "من اليسار لكن بترتيب معكوس للعناصر فقط",
      "من اليمين، ويتقدّم التدفق نحو اليسار",
      "من المنتصف وتتوزع للجهتين",
      "من اليمين مع بقاء justify-content تعمل كالمعتاد دون انعكاس"
    ],
    "answer": 1,
    "explanation": "row-reverse يعكس اتجاه المحور الرئيسي نفسه، فتنعكس معه بداية التوزيع ونهايته."
  },
  {
    "id": "css-08-015",
    "topic": "Flexbox",
    "difficulty": "medium",
    "question": "ما القيم المكافئة للاختصار flex: 1؟",
    "code": ".item { flex: 1; }",
    "options": [
      "flex-grow: 1 وflex-shrink: 0 وflex-basis: auto",
      "flex-grow: 1 فقط وتبقى البقية افتراضية",
      "flex-grow: 1 وflex-shrink: 1 وflex-basis: 0%",
      "flex-basis: 1px مع نمو وانكماش صفريين"
    ],
    "answer": 2,
    "explanation": "الرقم الواحد في flex يعني نمواً بهذه القيمة مع انكماش 1 وأساس 0%، ولهذا تتساوى العناصر بصرف النظر عن محتواها."
  },
  {
    "id": "css-08-016",
    "topic": "Flexbox",
    "difficulty": "medium",
    "question": "ما معنى flex: none على عنصر؟",
    "options": [
      "يختفي العنصر من الحاوية",
      "ينمو بلا حدود ولا ينكمش",
      "حجمه صفر دائماً",
      "لا ينمو ولا ينكمش، وحجمه الأساسي auto بحسب محتواه أو عرضه"
    ],
    "answer": 3,
    "explanation": "flex: none اختصار لـ0 0 auto، فيحتفظ العنصر بحجمه الطبيعي مهما ضاقت الحاوية أو اتسعت."
  },
  {
    "id": "css-08-017",
    "topic": "Flexbox",
    "difficulty": "medium",
    "question": "عنصر Flex فيه كلمة طويلة جداً يفيض عن حاويته رغم flex-shrink: 1. ما الإصلاح الأشهر؟",
    "code": ".item { flex-shrink: 1; min-width: auto; }",
    "options": [
      "إضافة min-width: 0 للعنصر في الاتجاه الأفقي",
      "زيادة flex-grow إلى 2",
      "إضافة overflow: visible للحاوية",
      "تحويل العنصر إلى position: absolute"
    ],
    "answer": 0,
    "explanation": "القيمة الافتراضية min-width: auto تمنع العنصر من الانكماش دون حجم محتواه، وضبطها صفراً يسمح بالانكماش والاقتطاع."
  },
  {
    "id": "css-08-018",
    "topic": "Flexbox",
    "difficulty": "medium",
    "question": "كيف ندفع زراً أخيراً إلى نهاية شريط Flex أفقي مع بقاء البقية عند البداية؟",
    "code": ".toolbar { display: flex; }\n.last { margin-left: auto; }",
    "options": [
      "إعطاؤه order: 99 فقط",
      "إعطاء الزر margin-left: auto فيمتص الهامش التلقائي كل المساحة الحرة",
      "إعطاؤه flex-grow: 1 فيتمدد الزر نفسه",
      "ضبط justify-content: flex-end على الحاوية"
    ],
    "answer": 1,
    "explanation": "الهوامش التلقائية في Flex تمتص المساحة الحرة قبل توزيعها، فتدفع العنصر إلى الطرف المقابل."
  },
  {
    "id": "css-08-019",
    "topic": "Flexbox",
    "difficulty": "medium",
    "question": "حاوية align-items: stretch وعنصر فيها له height: 50px صريح. هل يتمدد لارتفاع السطر؟",
    "options": [
      "نعم، stretch تتغلب على height دائماً",
      "يتمدد إلى نصف ارتفاع السطر",
      "لا؛ فالتمدد يعمل فقط عندما يكون حجم العنصر على المحور المتقاطع auto",
      "يُلغى height ويُستبدل بصفر"
    ],
    "answer": 2,
    "explanation": "stretch قيمة افتراضية تملأ الحجم المتقاطع عند غياب حجم محدد، وأي height صريح يوقفها."
  },
  {
    "id": "css-08-020",
    "topic": "Flexbox",
    "difficulty": "medium",
    "question": "عنصر له width: 100px وflex-basis: 200px في حاوية أفقية. ما حجمه الأساسي قبل النمو والانكماش؟",
    "code": ".item { width: 100px; flex-basis: 200px; }",
    "options": [
      "100px، لأن width أقوى دائماً",
      "متوسط القيمتين 150px",
      "مجموعهما 300px",
      "200px، لأن flex-basis يتقدم على width عند تحديده"
    ],
    "answer": 3,
    "explanation": "عندما تكون flex-basis غير auto فهي المرجع للحجم الرئيسي، وتُتجاهل width في هذا الحساب."
  },
  {
    "id": "css-08-021",
    "topic": "Flexbox",
    "difficulty": "medium",
    "question": "حاوية عرضها 600px وعنصران أساس كل منهما 100px، نموّهما 1 و3. ما عرضاهما النهائيان؟",
    "code": ".a { flex-basis: 100px; flex-grow: 1; }\n.b { flex-basis: 100px; flex-grow: 3; }",
    "options": [
      "200px و400px",
      "150px و450px",
      "300px و300px",
      "100px و500px"
    ],
    "answer": 0,
    "explanation": "المساحة الحرة 400px تُقسم بنسبة 1 إلى 3، فيأخذ الأول 100 إضافية والثاني 300، فيصبحان 200 و400."
  },
  {
    "id": "css-08-022",
    "topic": "Flexbox",
    "difficulty": "medium",
    "question": "حاوية 300px وعنصران أساسهما 100px و300px وflex-shrink: 1 لكليهما. كم ينكمش كل منهما؟",
    "options": [
      "ينكمش كل منهما 50px بالتساوي",
      "الأول 25px والثاني 75px، فيصبحان 75 و225",
      "ينكمش الأول وحده 100px",
      "لا ينكمش أي منهما لأن shrink متساوية"
    ],
    "answer": 1,
    "explanation": "الانكماش موزون بحاصل ضرب shrink في الأساس، فالأكبر أساساً يتحمل حصة أكبر من الفائض البالغ 100px."
  },
  {
    "id": "css-08-023",
    "topic": "Flexbox",
    "difficulty": "medium",
    "question": "حاوية flex-direction: column وflex-wrap: wrap لكن العناصر لا تنتقل لعمود ثانٍ أبداً. ما السبب الأرجح؟",
    "options": [
      "flex-wrap لا تعمل مع column إطلاقاً",
      "يجب إضافة order مختلفة للعناصر",
      "لا يوجد ارتفاع محدد للحاوية، فتمتد عمودياً بدل الالتفاف",
      "gap مفقودة فلا يمكن الالتفاف"
    ],
    "answer": 2,
    "explanation": "الالتفاف في الاتجاه العمودي يحتاج حداً للارتفاع، وبدونه تكبر الحاوية مع المحتوى في عمود واحد."
  },
  {
    "id": "css-08-024",
    "topic": "Flexbox",
    "difficulty": "medium",
    "question": "غيّرنا order لعناصر قائمة تنقّل فانعكس شكلها. ما التحذير المتعلق بإمكانية الوصول؟",
    "options": [
      "يتغير ترتيب DOM تلقائياً مع order",
      "تتوقف الروابط عن العمل بلوحة المفاتيح",
      "يقرأ قارئ الشاشة العناصر مرتين",
      "يبقى ترتيب DOM والتنقل بلوحة المفاتيح وقارئ الشاشة على الأصل، فيختلف عن البصري"
    ],
    "answer": 3,
    "explanation": "order يغيّر الرسم فقط، واختلاف الترتيب البصري عن ترتيب المصدر يربك مستخدمي لوحة المفاتيح والتقنيات المساعدة."
  },
  {
    "id": "css-08-025",
    "topic": "Flexbox",
    "difficulty": "hard",
    "question": "طبّقنا float: left وvertical-align: middle على عنصر Flex item. ما أثرهما؟",
    "options": [
      "لا أثر؛ فعناصر Flex تُكتَّل وتتجاهل float وvertical-align",
      "يطفو العنصر داخل الحاوية ويُحاذى عمودياً",
      "يعمل float فقط ويُلغى vertical-align",
      "يعملان معاً لكن داخل سطر العنصر فقط"
    ],
    "answer": 0,
    "explanation": "أبناء حاوية Flex يخضعون لقواعد Flex وحدها، فلا تعويم ولا محاذاة inline تنطبق عليهم."
  },
  {
    "id": "css-08-026",
    "topic": "Flexbox",
    "difficulty": "hard",
    "question": "متى نستخدم align-items: baseline في صف فيه عناوين وأسعار بأحجام خط مختلفة؟",
    "options": [
      "عندما نريد توسيط العناصر عمودياً بدقة",
      "عندما نريد محاذاة خطوط أساس النصوص على مستوى واحد رغم اختلاف أحجامها",
      "عندما نريد تمديد العناصر لارتفاع الصف",
      "عندما نريد محاذاة الحواف السفلية للصناديق"
    ],
    "answer": 1,
    "explanation": "baseline تحاذي خط أساس أول سطر نصي في كل عنصر، وهي أدق من محاذاة الصناديق عند اختلاف أحجام الخط."
  },
  {
    "id": "css-08-027",
    "topic": "Flexbox",
    "difficulty": "hard",
    "question": "ما الفرق بين flex-basis: auto وflex-basis: content؟",
    "options": [
      "لا فرق بينهما إطلاقاً",
      "content تعني صفراً دائماً",
      "الأولى ترجع إلى width أو المحتوى، والثانية تحسب الحجم من المحتوى متجاهلة width",
      "auto تعني ملء الحاوية كاملة"
    ],
    "answer": 2,
    "explanation": "مع auto يُستخدم حجم العنصر المحدد إن وُجد، بينما content تفرض القياس على المحتوى نفسه."
  },
  {
    "id": "css-08-028",
    "topic": "Flexbox",
    "difficulty": "hard",
    "question": "ثلاثة أعمدة flex: 1 1 33.333% مع gap: 20px تفيض قليلاً عن الحاوية. ما التفسير والإصلاح؟",
    "code": ".col { flex: 1 1 33.333%; }\n.row { display: flex; gap: 20px; }",
    "options": [
      "النسب المئوية لا تعمل مع flex-basis",
      "الفجوات تُقتطع من الأسس تلقائياً والفيض من border فقط",
      "الإصلاح زيادة flex-grow إلى 2",
      "مجموع الأسس 100% ثم تُضاف فجوتان 40px، والإصلاح أساس calc((100% - 40px) / 3)"
    ],
    "answer": 3,
    "explanation": "gap مساحة إضافية فوق أسس العناصر، فيجب طرح مجموع الفجوات من الأساس النسبي حتى لا يتجاوز المجموع الحاوية."
  },
  {
    "id": "css-08-029",
    "topic": "Flexbox",
    "difficulty": "hard",
    "question": "عنصران flex-grow: 1 لكل منهما، لكن الأول بلغ max-width. ماذا يحدث للمساحة الحرة المتبقية؟",
    "options": [
      "تُعاد حصته الفائضة إلى الثاني فيأخذ أكثر مما كان سيأخذ",
      "تبقى مساحة فارغة في الحاوية",
      "يُجبر الأول على تجاوز max-width",
      "ينكمش الثاني تعويضاً"
    ],
    "answer": 0,
    "explanation": "عند تقييد عنصر بحد أقصى يُعاد توزيع المساحة الحرة على بقية العناصر القابلة للنمو."
  },
  {
    "id": "css-08-030",
    "topic": "Flexbox",
    "difficulty": "hard",
    "question": "ما الفرق بين display: flex وdisplay: inline-flex من الخارج؟",
    "options": [
      "الثانية تجعل الأبناء عناصر inline",
      "الأولى حاوية كتلية تمتد بعرض متاح، والثانية تجلس في السطر وتنكمش على محتواها",
      "الأولى للاتجاه الأفقي والثانية للعمودي",
      "لا فرق إلا في الاسم"
    ],
    "answer": 1,
    "explanation": "الفرق في نوع الصندوق الخارجي للحاوية نفسها، بينما ترتيب الأبناء الداخلي Flex في الحالتين."
  },
  {
    "id": "css-09-001",
    "topic": "Grid",
    "difficulty": "easy",
    "question": "ما أثر تطبيق display: grid على عنصر؟",
    "code": ".layout { display: grid; }",
    "options": [
      "يصبح كل عنصر في الصفحة grid item",
      "يصبح العنصر grid container وتصبح أبناؤه المباشرة grid items",
      "تتحول الأبناء إلى عناصر inline فقط",
      "يُلغى تدفق المستند بالكامل"
    ],
    "answer": 1,
    "explanation": "قيمة grid تنشئ سياق تخطيط شبكي على العنصر، وتشارك أبناؤه المباشرة بوصفها grid items."
  },
  {
    "id": "css-09-002",
    "topic": "Grid",
    "difficulty": "easy",
    "question": "في grid-template-columns: 1fr 2fr، كيف تُوزَّع المساحة الحرة؟",
    "code": ".layout { grid-template-columns: 1fr 2fr; }",
    "options": [
      "يحصل العمود الأول على ضعف الثاني",
      "يكون عرض العمودين ثابتاً عند 1px و2px",
      "تُوزَّع المساحة بالتساوي دائماً",
      "يحصل العمود الثاني على ضعف حصة العمود الأول من المساحة الحرة"
    ],
    "answer": 3,
    "explanation": "وحدة fr حصة نسبية؛ مجموع الحصص 3، فيأخذ الأول ثلث المساحة الحرة والثاني ثلثيها."
  },
  {
    "id": "css-09-003",
    "topic": "Grid",
    "difficulty": "easy",
    "question": "ماذا تعني gap: 16px 24px داخل Grid؟",
    "code": ".layout { display: grid; gap: 16px 24px; }",
    "options": [
      "فجوة الأعمدة 16px وفجوة الصفوف 24px",
      "هامش خارجي 16px وحشوة 24px",
      "فجوة الصفوف 16px وفجوة الأعمدة 24px",
      "عرض الحد 16px وارتفاعه 24px"
    ],
    "answer": 2,
    "explanation": "اختصار gap يكتب row-gap أولاً ثم column-gap."
  },
  {
    "id": "css-09-004",
    "topic": "Grid",
    "difficulty": "easy",
    "question": "ماذا يفعل grid-column: span 2 لعنصر شبكي؟",
    "code": ".item { grid-column: span 2; }",
    "options": [
      "يمتد العنصر عبر عمودين",
      "ينقل العنصر إلى العمود رقم 2 حصراً",
      "ينشئ عمودين جديدين في الشبكة",
      "يضاعف عرض الخط column line"
    ],
    "answer": 0,
    "explanation": "كلمة span تعني الامتداد عبر عدد محدد من المسارات tracks."
  },
  {
    "id": "css-09-005",
    "topic": "Grid",
    "difficulty": "easy",
    "question": "ما وظيفة justify-items: center في Grid؟",
    "code": ".layout { display: grid; justify-items: center; }",
    "options": [
      "توسيط الشبكة كلها داخل الصفحة",
      "توزيع الأعمدة بمسافات متساوية",
      "محاذاة كل grid item في منتصف خليته على المحور inline",
      "محاذاة النص داخل كل عنصر فقط"
    ],
    "answer": 2,
    "explanation": "justify-items تضبط محاذاة العناصر داخل مناطقها على محور inline، وهو الأفقي عادة في اتجاه LTR."
  },
  {
    "id": "css-09-006",
    "topic": "Grid",
    "difficulty": "easy",
    "question": "ماذا تعني align-items: end في Grid؟",
    "options": [
      "محاذاة العناصر عند نهاية خلاياها على المحور block",
      "محاذاة العناصر عند نهاية الصف الأخير دائماً",
      "إنهاء الشبكة بعد الصف الحالي",
      "محاذاة النص إلى اليمين"
    ],
    "answer": 0,
    "explanation": "align-items تعمل على المحور block، وقيمة end تضع العنصر عند نهاية منطقته على هذا المحور."
  },
  {
    "id": "css-09-007",
    "topic": "Grid",
    "difficulty": "easy",
    "question": "ما نتيجة grid-template-columns: repeat(3, 1fr)؟",
    "code": ".layout { grid-template-columns: repeat(3, 1fr); }",
    "options": [
      "عمود واحد يتكرر محتواه ثلاث مرات",
      "ثلاثة صفوف بارتفاع متساوٍ",
      "ثلاثة أعمدة عرض كل منها 1px",
      "ثلاثة أعمدة متساوية الحصص من المساحة الحرة"
    ],
    "answer": 3,
    "explanation": "دالة repeat تكرر تعريف المسار، وهنا تنشئ ثلاثة أعمدة كل منها 1fr."
  },
  {
    "id": "css-09-008",
    "topic": "Grid",
    "difficulty": "easy",
    "question": "في grid-template-rows: 80px auto، ما ارتفاع الصف الثاني؟",
    "options": [
      "80px دائماً مثل الصف الأول",
      "يُحدَّد تلقائياً بحسب محتواه وقيود التخطيط",
      "صفر دائماً",
      "ارتفاع نافذة العرض كاملاً"
    ],
    "answer": 1,
    "explanation": "قيمة auto في مسار الصف تجعل حجمه يعتمد على المحتوى ضمن قواعد Grid."
  },
  {
    "id": "css-09-009",
    "topic": "Grid",
    "difficulty": "easy",
    "question": "ما المقصود بوحدة fr في Grid؟",
    "options": [
      "حصة من المساحة الحرة المتبقية بعد المسارات الثابتة والفجوات",
      "نسبة مئوية ثابتة من عرض الشاشة",
      "وحدة لقياس حجم الخط",
      "عدد البكسلات في كل عمود"
    ],
    "answer": 0,
    "explanation": "تُحسب fr من المساحة الحرة داخل grid container بعد خصم الأحجام غير المرنة والفجوات."
  },
  {
    "id": "css-09-010",
    "topic": "Grid",
    "difficulty": "easy",
    "question": "ما السلوك الافتراضي لمواضع العناصر غير المُسندة صراحة في Grid؟",
    "options": [
      "تتراكب كلها في الخلية الأولى",
      "تُوضع في أعمدة جديدة فقط",
      "تُوضع تلقائياً على امتداد الصفوف ثم تنتقل إلى الصف التالي",
      "تختفي حتى تُسند لها منطقة"
    ],
    "answer": 2,
    "explanation": "القيمة الافتراضية grid-auto-flow: row تملأ الصفوف أولاً وفق خوارزمية auto-placement."
  },
  {
    "id": "css-09-011",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "ماذا يعني minmax(180px, 1fr) لعمود؟",
    "code": ".layout { grid-template-columns: minmax(180px, 1fr); }",
    "options": [
      "عرض العمود ثابت بين 180px و1px",
      "لا يقل عرض العمود عن 180px ويمكنه النمو بحصة مرنة",
      "الحد الأقصى 180px والحد الأدنى 1fr",
      "يتغير العرض عشوائياً ضمن النطاق"
    ],
    "answer": 1,
    "explanation": "minmax تحدد حداً أدنى وحداً أقصى لحجم المسار؛ هنا الأدنى 180px والأقصى حصة مرنة."
  },
  {
    "id": "css-09-012",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "ما الفرق بين auto-fit وauto-fill عند وجود عناصر أقل من المسارات الممكنة؟",
    "code": ".layout { grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); }",
    "options": [
      "auto-fill يطوي المسارات الفارغة، بينما auto-fit يُبقيها",
      "لا فرق بينهما إطلاقاً",
      "auto-fit يمنع التفاف العناصر إلى صف جديد",
      "auto-fit يطوي المسارات الفارغة، بينما auto-fill يُبقيها محسوبة"
    ],
    "answer": 3,
    "explanation": "مع auto-fit تنهار tracks الفارغة إلى صفر فتتمدد العناصر الموجودة، أما auto-fill فيحتفظ بالمسارات الفارغة."
  },
  {
    "id": "css-09-013",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "في grid-template-areas، ماذا تمثل النقطة . ؟",
    "code": ".layout { grid-template-areas: \"nav .\" \"nav main\"; }",
    "options": [
      "منطقة اسمها dot",
      "عنصراً مخفياً",
      "فجوة مقدارها 1fr",
      "خلية فارغة لا تنتمي إلى منطقة مسماة"
    ],
    "answer": 3,
    "explanation": "النقطة في قالب المناطق تعرّف خلية شبكية فارغة بلا اسم."
  },
  {
    "id": "css-09-014",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "عنصر له grid-column: 2 / 4؛ عبر كم عموداً يمتد؟",
    "code": ".item { grid-column: 2 / 4; }",
    "options": [
      "أربعة أعمدة",
      "عمودين، من الخط 2 إلى الخط 4",
      "عموداً واحداً هو العمود الثاني",
      "ستة أعمدة"
    ],
    "answer": 1,
    "explanation": "أرقام grid-column تشير إلى خطوط الشبكة لا الأعمدة؛ المسافة من الخط 2 إلى 4 تساوي عمودين."
  },
  {
    "id": "css-09-015",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "ماذا تعني grid-row: 1 / -1؟",
    "options": [
      "يمتد العنصر من أول خط صف إلى آخر خط صف في الشبكة الصريحة",
      "يمتد صفاً واحداً إلى الأعلى",
      "يبدأ من الصف الأخير وينتهي عند الأول",
      "يُحذف العنصر من الشبكة"
    ],
    "answer": 0,
    "explanation": "الأرقام السالبة تُعد من نهاية الشبكة الصريحة، و-1 هو آخر خط."
  },
  {
    "id": "css-09-016",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "في place-items: center start، ما ترتيب القيمتين؟",
    "options": [
      "الأولى justify-items والثانية align-items",
      "الأولى للصفوف والثانية لحجم الخط",
      "الأولى align-items والثانية justify-items",
      "كلتاهما تضبطان align-content"
    ],
    "answer": 2,
    "explanation": "اختصار place-items يكتب align-items ثم justify-items."
  },
  {
    "id": "css-09-017",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "متى يظهر أثر justify-content: space-between في Grid؟",
    "options": [
      "عند محاذاة النص داخل الخلايا",
      "عند وجود مساحة حرة زائدة على المحور inline تُوزَّع بين مسارات الأعمدة",
      "عندما تكون الأعمدة كلها 1fr ولا مساحة حرة متبقية",
      "عند إخفاء الفجوات بين الصفوف"
    ],
    "answer": 1,
    "explanation": "justify-content توزع مسارات الأعمدة كمجموعة عندما لا تملأ الحاوية على المحور inline."
  },
  {
    "id": "css-09-018",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "ما الفرق الجوهري بين align-content وalign-items؟",
    "options": [
      "align-content تحاذي النص، وalign-items توزع الصفوف",
      "هما اسمان للخاصية نفسها",
      "align-items تعمل فقط خارج Grid",
      "align-content توزع مسارات الصفوف كمجموعة، وalign-items تحاذي العناصر داخل خلاياها"
    ],
    "answer": 3,
    "explanation": "الأولى تتعامل مع tracks على المحور block، والثانية مع كل item داخل منطقته."
  },
  {
    "id": "css-09-019",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "ما أثر إضافة dense إلى grid-auto-flow؟",
    "code": ".layout { grid-auto-flow: row dense; }",
    "options": [
      "تمنع أي فراغات بتصغير العناصر تلقائياً",
      "ترتب العناصر أبجدياً",
      "تحاول الخوارزمية ملء الفراغات السابقة بعناصر لاحقة مناسبة، وقد يتغير الترتيب البصري",
      "تلغي الحاجة إلى تعريف الأعمدة"
    ],
    "answer": 2,
    "explanation": "وضع dense يعيد البحث عن ثقوب سابقة عند وضع كل عنصر، ما قد يقدّم عنصراً لاحقاً بصرياً."
  },
  {
    "id": "css-09-020",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "ما وظيفة grid-auto-rows: 120px؟",
    "options": [
      "تحديد ارتفاع الصفوف الضمنية implicit rows المنشأة تلقائياً بـ120px",
      "تحديد ارتفاع كل الصفوف الصريحة فقط",
      "إضافة 120px إلى ارتفاع الحاوية",
      "تكرار الصف الأول 120 مرة"
    ],
    "answer": 0,
    "explanation": "عند إنشاء صفوف خارج الشبكة الصريحة، يضبط grid-auto-rows حجمها."
  },
  {
    "id": "css-09-021",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "كيف يمكن محاذاة عنصر واحد عمودياً بشكل مختلف عن بقية عناصر Grid؟",
    "code": ".item { align-self: center; }",
    "options": [
      "استخدام align-content على العنصر نفسه",
      "تغيير grid-template-rows للعنصر",
      "استخدام align-self على العنصر نفسه لتجاوز align-items",
      "استخدام text-align على الحاوية"
    ],
    "answer": 2,
    "explanation": "align-self تضبط محاذاة grid item بعينه على المحور block وتتجاوز قيمة الحاوية."
  },
  {
    "id": "css-09-022",
    "topic": "Grid",
    "difficulty": "medium",
    "question": "ماذا يعني عمود بعرض max-content؟",
    "code": ".layout { grid-template-columns: max-content 1fr; }",
    "options": [
      "يتسع العمود لأكبر محتوى مفضل دون التفاف غير ضروري",
      "يتسع لأصغر كلمة فقط",
      "يأخذ أكبر عرض ممكن في الشاشة دائماً",
      "يُحسب من ارتفاع الحاوية"
    ],
    "answer": 0,
    "explanation": "max-content هو الحجم المفضل للمحتوى إذا لم يُجبر على الالتفاف."
  },
  {
    "id": "css-09-023",
    "topic": "Grid",
    "difficulty": "hard",
    "question": "حاوية عرضها 1000px بلا padding، وفيها repeat(auto-fit, minmax(200px, 1fr)) وgap: 20px. ما أكبر عدد أعمدة يمكن أن يتسع في صف؟",
    "code": ".layout { width: 1000px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; }",
    "options": [
      "5 أعمدة",
      "3 أعمدة",
      "6 أعمدة",
      "4 أعمدة"
    ],
    "answer": 3,
    "explanation": "أربعة أعمدة تحتاج 4×200 + 3×20 = 860px، بينما خمسة تحتاج 5×200 + 4×20 = 1080px فتتجاوز العرض."
  },
  {
    "id": "css-09-024",
    "topic": "Grid",
    "difficulty": "hard",
    "question": "في التعريف التالي، ما المنطقة التي يشغلها العنصر؟",
    "code": ".layout { grid-template-columns: [nav-start] 240px [nav-end content-start] 1fr [content-end]; }\n.item { grid-column: nav-start / content-end; }",
    "options": [
      "يشغل عمود المحتوى فقط",
      "يمتد من بداية عمود التنقل إلى نهاية عمود المحتوى، أي عبر العمودين",
      "يشغل عمود التنقل فقط",
      "يُنشئ عموداً ثالثاً بينهما"
    ],
    "answer": 1,
    "explanation": "الخطوط المسماة تحدد البداية nav-start والنهاية content-end، فيغطي الامتداد المسارين بينهما."
  },
  {
    "id": "css-09-025",
    "topic": "Grid",
    "difficulty": "hard",
    "question": "عنصران في خلية Grid نفسها دون z-index؛ أيهما يظهر فوق الآخر عادة؟",
    "options": [
      "العنصر اللاحق في ترتيب DOM",
      "العنصر الأكبر حجماً دائماً",
      "العنصر الأول في DOM دائماً",
      "لا يمكن تراكبهما في Grid"
    ],
    "answer": 0,
    "explanation": "عند تساوي مستوى التراكب، يُرسم العنصر اللاحق في ترتيب المستند فوق السابق."
  },
  {
    "id": "css-09-026",
    "topic": "Grid",
    "difficulty": "hard",
    "question": "في اختصار grid-template التالي، ماذا يمثل الجزء بعد الشرطة المائلة؟",
    "code": ".layout { grid-template: \"head head\" 60px \"side main\" 1fr / 200px 1fr; }",
    "options": [
      "ارتفاعا الصفين",
      "أسماء المنطقتين في الصف الثاني",
      "عرضا العمودين: 200px ثم 1fr",
      "قيمتا gap"
    ],
    "answer": 2,
    "explanation": "في اختصار grid-template تأتي المناطق وارتفاعات الصفوف أولاً، ثم بعد / تأتي عروض الأعمدة."
  },
  {
    "id": "css-09-027",
    "topic": "Grid",
    "difficulty": "hard",
    "question": "ماذا تفعل grid-auto-flow: column dense عند وضع عناصر بأحجام مختلفة؟",
    "options": [
      "تملأ الصفوف أولاً وتمنع التراكب",
      "تملأ الأعمدة أولاً مع محاولة سد الفراغات السابقة بعناصر لاحقة مناسبة",
      "تحول كل العناصر إلى عمود واحد ثابت العرض",
      "ترتب العناصر بحسب الحجم تنازلياً"
    ],
    "answer": 1,
    "explanation": "column يجعل التدفق على امتداد الأعمدة، وdense يضيف بحثاً رجعياً عن الفراغات."
  },
  {
    "id": "css-09-028",
    "topic": "Grid",
    "difficulty": "hard",
    "question": "ماذا يعني مسار بعرض fit-content(260px)؟",
    "code": ".layout { grid-template-columns: fit-content(260px) 1fr; }",
    "options": [
      "عرضه ثابت 260px دائماً",
      "لا يقل عرضه عن 260px أبداً",
      "يأخذ 260px من ارتفاع الحاوية",
      "ينمو المسار مع محتواه حتى حد 260px تقريباً، دون تجاوز حاجة المحتوى القصوى"
    ],
    "answer": 3,
    "explanation": "fit-content تجعل حجم المسار مرتبطاً بالمحتوى مع سقف هو القيمة المعطاة."
  },
  {
    "id": "css-09-029",
    "topic": "Grid",
    "difficulty": "hard",
    "question": "لماذا قد تتجاوز شبكة grid-template-columns: 50% 50% مع gap: 20px عرض حاويتها؟",
    "options": [
      "لأن النسب المئوية تُحسب من الارتفاع",
      "لأن gap تُلغي النسب المئوية",
      "لأن 50% تعني 50px",
      "لأن العمودين يأخذان 100% من العرض ثم تُضاف الفجوة فوق ذلك"
    ],
    "answer": 3,
    "explanation": "النسبتان تستهلكان عرض الحاوية كاملاً، والفجوة مساحة إضافية فتحدث زيادة بمقدارها."
  },
  {
    "id": "css-09-030",
    "topic": "Grid",
    "difficulty": "hard",
    "question": "ابن مباشر لحاوية Grid له position: absolute وgrid-area محددة؛ ما كتلة الاحتواء containing block له؟",
    "options": [
      "نافذة العرض دائماً",
      "منطقة Grid المحددة له تعمل كتلة احتواء لموضعه",
      "أقرب عنصر أب له transform فقط",
      "لا توجد له كتلة احتواء"
    ],
    "answer": 1,
    "explanation": "عند إسناد منطقة شبكية لعنصر مطلق الموضع داخل grid container، تُستخدم تلك المنطقة مرجعاً لموضعه وحجمه."
  },
  {
    "id": "css-10-001",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "ما فائدة كتابة عدة خطوط في font-family؟",
    "code": "body { font-family: \"Cairo\", Arial, sans-serif; }",
    "options": [
      "توفير بدائل fallback إذا لم يتوفر الخط الأول",
      "دمج الخطوط الثلاثة في خط واحد",
      "تطبيق خط مختلف على كل حرف",
      "تحميل الخطوط من الإنترنت تلقائياً"
    ],
    "answer": 0,
    "explanation": "يجرّب المتصفح الخطوط بالترتيب ويستخدم أول خط متاح، وتنتهي القائمة عادة بعائلة عامة."
  },
  {
    "id": "css-10-002",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "على ماذا تعتمد وحدة rem في font-size؟",
    "options": [
      "حجم خط العنصر الأب المباشر",
      "عرض نافذة العرض",
      "حجم خط العنصر الجذر root element",
      "حجم خط العنصر نفسه قبل التغيير"
    ],
    "answer": 2,
    "explanation": "rem نسبة إلى font-size للعنصر الجذر، غالباً html."
  },
  {
    "id": "css-10-003",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "ماذا تعني font-weight: 700 عادة؟",
    "options": [
      "حجم خط مقداره 700px",
      "وزن خط عريض يقابل bold في الخطوط الشائعة",
      "700 حرف في السطر",
      "تباعد أحرف مقداره 700"
    ],
    "answer": 1,
    "explanation": "الأوزان الرقمية من 100 إلى 900، و700 يقابل عادة الوزن العريض."
  },
  {
    "id": "css-10-004",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "لماذا يُفضَّل غالباً line-height بلا وحدة مثل 1.5؟",
    "options": [
      "لأنه يثبت الارتفاع عند 1.5px",
      "لأنه يلغي تباعد الأسطر",
      "لأنه يعمل فقط مع العناوين",
      "لأنه يرث كمعامل يُضرب في حجم خط كل عنصر"
    ],
    "answer": 3,
    "explanation": "القيمة العددية ترث كعامل، فيتكيف ارتفاع السطر مع أحجام خطوط الأبناء المختلفة."
  },
  {
    "id": "css-10-005",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "ماذا تفعل text-align: center؟",
    "code": "h1 { text-align: center; }",
    "options": [
      "توسّط العنصر الكتلي نفسه بهوامش تلقائية",
      "توسّط العنصر عمودياً في الصفحة",
      "تحاذي المحتوى inline داخل كتلته في المنتصف",
      "تغيّر اتجاه النص إلى اليمين"
    ],
    "answer": 2,
    "explanation": "text-align تضبط محاذاة المحتوى داخل العنصر، لا موضع العنصر نفسه."
  },
  {
    "id": "css-10-006",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "كيف تُزال الخطوط السفلية الافتراضية من الروابط؟",
    "code": "a { text-decoration: none; }",
    "options": [
      "بتعيين text-decoration: none على الروابط",
      "بتعيين border: none فقط",
      "بتعيين font-style: none",
      "بتعيين text-transform: none"
    ],
    "answer": 0,
    "explanation": "زخرفة الرابط الافتراضية underline تأتي من text-decoration."
  },
  {
    "id": "css-10-007",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "ما وظيفة letter-spacing؟",
    "options": [
      "التحكم في المسافة بين الكلمات فقط",
      "التحكم في ارتفاع السطر",
      "التحكم في المسافة الإضافية بين الأحرف",
      "تغيير وزن الخط"
    ],
    "answer": 2,
    "explanation": "letter-spacing تضيف تباعداً بين حروف النص، وقد تكون قيمتها سالبة أيضاً."
  },
  {
    "id": "css-10-008",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "ماذا تفعل text-transform: uppercase؟",
    "options": [
      "تعرض النص بأحرف كبيرة دون تغيير النص الأصلي في DOM",
      "تحذف الأحرف الصغيرة",
      "تحول النص إلى عنوان رئيسي",
      "تزيد حجم الخط تلقائياً"
    ],
    "answer": 0,
    "explanation": "التحويل بصري عند العرض؛ محتوى المستند يبقى كما هو."
  },
  {
    "id": "css-10-009",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "ماذا تعني font-style: italic؟",
    "options": [
      "جعل الخط عريضاً",
      "تسطير النص",
      "عكس اتجاه النص",
      "استخدام الشكل المائل italic من الخط إن توفر"
    ],
    "answer": 3,
    "explanation": "font-style تختار نمط الخط المائل أو المائل اصطناعياً oblique أو العادي."
  },
  {
    "id": "css-10-010",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "ما الخاصية التي تحدد لون النص؟",
    "options": [
      "font-color",
      "color",
      "text-color",
      "foreground"
    ],
    "answer": 1,
    "explanation": "خاصية color تحدد لون مقدمة النص وبعض الزخارف المرتبطة به."
  },
  {
    "id": "css-10-011",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "في اختصار font، ما العنصران الإلزاميان؟",
    "code": "p { font: italic 700 18px/1.5 Arial, sans-serif; }",
    "options": [
      "حجم الخط font-size وعائلة الخط font-family",
      "اللون وحجم الخط",
      "الوزن واللون",
      "ارتفاع السطر واللون"
    ],
    "answer": 0,
    "explanation": "اختصار font يتطلب على الأقل font-size وfont-family، وما عداهما اختياري."
  },
  {
    "id": "css-10-012",
    "topic": "Typography and text styling",
    "difficulty": "easy",
    "question": "ماذا تفعل white-space: nowrap؟",
    "options": [
      "تحذف كل المسافات من النص",
      "تجعل النص عمودياً",
      "تمنع التفاف النص إلى سطر جديد عند المسافات",
      "تخفي النص الزائد تلقائياً"
    ],
    "answer": 2,
    "explanation": "nowrap تبقي النص على سطر واحد، وقد يفيض عن حاويته إن لم يُعالج الفائض."
  },
  {
    "id": "css-10-013",
    "topic": "Typography and text styling",
    "difficulty": "medium",
    "question": "عنصر أب font-size: 20px وابنه font-size: 1.5em وحفيده font-size: 1.5em؛ ما حجم خط الحفيد؟",
    "code": ".parent { font-size: 20px; }\n.child { font-size: 1.5em; }\n.grandchild { font-size: 1.5em; }",
    "options": [
      "30px لأن em تعتمد على الجذر",
      "45px لأن em تتراكم عبر الأجيال",
      "22.5px",
      "20px"
    ],
    "answer": 1,
    "explanation": "الابن 30px، والحفيد 1.5 من حجم أبيه المباشر فيساوي 45px؛ هذا هو تراكم em."
  },
  {
    "id": "css-10-014",
    "topic": "Typography and text styling",
    "difficulty": "medium",
    "question": "ما الشروط الشائعة لعمل text-overflow: ellipsis على سطر واحد؟",
    "code": ".title { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
    "options": [
      "تعيين اللون وحجم الخط فقط",
      "استخدام text-align: center فقط",
      "إضافة border إلى العنصر",
      "منع الالتفاف وإخفاء الفائض overflow ثم تعيين ellipsis"
    ],
    "answer": 3,
    "explanation": "علامة الحذف تظهر عندما يفيض نص غير ملتفت ويُخفى الفائض عن صندوق العنصر."
  },
  {
    "id": "css-10-015",
    "topic": "Typography and text styling",
    "difficulty": "medium",
    "question": "ما الفرق العملي بين overflow-wrap: break-word وword-break: break-all؟",
    "options": [
      "هما متطابقان تماماً",
      "break-word يمنع كسر الكلمات نهائياً",
      "break-all يعمل فقط على الصور",
      "break-all يكسر الكلمات بسهولة أكبر حتى دون ضرورة قصوى، بينما break-word يكسر عند الحاجة لمنع الفائض"
    ],
    "answer": 3,
    "explanation": "word-break: break-all يسمح بالكسر بين أي حرفين تقريباً، أما overflow-wrap فيتدخل عند خطر الفائض."
  },
  {
    "id": "css-10-016",
    "topic": "Typography and text styling",
    "difficulty": "medium",
    "question": "أين تعمل vertical-align: middle بصورة أساسية؟",
    "options": [
      "لتوسيط أي عنصر block داخل أبيه",
      "مع العناصر inline وinline-block وخلايا الجدول، لا لتوسيط أبناء block عامة",
      "لضبط هوامش الصفحة",
      "لترتيب عناصر Grid"
    ],
    "answer": 1,
    "explanation": "vertical-align تضبط محاذاة صندوق inline أو خلية جدول بالنسبة إلى السطر أو الخلية."
  },
  {
    "id": "css-10-017",
    "topic": "Typography and text styling",
    "difficulty": "medium",
    "question": "ماذا تفعل text-indent: 2em؟",
    "options": [
      "تزيح بداية السطر الأول من الفقرة بمقدار 2em",
      "تزيح كل أسطر الفقرة",
      "تضيف مسافة بعد الفقرة",
      "تكبر الحرف الأول"
    ],
    "answer": 0,
    "explanation": "text-indent تؤثر في السطر الأول من كتلة النص."
  },
  {
    "id": "css-10-018",
    "topic": "Typography and text styling",
    "difficulty": "medium",
    "question": "ما فائدة font-variant-numeric: tabular-nums في جداول الأرقام؟",
    "options": [
      "تحول الأرقام إلى كلمات",
      "تخفي الأصفار",
      "تجعل الأرقام متساوية العرض فتصطف الأعمدة بثبات",
      "تكبر الأرقام تلقائياً"
    ],
    "answer": 2,
    "explanation": "الأرقام الجدولية tabular لها عرض موحد، ما يمنع اهتزاز الأعمدة عند تغير القيم."
  },
  {
    "id": "css-10-019",
    "topic": "Typography and text styling",
    "difficulty": "medium",
    "question": "لماذا تُفضَّل text-align: start على left في واجهة تدعم العربية والإنجليزية؟",
    "code": ".text { text-align: start; }",
    "options": [
      "لأن start توسّط النص دائماً",
      "لأن start تتبع اتجاه النص direction فتكون يميناً في RTL ويساراً في LTR",
      "لأن left لا تعمل في المتصفحات الحديثة",
      "لأن start تغيّر لغة الصفحة"
    ],
    "answer": 1,
    "explanation": "القيم المنطقية start وend تتكيف مع اتجاه الكتابة بدل تثبيت جهة فيزيائية."
  },
  {
    "id": "css-10-020",
    "topic": "Typography and text styling",
    "difficulty": "hard",
    "question": "ماذا تعني وحدة ch في max-width: 65ch لنص؟",
    "options": [
      "65 حرفاً مضموناً في كل سطر مهما كان الخط",
      "65% من عرض الحاوية",
      "65px",
      "عرض يقارب 65 ضعف عرض الحرف 0 في خط العنصر"
    ],
    "answer": 3,
    "explanation": "ch مبنية على مقياس الحرف صفر في الخط المستخدم، لذا هي تقدير لطول السطر لا عدد حروف مضمون."
  },
  {
    "id": "css-10-021",
    "topic": "Typography and text styling",
    "difficulty": "hard",
    "question": "في @font-face، ماذا تعني font-display: swap؟",
    "code": "@font-face { font-family: \"Cairo\"; src: url(cairo.woff2); font-display: swap; }",
    "options": [
      "إخفاء النص حتى يكتمل تحميل الخط دائماً",
      "منع تحميل الخط نهائياً",
      "عرض خط بديل فوراً ثم استبداله بالخط المحمّل عند جاهزيته",
      "تبديل الخط عند كل تمرير"
    ],
    "answer": 2,
    "explanation": "swap تقلل زمن النص غير المرئي بعرض fallback ثم التبديل عند وصول الخط."
  },
  {
    "id": "css-10-022",
    "topic": "Typography and text styling",
    "difficulty": "hard",
    "question": "ما أثر font-size: clamp(1rem, 2.5vw, 2rem)؟",
    "options": [
      "حجم خط سائل يتناسب مع عرض الشاشة محصوراً بين 1rem و2rem",
      "حجم ثابت 2.5vw دائماً",
      "حجم يتناقص كلما اتسعت الشاشة",
      "ثلاثة أحجام لثلاثة عناصر"
    ],
    "answer": 0,
    "explanation": "clamp تأخذ حداً أدنى وقيمة مفضلة وحداً أقصى، فتتدرج القيمة ضمن النطاق."
  },
  {
    "id": "css-11-001",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "ما الخاصية التي تحدد لون خلفية عنصر؟",
    "options": [
      "color",
      "border-color",
      "background-color",
      "fill"
    ],
    "answer": 2,
    "explanation": "background-color تملأ منطقة خلفية العنصر باللون المحدد."
  },
  {
    "id": "css-11-002",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "كيف تُعيَّن صورة خلفية لعنصر؟",
    "code": ".hero { background-image: url(\"hero.jpg\"); }",
    "options": [
      "باستخدام background-image مع url()",
      "باستخدام src داخل CSS",
      "باستخدام background-src",
      "باستخدام image-source فقط"
    ],
    "answer": 0,
    "explanation": "background-image تقبل url() أو تدرجات gradients بوصفها صور خلفية."
  },
  {
    "id": "css-11-003",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "ماذا تفعل background-repeat: no-repeat؟",
    "options": [
      "تمنع تحميل الصورة",
      "تكرر الصورة أفقياً فقط",
      "تخفي الخلفية عند التمرير",
      "تعرض صورة الخلفية مرة واحدة دون تكرار"
    ],
    "answer": 3,
    "explanation": "القيمة الافتراضية repeat تكرر الصورة لملء المنطقة، وno-repeat توقف التكرار."
  },
  {
    "id": "css-11-004",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "ماذا تعني background-position: center؟",
    "options": [
      "توسيط العنصر نفسه في الصفحة",
      "وضع صورة الخلفية في منتصف منطقة الخلفية أفقياً وعمودياً",
      "تكرار الصورة من المنتصف",
      "قص الصورة إلى دائرة"
    ],
    "answer": 1,
    "explanation": "background-position تحدد موضع طبقة الخلفية داخل منطقتها."
  },
  {
    "id": "css-11-005",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "ماذا تفعل background-size: cover؟",
    "options": [
      "تكبّر الصورة أو تصغّرها لتغطي المنطقة كاملة مع احتمال قص أجزاء منها",
      "تعرض الصورة كاملة دائماً دون قص",
      "تثبت حجم الصورة الأصلي",
      "تكرر الصورة حتى تمتلئ المنطقة"
    ],
    "answer": 0,
    "explanation": "cover يحافظ على نسبة الأبعاد ويغطي الصندوق كاملاً، فيُقص الفائض."
  },
  {
    "id": "css-11-006",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "ماذا تعني background-size: auto؟",
    "options": [
      "ملء المنطقة كاملة دائماً",
      "إخفاء الصورة",
      "استخدام الحجم الطبيعي للصورة أو حسابه من نسبة أبعادها",
      "جعل الصورة بعرض الشاشة"
    ],
    "answer": 2,
    "explanation": "auto يبقي البعد على حجمه الطبيعي ما لم يُستنتج من البعد الآخر ونسبة الأبعاد."
  },
  {
    "id": "css-11-007",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "في border: 2px solid red، ما ترتيب القيم؟",
    "options": [
      "اللون ثم العرض ثم النمط",
      "العرض ثم النمط ثم اللون",
      "النمط ثم اللون ثم العرض",
      "العرض ثم اللون ثم النمط"
    ],
    "answer": 1,
    "explanation": "اختصار border يكتب border-width ثم border-style ثم border-color، وإن أمكن تبديل ترتيبها فهذا هو الشكل المعتاد."
  },
  {
    "id": "css-11-008",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "كيف يتحول عنصر مربع الأبعاد إلى دائرة باستخدام border-radius؟",
    "code": ".avatar { width: 80px; height: 80px; border-radius: 50%; }",
    "options": [
      "بتعيين border-radius: 5px فقط",
      "بتعيين outline: circle",
      "بتعيين background-size: cover فقط",
      "بتعيين border-radius: 50% مع تساوي العرض والارتفاع"
    ],
    "answer": 3,
    "explanation": "نصف قطر 50% على مربع يجعل الزوايا تلتقي في شكل دائري؛ على مستطيل يعطي شكلاً بيضاوياً."
  },
  {
    "id": "css-11-009",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "في box-shadow: 4px 6px 12px gray، ماذا تمثل القيم الثلاث الأولى؟",
    "options": [
      "التمويه، الانتشار، ثم الإزاحة",
      "العرض، الارتفاع، ثم اللون",
      "الزاوية، المسافة، ثم الشفافية",
      "إزاحة أفقية، إزاحة عمودية، ثم مقدار التمويه blur"
    ],
    "answer": 3,
    "explanation": "ترتيب box-shadow الأساسي: offset-x ثم offset-y ثم blur-radius ثم اللون."
  },
  {
    "id": "css-11-010",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين outline وborder من حيث التخطيط؟",
    "code": "button:focus { outline: 2px solid blue; }",
    "options": [
      "outline يزيد عرض العنصر دائماً",
      "outline لا يشغل مساحة في التخطيط ولا يغيّر حجم العنصر",
      "border لا يُرسم حول العنصر",
      "لا فرق بينهما"
    ],
    "answer": 1,
    "explanation": "الحد border جزء من صندوق العنصر، أما outline فيُرسم خارجه دون التأثير في التخطيط."
  },
  {
    "id": "css-11-011",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "ماذا يعني border-style: dashed؟",
    "options": [
      "حد مكوّن من شرطات متقطعة",
      "حد مزدوج الخطوط",
      "حد منقّط بنقاط دائرية",
      "بلا حد"
    ],
    "answer": 0,
    "explanation": "dashed نمط حد متقطع بشرطات، ويختلف عن dotted المنقّط وdouble المزدوج."
  },
  {
    "id": "css-11-012",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "easy",
    "question": "ماذا يرسم background: linear-gradient(to right, red, blue)؟",
    "options": [
      "تدرجاً دائرياً من المنتصف",
      "خطاً أحمر وآخر أزرق منفصلين",
      "تدرجاً خطياً من الأحمر يساراً إلى الأزرق يميناً",
      "صورة خلفية مكررة"
    ],
    "answer": 2,
    "explanation": "linear-gradient ينتقل بين الألوان على خط مستقيم بالاتجاه المحدد."
  },
  {
    "id": "css-11-013",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "medium",
    "question": "عند تعدد طبقات background-image مفصولة بفواصل، أي طبقة تظهر في الأعلى؟",
    "code": ".card { background-image: url(icon.png), linear-gradient(red, blue); }",
    "options": [
      "الطبقة الأخيرة المكتوبة",
      "الطبقة الأولى المكتوبة",
      "الطبقة الأكبر حجماً",
      "الطبقة ذات الشفافية الأقل"
    ],
    "answer": 1,
    "explanation": "طبقات الخلفية تُرسم بترتيب عكسي للكتابة بصرياً: الأولى في المقدمة والأخيرة في الخلف."
  },
  {
    "id": "css-11-014",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "medium",
    "question": "لماذا تجعل background-position: 100% 0% الحافة اليمنى للصورة ملاصقة للحافة اليمنى للحاوية؟",
    "options": [
      "لأن 100% تعني إزاحة الصورة بعرضها كاملاً خارج الحاوية",
      "لأن النسب تُحسب من حجم الشاشة",
      "لأن الصورة تُمدد إلى 100%",
      "لأن النسبة تحاذي النقطة النسبية نفسها من الصورة مع النقطة المقابلة من الحاوية"
    ],
    "answer": 3,
    "explanation": "نسب background-position تحاذي نقطة من الصورة مع النقطة النسبية ذاتها من منطقة الخلفية."
  },
  {
    "id": "css-11-015",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "medium",
    "question": "ماذا يحدث عند background-size: 100% 100% لصورة نسبتها مختلفة عن الحاوية؟",
    "options": [
      "تحافظ الصورة على نسبتها وتُقص",
      "تتكرر الصورة حتى تمتلئ الحاوية",
      "تتمدد الصورة لملء البعدين وقد تتشوه نسبة أبعادها",
      "تختفي الصورة"
    ],
    "answer": 2,
    "explanation": "تحديد البعدين صراحة يجبر الصورة على مقاس الحاوية دون الحفاظ على النسبة."
  },
  {
    "id": "css-11-016",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "medium",
    "question": "ماذا تضيف كلمة inset إلى box-shadow؟",
    "code": ".panel { box-shadow: inset 0 2px 6px rgba(0,0,0,.25); }",
    "options": [
      "تجعل الظل داخلياً داخل صندوق العنصر",
      "تجعل الظل خارجياً أكبر",
      "تلغي تمويه الظل",
      "تحول الظل إلى حد"
    ],
    "answer": 0,
    "explanation": "inset ترسم الظل داخل حدود العنصر بدل خارجه، وتفيد في إيحاء العمق الداخلي."
  },
  {
    "id": "css-11-017",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "medium",
    "question": "ما وظيفة outline-offset؟",
    "code": "button:focus { outline: 2px solid blue; outline-offset: 3px; }",
    "options": [
      "تحديد سماكة outline",
      "تحديد لون outline",
      "تحديد المسافة بين outline وحافة العنصر",
      "إبعاد العنصر عن جيرانه في التخطيط"
    ],
    "answer": 2,
    "explanation": "outline-offset يزيح خط الإطار الخارجي عن حافة border دون التأثير في التخطيط."
  },
  {
    "id": "css-11-018",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "medium",
    "question": "في border-radius: 40px / 20px، ماذا تعني القيمتان؟",
    "options": [
      "نصف قطر أفقي 40px ونصف قطر عمودي 20px لزوايا بيضاوية",
      "قيمة للزوايا العلوية وأخرى للسفلية",
      "عرض الحد وارتفاعه",
      "قيمة قبل التمرير وأخرى بعده"
    ],
    "answer": 0,
    "explanation": "الشرطة المائلة في border-radius تفصل أنصاف الأقطار الأفقية عن العمودية."
  },
  {
    "id": "css-11-019",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "medium",
    "question": "ما الفرق بين background-repeat: space وround؟",
    "options": [
      "space يكرر عمودياً وround أفقياً",
      "round يمنع التكرار وspace يخفي الصورة",
      "لا فرق بينهما",
      "space يوزع فراغات بين النسخ دون تغيير حجمها، وround يغيّر حجم النسخ لتتسع بعدد صحيح"
    ],
    "answer": 3,
    "explanation": "space يباعد النسخ بفراغات متساوية، بينما round يعيد تحجيمها لتناسب المنطقة دون قص."
  },
  {
    "id": "css-11-020",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "medium",
    "question": "ما الخاصية التي تدوّر الزاوية العلوية اليسرى فقط؟",
    "options": [
      "border-radius-left-top",
      "border-top-left-radius",
      "corner-top-left",
      "outline-top-left-radius"
    ],
    "answer": 1,
    "explanation": "خصائص الزوايا المفردة تتبع نمط border-{vertical}-{horizontal}-radius."
  },
  {
    "id": "css-11-021",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "hard",
    "question": "ماذا ينتج عن linear-gradient(to right, red 0 50%, blue 50% 100%)؟",
    "options": [
      "نصف أحمر ونصف أزرق بحد فاصل حاد دون تدرج بينهما",
      "تدرج ناعم من الأحمر إلى الأزرق",
      "لون بنفسجي موحد",
      "شريط أحمر صغير فقط"
    ],
    "answer": 0,
    "explanation": "عندما يبدأ اللون الثاني عند الموضع نفسه الذي ينتهي عنده الأول، يحدث انتقال حاد hard stop."
  },
  {
    "id": "css-11-022",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "hard",
    "question": "في box-shadow: 0 0 0 4px red، ما دور القيمة الرابعة 4px؟",
    "options": [
      "blur-radius مقدار التمويه",
      "إزاحة الظل عمودياً",
      "spread-radius توسّع الظل بمقدار 4px في كل اتجاه",
      "سماكة حد العنصر"
    ],
    "answer": 2,
    "explanation": "القيمة الرابعة هي الانتشار spread؛ وبتمويه صفر يبدو الظل كحلقة صلبة حول العنصر."
  },
  {
    "id": "css-11-023",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "hard",
    "question": "ماذا تفعل background-blend-mode: multiply؟",
    "options": [
      "تمزج العنصر كاملاً مع ما خلفه في الصفحة",
      "تمزج طبقات خلفية العنصر فيما بينها بنمط multiply",
      "تضاعف عدد طبقات الخلفية",
      "تجعل الخلفية شفافة تماماً"
    ],
    "answer": 1,
    "explanation": "background-blend-mode تخلط طبقات خلفية العنصر نفسه، بخلاف mix-blend-mode التي تخلط العنصر مع خلفيته."
  },
  {
    "id": "css-11-024",
    "topic": "Backgrounds, borders, shadows, outlines",
    "difficulty": "hard",
    "question": "في border-image-slice، ماذا تفعل كلمة fill؟",
    "options": [
      "تملأ الحد بلون ثابت",
      "تلغي شرائح الصورة التسع",
      "تجعل الصورة تغطي الشاشة",
      "تحتفظ بالجزء الأوسط من الصورة وتملأ به داخل العنصر"
    ],
    "answer": 3,
    "explanation": "دون fill يُهمل مركز الصورة؛ ومعها يُرسم بوصفه خلفية لمنطقة المحتوى."
  },
  {
    "id": "css-12-001",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "easy",
    "question": "متى يُطبَّق المحدد a:hover؟",
    "options": [
      "عندما يكون الرابط قد زُيّر من قبل",
      "عند تحميل الصفحة",
      "عندما يكون الرابط مخفياً",
      "عندما يكون مؤشر المستخدم فوق الرابط"
    ],
    "answer": 3,
    "explanation": ":hover pseudo-class تطابق العنصر أثناء إشارة المؤشر إليه."
  },
  {
    "id": "css-12-002",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "easy",
    "question": "ماذا يختار li:first-child؟",
    "options": [
      "أول li في الصفحة كلها دائماً",
      "عنصر li الذي هو أول ابن لأبيه",
      "أول حرف داخل li",
      "li الذي لا أبناء له"
    ],
    "answer": 1,
    "explanation": ":first-child تطابق العنصر إذا كان أول ابن لعنصره الأب وكان من النوع المحدد."
  },
  {
    "id": "css-12-003",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "easy",
    "question": "ماذا يختار p:last-child؟",
    "options": [
      "فقرة p تكون آخر ابن لأبيها",
      "آخر كلمة في الفقرة",
      "آخر فقرة في المستند حصراً",
      "فقرة بلا أبناء"
    ],
    "answer": 0,
    "explanation": ":last-child تشترط أن يكون العنصر آخر أبناء أبيه."
  },
  {
    "id": "css-12-004",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "easy",
    "question": "ما الشرط الأساسي لظهور ::before؟",
    "code": ".note::before { content: \"» \"; }",
    "options": [
      "تعيين color فقط",
      "أن يكون العنصر رابطاً",
      "تعيين خاصية content ولو بقيمة فارغة",
      "أن يحتوي العنصر على صورة"
    ],
    "answer": 2,
    "explanation": "العنصر الزائف ::before لا يُنشأ بصرياً دون content."
  },
  {
    "id": "css-12-005",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "easy",
    "question": "أين يُدرج محتوى ::after بالنسبة إلى محتوى العنصر؟",
    "options": [
      "قبل العنصر خارج صندوقه",
      "بعد محتوى العنصر، كابن زائف أخير داخله",
      "في نهاية المستند",
      "داخل وسم الإغلاق فقط"
    ],
    "answer": 1,
    "explanation": ": :after ينشئ صندوقاً زائفاً بعد محتوى العنصر الأصلي."
  },
  {
    "id": "css-12-006",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "easy",
    "question": "متى يُطبَّق input:focus؟",
    "options": [
      "عند تمرير المؤشر فوقه فقط",
      "عند إرسال النموذج",
      "عندما يكون الحقل فارغاً",
      "عندما يحصل حقل الإدخال على تركيز لوحة المفاتيح أو النقر"
    ],
    "answer": 3,
    "explanation": ":focus تطابق العنصر الذي يملك التركيز حالياً."
  },
  {
    "id": "css-12-007",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "easy",
    "question": "ماذا يختار tr:nth-child(2)؟",
    "options": [
      "الصف الثاني من كل نوعين",
      "كل صف زوجي",
      "صف tr الذي هو الابن الثاني لأبيه",
      "صفان اثنان معاً"
    ],
    "answer": 2,
    "explanation": ":nth-child(2) تطابق العنصر إذا كان ترتيبه الثاني بين إخوته."
  },
  {
    "id": "css-12-008",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "easy",
    "question": "ماذا يختار button:not(.primary)؟",
    "code": "button:not(.primary) { background: gray; }",
    "options": [
      "كل زر لا يحمل الصنف primary",
      "الزر الأساسي فقط",
      "الأزرار داخل عنصر primary",
      "زراً بلا نص"
    ],
    "answer": 0,
    "explanation": ":not() تستبعد العناصر المطابقة للمحدد داخلها."
  },
  {
    "id": "css-12-009",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "easy",
    "question": "ماذا ينسّق p::first-line؟",
    "options": [
      "أول كلمة في الفقرة",
      "أول فقرة في الصفحة",
      "السطر الأول المعروض من الفقرة",
      "السطر الأول من الكود"
    ],
    "answer": 2,
    "explanation": ": :first-line عنصر زائف ينسّق أول سطر مرئي، ويتغير بتغير عرض الحاوية."
  },
  {
    "id": "css-12-010",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "medium",
    "question": "ماذا يختار li:nth-child(2n+1)؟",
    "code": "li:nth-child(2n+1) { background: #f5f5f5; }",
    "options": [
      "عناصر li ذات الترتيب الفردي بين إخوتها",
      "كل عنصرين بدءاً من الثاني",
      "العنصر الثالث فقط",
      "العناصر الزوجية"
    ],
    "answer": 0,
    "explanation": "الصيغة 2n+1 تولّد 1، 3، 5... وهي مكافئة لكلمة odd."
  },
  {
    "id": "css-12-011",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "medium",
    "question": "ما الفرق بين p:nth-child(2) وp:nth-of-type(2)؟",
    "options": [
      "لا فرق بينهما",
      "الثاني يختار فقرتين معاً",
      "الأول يعمل فقط داخل الجداول",
      "الأول يشترط أن تكون الفقرة الابن الثاني عموماً، والثاني أن تكون ثاني فقرة بين إخوتها"
    ],
    "answer": 3,
    "explanation": ":nth-child تعد كل الإخوة، بينما :nth-of-type تعد الإخوة من نوع العنصر نفسه."
  },
  {
    "id": "css-12-012",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "medium",
    "question": "متى يطابق عنصرٌ :only-child؟",
    "options": [
      "عندما يكون له ابن واحد",
      "عندما يكون الابن الوحيد لأبيه",
      "عندما يكون أول ابن فقط",
      "عندما لا يحتوي على نص"
    ],
    "answer": 1,
    "explanation": ":only-child تعني ألا إخوة لهذا العنصر إطلاقاً."
  },
  {
    "id": "css-12-013",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "medium",
    "question": "هل يطابق <div> </div> المحدد div:empty؟",
    "options": [
      "لا، لأن المسافة البيضاء تُعد محتوى نصياً",
      "نعم، لأن المسافات تُهمل دائماً",
      "نعم إذا كان لون الخلفية شفافاً",
      "يعتمد على عرض العنصر"
    ],
    "answer": 0,
    "explanation": ":empty تطابق العناصر بلا أبناء إطلاقاً، والنص ولو مسافة يمنع المطابقة."
  },
  {
    "id": "css-12-014",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "medium",
    "question": "أي عناصر يطابقها :checked عادة؟",
    "options": [
      "الحقول التي اجتازت التحقق",
      "الروابط التي زُيّرت",
      "خانات الاختيار وأزرار الراديو المحددة، وخيارات option المختارة",
      "العناصر ذات الحد الأخضر"
    ],
    "answer": 2,
    "explanation": ":checked تصف حالة التحديد في عناصر التحكم القابلة للاختيار."
  },
  {
    "id": "css-12-015",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "medium",
    "question": "ما الفرق بين :disabled و:read-only في حقل إدخال؟",
    "options": [
      "هما متطابقان",
      "disabled يمنع التفاعل والإرسال مع النموذج، بينما read-only يمنع التعديل لكن القيمة تُرسل",
      "read-only يخفي الحقل",
      "disabled يسمح بالتعديل دون إرسال"
    ],
    "answer": 1,
    "explanation": "الحقل المعطّل لا يُرسل مع النموذج ولا يقبل التركيز عادة، أما المقروء فقط فيُرسل."
  },
  {
    "id": "css-12-016",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "medium",
    "question": "ماذا يمثل :root في مستند HTML؟",
    "options": [
      "عنصر body دائماً",
      "أول عنصر في كل قسم",
      "حاوية التطبيق فقط",
      "عنصر html الجذري، وتفيد لتعريف متغيرات CSS العامة"
    ],
    "answer": 3,
    "explanation": ":root تطابق جذر المستند، وهو html في صفحات HTML."
  },
  {
    "id": "css-12-017",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "medium",
    "question": "ماذا ينسّق ::selection؟",
    "options": [
      "العنصر المحدد في قائمة منسدلة",
      "أول عنصر في الصفحة",
      "النص داخل حقل بحث",
      "النص الذي يحدده المستخدم بالمؤشر أو لوحة المفاتيح"
    ],
    "answer": 3,
    "explanation": ": :selection عنصر زائف لتنسيق مظهر النص المُظلَّل من المستخدم."
  },
  {
    "id": "css-12-018",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "medium",
    "question": "لماذا تُقيَّد خصائص تنسيق :visited بشدة في المتصفحات؟",
    "options": [
      "لأن الروابط المزارة لا تقبل الألوان",
      "لحماية خصوصية سجل التصفح من التسرب عبر CSS",
      "لتحسين سرعة التحميل فقط",
      "لأن :visited عنصر زائف"
    ],
    "answer": 1,
    "explanation": "السماح بقراءة تنسيقات الروابط المزارة كان سيكشف تاريخ زيارات المستخدم، فحُصرت الخصائص المسموحة."
  },
  {
    "id": "css-12-019",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "hard",
    "question": "كيف تختار بطاقة تحتوي على صورة باستخدام :has()؟",
    "code": ".card:has(img) { padding: 0; }",
    "options": [
      "المحدد .card:has(img) يطابق البطاقة التي لها سليل img",
      "المحدد img:has(.card)",
      "المحدد .card + img فقط",
      "المحدد .card > img:has()"
    ],
    "answer": 0,
    "explanation": ":has() محدد علاقي يطابق العنصر بناءً على ما يحتويه أو يتبعه."
  },
  {
    "id": "css-12-020",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "hard",
    "question": "ما خصوصية specificity المحدد :is(#hero, .card) p؟",
    "options": [
      "تُحسب صفراً دائماً",
      "تُحسب من الوسيط الأقل خصوصية",
      "تُحسب من أكثر وسيط خصوصية داخل :is()، أي #hero",
      "تُحسب من عدد الوسائط فقط"
    ],
    "answer": 2,
    "explanation": ":is() تأخذ خصوصية أعلى محدد في قائمتها حتى لو طابق العنصر الوسيط الأضعف."
  },
  {
    "id": "css-12-021",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "hard",
    "question": "ما خصوصية :where(.card #title)؟",
    "options": [
      "خصوصية معرف واحد وصنف واحد",
      "صفر، لأن :where() ووسائطها لا تضيف خصوصية",
      "خصوصية عنصر واحد",
      "أعلى خصوصية ممكنة"
    ],
    "answer": 1,
    "explanation": ":where() مصممة بخصوصية صفرية لتسهيل تجاوز أنماطها لاحقاً."
  },
  {
    "id": "css-12-022",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "hard",
    "question": "ماذا يختار li:nth-child(-n+3)؟",
    "options": [
      "آخر ثلاثة عناصر",
      "كل عنصر ثالث",
      "العناصر من الثالث فصاعداً",
      "أول ثلاثة عناصر li بين إخوتها"
    ],
    "answer": 3,
    "explanation": "عند n=0,1,2 نحصل على 3،2،1 ثم قيم غير صالحة، فيُختار أول ثلاثة."
  },
  {
    "id": "css-12-023",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "hard",
    "question": "ما الفرق بين ::placeholder وقيمة value في حقل إدخال؟",
    "options": [
      "placeholder يُرسل مع النموذج دائماً",
      "value تختفي عند الكتابة",
      "placeholder نص إرشادي يظهر عند الفراغ ولا يُرسل، بينما value هي قيمة الحقل الفعلية",
      "لا فرق بينهما"
    ],
    "answer": 2,
    "explanation": "النص النائب تلميح بصري فقط، أما value فهي البيانات المدخلة أو الافتراضية."
  },
  {
    "id": "css-12-024",
    "topic": "Pseudo-classes and pseudo-elements",
    "difficulty": "hard",
    "question": "متى تفضَّل :focus-visible على :focus لحلقة التركيز؟",
    "options": [
      "عند إظهار مؤشر تركيز واضح لمستخدمي لوحة المفاتيح دون إظهاره بعد كل نقرة فأرة",
      "عند إخفاء التركيز عن الجميع",
      "عند تنسيق الروابط المزارة",
      "عندما يكون العنصر معطّلاً"
    ],
    "answer": 0,
    "explanation": ":focus-visible تطابق عندما يرى المتصفح أن مؤشر التركيز المرئي مطلوب، غالباً مع التنقل بلوحة المفاتيح."
  },
  {
    "id": "css-13-001",
    "topic": "Transitions, transforms, animations",
    "difficulty": "easy",
    "question": "ماذا تعني قيمة transition التالية عند تغيّر opacity؟",
    "code": ".card { transition: opacity .3s ease; }",
    "options": [
      "يتحول opacity تدريجياً خلال 0.3 ثانية بتسارع ease",
      "يتأخر بدء التحول 0.3 ثانية ثم يتغير فجأة",
      "يتكرر التحول كل 0.3 ثانية بلا نهاية",
      "يتحول كل خصائص العنصر خلال 0.3 ثانية"
    ],
    "answer": 0,
    "explanation": "الصيغة المختصرة: الخاصية ثم المدة ثم timing function، فالتحول يخص opacity فقط ويستغرق .3s."
  },
  {
    "id": "css-13-002",
    "topic": "Transitions, transforms, animations",
    "difficulty": "easy",
    "question": "ما أثر transform: translateX(20px) على العنصر؟",
    "code": ".box { transform: translateX(20px); }",
    "options": [
      "يزيد عرضه بمقدار 20px",
      "ينقله بصرياً 20px نحو اليمين",
      "يضيف margin-left بمقدار 20px يؤثر في التخطيط",
      "ينقله 20px نحو الأعلى"
    ],
    "answer": 1,
    "explanation": "translateX يحرك العنصر على المحور الأفقي، والقيمة الموجبة نحو اليمين في الاتجاه المعتاد."
  },
  {
    "id": "css-13-003",
    "topic": "Transitions, transforms, animations",
    "difficulty": "easy",
    "question": "في أي اتجاه يدور العنصر عند rotate(45deg)؟",
    "code": ".icon { transform: rotate(45deg); }",
    "options": [
      "عكس عقارب الساعة بمقدار 45 درجة",
      "ينقلب أفقياً حول المحور العمودي",
      "باتجاه عقارب الساعة بمقدار 45 درجة",
      "يدور حول المحور الأفقي في الفراغ ثلاثي الأبعاد"
    ],
    "answer": 2,
    "explanation": "الزاوية الموجبة في rotate تدور باتجاه عقارب الساعة على الشاشة."
  },
  {
    "id": "css-13-004",
    "topic": "Transitions, transforms, animations",
    "difficulty": "easy",
    "question": "ماذا تفعل scale(2, 0.5)؟",
    "options": [
      "تضاعف العرض والارتفاع معاً",
      "تنقل العنصر ضعف عرضه ونصف ارتفاعه",
      "تزيد حجم الخط فقط دون بقية العنصر",
      "تضاعف العرض البصري وتُنقص الارتفاع البصري إلى النصف"
    ],
    "answer": 3,
    "explanation": "الوسيط الأول لعامل X والثاني لعامل Y."
  },
  {
    "id": "css-13-005",
    "topic": "Transitions, transforms, animations",
    "difficulty": "easy",
    "question": "ما دور قاعدة @keyframes وحدها دون خاصية animation؟",
    "code": "@keyframes pulse { from { opacity: .4; } to { opacity: 1; } }",
    "options": [
      "تعرّف مراحل الحركة فقط ولا تُشغّلها على أي عنصر",
      "تشغّل الحركة تلقائياً على كل العناصر",
      "تعرّف الحركة وتطبقها على عنصر يحمل الاسم نفسه كـ class",
      "تُشغّل الحركة عند تمرير المؤشر فقط"
    ],
    "answer": 0,
    "explanation": "@keyframes تعريف؛ التشغيل يحتاج animation-name أو الصيغة المختصرة animation على العنصر."
  },
  {
    "id": "css-13-006",
    "topic": "Transitions, transforms, animations",
    "difficulty": "easy",
    "question": "إلى أي نسبتين تعادل الكلمتان from وto داخل @keyframes؟",
    "options": [
      "from تعادل 0% وto تعادل 50%",
      "from تعادل 0% وto تعادل 100%",
      "from تعادل 25% وto تعادل 75%",
      "لا علاقة لهما بالنسب المئوية"
    ],
    "answer": 1,
    "explanation": "from وto اختصاران لبداية الحركة ونهايتها."
  },
  {
    "id": "css-13-007",
    "topic": "Transitions, transforms, animations",
    "difficulty": "easy",
    "question": "ما الفرق الأساسي بين transition وanimation من حيث بدء الحركة؟",
    "options": [
      "transition يعمل عند التحميل دائماً وanimation عند hover فقط",
      "animation يحتاج JavaScript دائماً للبدء",
      "transition يحتاج تغيّر قيمة خاصية، بينما animation يمكن أن يبدأ بمجرد تطبيقه",
      "لا فرق؛ كلاهما يبدأ عند تغيّر class فقط"
    ],
    "answer": 2,
    "explanation": "transition يستجيب لتغيّر الحالة، وanimation يعمل وفق مدته وتكراره عند تطبيقه."
  },
  {
    "id": "css-13-008",
    "topic": "Transitions, transforms, animations",
    "difficulty": "easy",
    "question": "ما القيمة الافتراضية لـ transform-origin؟",
    "options": [
      "الزاوية العلوية اليسرى (0 0)",
      "الزاوية السفلية اليمنى (100% 100%)",
      "منتصف الحافة العلوية (50% 0)",
      "مركز العنصر (50% 50%)"
    ],
    "answer": 3,
    "explanation": "نقطة الأصل الافتراضية للتحويلات هي مركز العنصر."
  },
  {
    "id": "css-13-009",
    "topic": "Transitions, transforms, animations",
    "difficulty": "medium",
    "question": "متى يبدأ التحول وما مدته في الكود التالي؟",
    "code": ".box { transition: opacity .2s ease .5s; }",
    "options": [
      "يبدأ بعد تأخير .5s ويستغرق .2s",
      "يبدأ فوراً ويستغرق .5s",
      "يبدأ بعد .2s ويستغرق .5s",
      "يبدأ بعد .7s ويستغرق .2s"
    ],
    "answer": 0,
    "explanation": "في الصيغة المختصرة أول زمن هو duration والثاني هو delay."
  },
  {
    "id": "css-13-010",
    "topic": "Transitions, transforms, animations",
    "difficulty": "medium",
    "question": "عند وجود ثلاث خصائص في transition-property وقيمة واحدة في transition-duration، ماذا يحدث؟",
    "code": ".x { transition-property: opacity, transform, color; transition-duration: .3s; }",
    "options": [
      "تُستخدم المدة للخاصية الأولى فقط والباقي بلا تحول",
      "تتكرر المدة .3s لتقابل الخصائص الثلاث",
      "تصبح القاعدة غير صالحة",
      "تُقسم .3s على الخصائص الثلاث"
    ],
    "answer": 1,
    "explanation": "قوائم transition الأقصر تتكرر دورياً لمطابقة طول قائمة الخصائص."
  },
  {
    "id": "css-13-011",
    "topic": "Transitions, transforms, animations",
    "difficulty": "medium",
    "question": "لماذا تختلف نتيجة transform: translateX(50px) rotate(90deg) عن عكس ترتيبهما؟",
    "code": ".a { transform: translateX(50px) rotate(90deg); }\n.b { transform: rotate(90deg) translateX(50px); }",
    "options": [
      "لأن المتصفح يرتب التحويلات أبجدياً دائماً",
      "لا تختلف النتيجة أبداً في أي حالة",
      "لأن التحويلات تُطبق تسلسلياً، فالدوران يغيّر اتجاه الإزاحة اللاحقة أو موضعها",
      "لأن rotate تلغي أي translate قبلها"
    ],
    "answer": 2,
    "explanation": "قائمة transform ليست تبادلية؛ كل تحويل يعمل في نظام الإحداثيات الناتج عما قبله."
  },
  {
    "id": "css-13-012",
    "topic": "Transitions, transforms, animations",
    "difficulty": "medium",
    "question": "ماذا ينتج عن animation-iteration-count: infinite مع animation-direction: alternate؟",
    "code": ".dot { animation: pulse 1s infinite alternate; }",
    "options": [
      "تتكرر في الاتجاه نفسه بلا نهاية",
      "تعمل مرتين فقط ثم تتوقف",
      "تتناوب بين عنصرين مختلفين",
      "تتكرر الحركة بلا نهاية مع عكس اتجاهها في كل دورة تالية"
    ],
    "answer": 3,
    "explanation": "alternate يجعل الدورات الزوجية تسير عكسياً بدل القفز إلى البداية."
  },
  {
    "id": "css-13-013",
    "topic": "Transitions, transforms, animations",
    "difficulty": "medium",
    "question": "ما أثر animation-fill-mode: backwards أثناء فترة animation-delay؟",
    "options": [
      "يُطبق أسلوب أول keyframe على العنصر خلال التأخير",
      "يبقى العنصر بأسلوبه الأصلي حتى بدء الحركة",
      "يُطبق أسلوب آخر keyframe خلال التأخير",
      "تُلغى فترة التأخير تماماً"
    ],
    "answer": 0,
    "explanation": "backwards يمدّ حالة البداية إلى ما قبل بدء الحركة فعلياً."
  },
  {
    "id": "css-13-014",
    "topic": "Transitions, transforms, animations",
    "difficulty": "medium",
    "question": "ماذا تفعل دالة steps(4) كـ timing function؟",
    "code": ".sprite { animation: play 1s steps(4) infinite; }",
    "options": [
      "تسرّع الحركة أربع مرات",
      "تقسم التقدم إلى 4 قفزات منفصلة بدل الحركة المستمرة",
      "تكرر الحركة أربع مرات",
      "تضيف أربع مراحل keyframes تلقائياً"
    ],
    "answer": 1,
    "explanation": "steps() تنتج تقدماً متقطعاً بعدد الخطوات المحدد."
  },
  {
    "id": "css-13-015",
    "topic": "Transitions, transforms, animations",
    "difficulty": "medium",
    "question": "إلى ماذا تُنسب النسبة المئوية في translate(50%, 0)؟",
    "options": [
      "إلى عرض العنصر الأب دائماً",
      "إلى عرض نافذة العرض",
      "إلى عرض العنصر نفسه بما فيه حدوده (border-box)",
      "إلى عرض المحتوى دون padding وborder"
    ],
    "answer": 2,
    "explanation": "نسب translate تُحسب من حجم العنصر نفسه، وهذا أساس حيلة التوسيط مع top/left 50%."
  },
  {
    "id": "css-13-016",
    "topic": "Transitions, transforms, animations",
    "difficulty": "medium",
    "question": "ما الفرق بين perspective كخاصية على الأب وperspective() كدالة داخل transform للعنصر؟",
    "options": [
      "لا فرق إطلاقاً في النتيجة أو النطاق",
      "الخاصية تعمل على العنصر نفسه والدالة على الأبناء",
      "الدالة تصلح فقط مع rotate والخاصية مع translate فقط",
      "الخاصية تعطي منظوراً مشتركاً للأبناء، والدالة تطبق المنظور على العنصر نفسه ضمن سلسلة تحويلاته"
    ],
    "answer": 3,
    "explanation": "perspective على الأب توحّد نقطة النظر للأبناء ثلاثيي الأبعاد، بينما الدالة جزء من تحويل العنصر ذاته."
  },
  {
    "id": "css-13-017",
    "topic": "Transitions, transforms, animations",
    "difficulty": "medium",
    "question": "ماذا يحدث عند ضبط animation-play-state: paused ثم إعادتها إلى running؟",
    "options": [
      "تتوقف الحركة عند تقدمها الحالي ثم تستأنف من النقطة نفسها",
      "تعود الحركة إلى البداية عند الاستئناف",
      "تقفز الحركة إلى النهاية عند الإيقاف",
      "تُلغى الحركة نهائياً ولا يمكن استئنافها"
    ],
    "answer": 0,
    "explanation": "paused يجمد الزمن الحالي للحركة دون إعادة ضبطه."
  },
  {
    "id": "css-13-018",
    "topic": "Transitions, transforms, animations",
    "difficulty": "medium",
    "question": "هل يغيّر transform: scale(2) مواضع العناصر المجاورة في التخطيط؟",
    "options": [
      "نعم؛ يدفع الجيران كما لو تضاعف حجمه الحقيقي",
      "لا؛ التحويل بصري ولا يغيّر layout، فقد يتداخل العنصر مع جيرانه",
      "نعم؛ لكن في الاتجاه الأفقي فقط",
      "يتوقف على قيمة transform-origin"
    ],
    "answer": 1,
    "explanation": "transforms تعمل بعد التخطيط ولا تؤثر في تدفق المستند."
  },
  {
    "id": "css-13-019",
    "topic": "Transitions, transforms, animations",
    "difficulty": "hard",
    "question": "لماذا تُستخدم transition: visibility 0s linear .3s عند إخفاء عنصر بـ opacity وvisibility؟",
    "code": ".menu { opacity: 0; visibility: hidden; transition: opacity .3s, visibility 0s linear .3s; }",
    "options": [
      "لجعل العنصر مرئياً تدريجياً خلال .3s",
      "لمنع أي تفاعل مع العنصر أثناء التلاشي",
      "لتأجيل قلب visibility إلى hidden حتى ينتهي تلاشي opacity",
      "لأن visibility لا تقبل إلا مدة صفر"
    ],
    "answer": 2,
    "explanation": "visibility خاصية منفصلة القيم؛ تأخيرها يبقي العنصر ظاهراً أثناء التلاشي ثم يخفيه من التفاعل وقارئات الشاشة."
  },
  {
    "id": "css-13-020",
    "topic": "Transitions, transforms, animations",
    "difficulty": "hard",
    "question": "إذا عرّفت @keyframes بنسبة 50% فقط دون 0% و100%، من أين تأتي قيمتا الطرفين؟",
    "options": [
      "تُؤخذان دائماً من القيم الافتراضية للخصائص",
      "تصبح الحركة غير صالحة",
      "تُؤخذان من أول قاعدة CSS في الملف",
      "تُستنتجان من الأسلوب المحسوب الحالي للعنصر (computed style)"
    ],
    "answer": 3,
    "explanation": "المتصفح يركّب keyframes مفقودة عند الطرفين من حالة العنصر الحالية."
  },
  {
    "id": "css-13-021",
    "topic": "Transitions, transforms, animations",
    "difficulty": "hard",
    "question": "في matrix(a, b, c, d, tx, ty) دون دوران أو انحراف، ماذا يمثل a وd؟",
    "options": [
      "a عامل التكبير الأفقي وd عامل التكبير العمودي",
      "a الإزاحة الأفقية وd الإزاحة العمودية",
      "a زاوية الدوران وd عامل الانحراف",
      "a الشفافية وd ترتيب الطبقة"
    ],
    "answer": 0,
    "explanation": "tx وty للإزاحة، وa/d لقياس المحورين X وY في المصفوفة."
  },
  {
    "id": "css-13-022",
    "topic": "Transitions, transforms, animations",
    "difficulty": "hard",
    "question": "إذا طبّق عنصر حركتين animation تؤثران في الخاصية نفسها في الوقت نفسه، أيهما تسود افتراضياً؟",
    "options": [
      "الحركة الأولى في القائمة دائماً",
      "الحركة الأخيرة في قائمة animation (composite: replace)",
      "تُجمع القيمتان حسابياً دائماً",
      "تُلغى الحركتان معاً"
    ],
    "answer": 1,
    "explanation": "افتراضياً تستبدل الحركة اللاحقة أثر السابقة على الخاصية نفسها ما لم يُستخدم animation-composition."
  },
  {
    "id": "css-13-023",
    "topic": "Transitions, transforms, animations",
    "difficulty": "hard",
    "question": "لماذا قد يفقد أبناء عنصرٍ تأثيرَ transform-style: preserve-3d؟",
    "options": [
      "لأن preserve-3d تعمل فقط مع position: fixed",
      "لأن الأبناء يحتاجون z-index سالباً",
      "لأن خصائص تجميع مثل overflow غير visible تفرض التسطيح (flattening)",
      "لأن المتصفح يلغيها عند وجود أكثر من ابن"
    ],
    "answer": 2,
    "explanation": "قيم مثل overflow:hidden أو opacity أقل من 1 تنشئ grouping وتفرض used value مسطحاً."
  },
  {
    "id": "css-13-024",
    "topic": "Transitions, transforms, animations",
    "difficulty": "hard",
    "question": "لماذا يُفضّل تحريك transform وopacity على width وtop من ناحية الأداء؟",
    "options": [
      "لأنهما أسرع كتابة في الكود فقط",
      "لأن width وtop لا تقبلان transition",
      "لأنهما يعملان دون GPU دائماً",
      "لأنهما غالباً يُعالجان في مرحلة compositing دون إعادة layout وpaint"
    ],
    "answer": 3,
    "explanation": "تحريك خصائص التخطيط يفرض إعادة حساب التخطيط والرسم في كل إطار."
  },
  {
    "id": "css-13-025",
    "topic": "Transitions, transforms, animations",
    "difficulty": "hard",
    "question": "أين توضع animation-timing-function داخل @keyframes لتتحكم في مقطع معين؟",
    "code": "@keyframes move {\n  0% { transform: translateX(0); animation-timing-function: ease-in; }\n  50% { transform: translateX(100px); }\n  100% { transform: translateX(200px); }\n}",
    "options": [
      "داخل keyframe بداية المقطع، فتتحكم في الانتقال منه إلى التالي",
      "داخل keyframe نهاية المقطع دائماً",
      "خارج @keyframes فقط ولا تعمل داخلها",
      "في أول keyframe فقط مهما كان المقطع"
    ],
    "answer": 0,
    "explanation": "توقيت المقطع يُقرأ من keyframe الذي يبدأ منه."
  },
  {
    "id": "css-13-026",
    "topic": "Transitions, transforms, animations",
    "difficulty": "hard",
    "question": "عند عكس transition في منتصفه (مثل إزالة hover)، كيف يتصرف المتصفح؟",
    "options": [
      "يقفز فوراً إلى القيمة الأصلية",
      "يعود بالقيمة من موضعها الحالي بمدة مختصرة تناسب المسافة المقطوعة",
      "يكمل إلى النهاية أولاً ثم يعود بمدة كاملة",
      "يعود بمدة كاملة من الموضع الحالي دائماً"
    ],
    "answer": 1,
    "explanation": "آلية reversing shortening factor تجعل العودة متناسبة فلا تبدو بطيئة بشكل غير طبيعي."
  },
  {
    "id": "css-14-001",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "easy",
    "question": "متى تُطبق القواعد داخل @media (min-width: 768px)؟",
    "code": "@media (min-width: 768px) { .grid { columns: 2; } }",
    "options": [
      "عندما يكون العرض أقل من 768px",
      "عندما يكون العرض 768px بالضبط فقط",
      "عندما يكون عرض منطقة العرض 768px أو أكثر",
      "عندما يكون ارتفاع الشاشة 768px أو أكثر"
    ],
    "answer": 2,
    "explanation": "min-width تعني الحد الأدنى، فتشمل القيمة وما فوقها."
  },
  {
    "id": "css-14-002",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "easy",
    "question": "متى تُطبق القواعد داخل @media (max-width: 600px)؟",
    "options": [
      "عندما يكون العرض 600px أو أكثر",
      "عندما يكون العرض أكبر من 600px فقط",
      "عندما يكون عرض الجهاز الفيزيائي 600px بالضبط",
      "عندما يكون عرض منطقة العرض 600px أو أقل"
    ],
    "answer": 3,
    "explanation": "max-width تشمل القيمة وما دونها."
  },
  {
    "id": "css-14-003",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "easy",
    "question": "ما وظيفة وسم viewport التالي على الهواتف؟",
    "code": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
    "options": [
      "يجعل عرض التخطيط مساوياً لعرض الجهاز بدل افتراض عرض سطح مكتب واسع",
      "يمنع المستخدم من التكبير نهائياً",
      "يضبط عرض الصورة الرئيسية تلقائياً",
      "يُفعّل media queries على سطح المكتب فقط"
    ],
    "answer": 0,
    "explanation": "دون هذا الوسم تعرض هواتف كثيرة الصفحة بعرض افتراضي واسع ثم تصغرها."
  },
  {
    "id": "css-14-004",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "easy",
    "question": "ما المقصود بمنهج mobile-first في كتابة CSS؟",
    "options": [
      "تصميم تطبيق هاتف منفصل قبل الموقع",
      "كتابة الأسلوب الأساسي للشاشات الصغيرة ثم إضافة تحسينات بـ min-width للشاشات الأكبر",
      "استخدام max-width فقط في كل الاستعلامات",
      "إخفاء المحتوى على الهواتف افتراضياً"
    ],
    "answer": 1,
    "explanation": "mobile-first يبدأ بالأضيق ويوسّع تدريجياً باستعلامات min-width."
  },
  {
    "id": "css-14-005",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "easy",
    "question": "متى يتحقق شرط (orientation: portrait)؟",
    "options": [
      "عندما يكون العرض أكبر من الارتفاع",
      "عندما يكون الجهاز هاتفاً حصراً",
      "عندما يكون الارتفاع أكبر من العرض أو مساوياً له",
      "عندما تكون الشاشة مربعة فقط"
    ],
    "answer": 2,
    "explanation": "portrait تعني أن الارتفاع لا يقل عن العرض."
  },
  {
    "id": "css-14-006",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "easy",
    "question": "لماذا يُكتب للصور المتجاوبة max-width: 100% مع height: auto؟",
    "code": "img { max-width: 100%; height: auto; }",
    "options": [
      "لجعل كل الصور بعرض الشاشة كاملاً دائماً",
      "لإلغاء الحاجة إلى أي أبعاد للصورة",
      "لضغط حجم ملف الصورة تلقائياً",
      "لمنع تجاوزها حاويتها مع الحفاظ على نسبة أبعادها الأصلية"
    ],
    "answer": 3,
    "explanation": "max-width يحدّ العرض بالحاوية وheight:auto يحفظ النسبة."
  },
  {
    "id": "css-14-007",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "easy",
    "question": "على ماذا تُبنى نقاط التحول (breakpoints) الجيدة عادة؟",
    "options": [
      "على النقاط التي يبدأ عندها التصميم والمحتوى بالانكسار، لا على أسماء أجهزة محددة",
      "على عروض أحدث الهواتف فقط",
      "على مضاعفات 100px حصراً",
      "على عرض شاشة المصمم الشخصية"
    ],
    "answer": 0,
    "explanation": "breakpoint قرار تصميمي مرتبط بالمحتوى، والأجهزة تتغير باستمرار."
  },
  {
    "id": "css-14-008",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "medium",
    "question": "ما معنى صيغة النطاق التالية؟",
    "code": "@media (600px <= width < 900px) { }",
    "options": [
      "تُطبق عندما يكون العرض أقل من 600px أو أكبر من 900px",
      "تُطبق عندما يكون العرض من 600px إلى أقل من 900px",
      "تُطبق عند 600px و900px فقط",
      "تعني أن العرض يساوي 600px أو 900px حصراً"
    ],
    "answer": 1,
    "explanation": "صيغة range syntax تعبّر عن مجال مغلق من الأسفل ومفتوح من الأعلى هنا."
  },
  {
    "id": "css-14-009",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "medium",
    "question": "ما الفرق بين الفاصلة وكلمة and في قائمة media queries؟",
    "options": [
      "الفاصلة تعني AND وand تعني OR",
      "كلاهما يعني AND",
      "الفاصلة تعني OR وand تعني وجوب تحقق الشرطين معاً",
      "الفاصلة تفصل قواعد CSS لا الاستعلامات"
    ],
    "answer": 2,
    "explanation": "قائمة الاستعلامات تتحقق إذا تحقق أي استعلام منها."
  },
  {
    "id": "css-14-010",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "medium",
    "question": "في @media not screen and (min-width: 600px)، ما الذي تنفيه not؟",
    "options": [
      "تنفي شرط العرض فقط وتبقي screen",
      "تنفي screen فقط وتبقي شرط العرض",
      "لا أثر لها لأنها في البداية",
      "تنفي الاستعلام كاملاً: screen مع شرط العرض معاً"
    ],
    "answer": 3,
    "explanation": "not في بداية media query تنفي نتيجة الاستعلام بأكمله."
  },
  {
    "id": "css-14-011",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "medium",
    "question": "إلى ماذا تُنسب وحدة em داخل media query؟",
    "options": [
      "إلى حجم الخط الابتدائي للمتصفح (وتفضيلات المستخدم)، لا إلى font-size المضبوط على html",
      "إلى font-size المضبوط على html دائماً",
      "إلى حجم خط العنصر الأب",
      "إلى عرض نافذة العرض"
    ],
    "answer": 0,
    "explanation": "لذلك لا تتأثر breakpoints بـ html { font-size } لكنها تستجيب لتكبير خط المستخدم."
  },
  {
    "id": "css-14-012",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "medium",
    "question": "ماذا يفعّل container-type: inline-size على عنصر؟",
    "options": [
      "يجعله حاوية لقياس الارتفاع فقط",
      "يجعله حاوية استعلام تُقاس بعرضها (المحور inline) لاستعلامات @container",
      "يحوّله إلى flex container تلقائياً",
      "يمنع أبناءه من تجاوز عرضه بصرياً"
    ],
    "answer": 1,
    "explanation": "inline-size يفعّل استعلامات الحجم على المحور الأفقي في الكتابة الأفقية."
  },
  {
    "id": "css-14-013",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "medium",
    "question": "على ماذا يعتمد شرط @container (min-width: 400px)؟",
    "code": "@container (min-width: 400px) { .card { display: flex; } }",
    "options": [
      "على عرض نافذة العرض دائماً",
      "على عرض العنصر نفسه الذي تُطبق عليه القاعدة",
      "على عرض أقرب حاوية استعلام مؤهلة من الأسلاف، لا على عرض الشاشة",
      "على عرض أوسع عنصر في الصفحة"
    ],
    "answer": 2,
    "explanation": "container queries تجعل المكوّن يستجيب لمساحته المتاحة أينما وُضع."
  },
  {
    "id": "css-14-014",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "medium",
    "question": "ما فائدة استعلام (prefers-reduced-motion: reduce)؟",
    "code": "@media (prefers-reduced-motion: reduce) { * { animation: none; } }",
    "options": [
      "تسريع الحركات على الأجهزة الضعيفة",
      "إيقاف التمرير في الصفحة",
      "تقليل عدد الإطارات في الفيديو تلقائياً",
      "احترام تفضيل المستخدم بتقليل أو إيقاف الحركات غير الضرورية"
    ],
    "answer": 3,
    "explanation": "هذا تفضيل وصولية يضبطه المستخدم في نظام التشغيل أو المتصفح."
  },
  {
    "id": "css-14-015",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "medium",
    "question": "ما الفرق بين (hover: hover) و(pointer: fine)؟",
    "options": [
      "الأول يعني أن وسيلة الإدخال الأساسية تدعم التمرير، والثاني أن مؤشرها دقيق كالفأرة",
      "الأول للفأرة والثاني للمس حصراً وبالعكس تماماً",
      "كلاهما يصف حجم الشاشة",
      "pointer: fine يعني أن الشاشة عالية الدقة"
    ],
    "answer": 0,
    "explanation": "hover وpointer يصفان قدرات الإدخال، ولا يصح استنتاجهما من عرض الشاشة."
  },
  {
    "id": "css-14-016",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "medium",
    "question": "كيف تُستهدف حاوية بعينها عند وجود حاويات متداخلة؟",
    "code": ".sidebar { container-name: sidebar; container-type: inline-size; }",
    "options": [
      "باستخدام z-index الأعلى للحاوية",
      "بإعطائها container-name ثم كتابة @container sidebar (min-width: ...)",
      "بكتابة اسم الحاوية داخل media query",
      "لا يمكن؛ تُستخدم أقرب حاوية دائماً دون استثناء"
    ],
    "answer": 1,
    "explanation": "تسمية الحاوية تسمح بتجاوز الأقرب واستهداف سلف محدد بالاسم."
  },
  {
    "id": "css-14-017",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "hard",
    "question": "لماذا قد ينهار ارتفاع عنصر ضُبط له container-type: size إذا لم يُحدد ارتفاعه؟",
    "options": [
      "لأن size تلغي خاصية height دائماً",
      "لأن الأبناء يصبحون position: absolute تلقائياً",
      "لأن احتواء الحجم على المحورين يمنع اعتماد حجمه على محتواه، فيحتاج حجماً محدداً من الخارج",
      "لأنها تفعّل overflow: hidden إجبارياً"
    ],
    "answer": 2,
    "explanation": "size containment يقطع اعتماد الحجم على المحتوى في البعدين."
  },
  {
    "id": "css-14-018",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "hard",
    "question": "ماذا تمثل وحدة cqw؟",
    "options": [
      "1% من عرض نافذة العرض دائماً",
      "عرض حرف واحد داخل الحاوية",
      "1% من ارتفاع الحاوية",
      "1% من عرض (inline size) حاوية الاستعلام الأقرب"
    ],
    "answer": 3,
    "explanation": "وحدات container query length تنسب القياس إلى الحاوية لا الشاشة."
  },
  {
    "id": "css-14-019",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "hard",
    "question": "عند غياب أي حاوية استعلام، إلى ماذا ترجع وحدة cqw؟",
    "options": [
      "إلى وحدات نافذة العرض الصغيرة (small viewport units) كبديل",
      "إلى الصفر دائماً",
      "إلى عرض العنصر الأب المباشر",
      "تصبح القاعدة غير صالحة وتُلغى"
    ],
    "answer": 0,
    "explanation": "المواصفة تحدد fallback إلى svw عند عدم وجود حاوية مؤهلة."
  },
  {
    "id": "css-14-020",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "hard",
    "question": "هل تضيف media query أولوية (specificity) إلى القواعد داخلها؟",
    "options": [
      "نعم؛ قواعدها تتغلب دائماً على القواعد الخارجية",
      "لا؛ عند تساوي specificity يحسم ترتيب الظهور في الملف",
      "نعم؛ لكن بمقدار class واحدة فقط",
      "تضيف أولوية على inline style أيضاً"
    ],
    "answer": 1,
    "explanation": "media query شرط تطبيق فقط ولا تدخل في حساب specificity."
  },
  {
    "id": "css-14-021",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "hard",
    "question": "لماذا قد تُلغى قاعدة شاشة كبيرة بقاعدة شاشة صغيرة رغم صحة الاستعلامين؟",
    "code": "@media (min-width: 900px) { .g { columns: 3; } }\n@media (min-width: 600px) { .g { columns: 2; } }",
    "options": [
      "لأن min-width: 600px تلغي ما قبلها دائماً",
      "لأن المتصفح يختار الاستعلام الأصغر رقماً",
      "لأن عند عرض 1000px يتحقق الشرطان، والأخيرة في الترتيب تسود عند تساوي specificity",
      "لأن columns لا تعمل فوق 900px"
    ],
    "answer": 2,
    "explanation": "في mobile-first تُرتب استعلامات min-width تصاعدياً لهذا السبب."
  },
  {
    "id": "css-14-022",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "hard",
    "question": "ما وظيفة break-inside: avoid داخل @media print؟",
    "options": [
      "منع طباعة العنصر نهائياً",
      "إخفاء العنصر عن الشاشة أيضاً",
      "إجبار كل عنصر على صفحة مستقلة",
      "منع انقسام العنصر عبر صفحتين عند الطباعة قدر الإمكان"
    ],
    "answer": 3,
    "explanation": "خصائص break تتحكم في تقطيع المحتوى على الصفحات المطبوعة."
  },
  {
    "id": "css-14-023",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "hard",
    "question": "ماذا يعني شرط (min-resolution: 2dppx)؟",
    "options": [
      "أن كثافة بكسلات الجهاز لا تقل عن ضعف بكسلات CSS",
      "أن عرض الشاشة لا يقل عن ضعف الارتفاع",
      "أن عدد الألوان مضاعف",
      "أن سرعة تحديث الشاشة 120Hz"
    ],
    "answer": 0,
    "explanation": "dppx تقيس نسبة بكسلات الجهاز إلى بكسل CSS، وتفيد لصور عالية الدقة."
  },
  {
    "id": "css-14-024",
    "topic": "Responsive design, media queries, container queries",
    "difficulty": "hard",
    "question": "ماذا يستعلم عنه @container style(--variant: compact)؟",
    "options": [
      "عرض الحاوية بوحدة compact",
      "قيمة custom property على الحاوية، لا حجمها",
      "اسم ملف الأنماط المستخدم",
      "وجود class باسم variant على العنصر"
    ],
    "answer": 1,
    "explanation": "style queries تتيح تكييف المكوّن بحسب متغيرات الحاوية دون classes إضافية."
  },
  {
    "id": "css-15-001",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "easy",
    "question": "كيف تُعرّف custom property باسم brand؟",
    "code": ":root { --brand: #2563eb; }",
    "options": [
      "$brand: #2563eb;",
      "brand: #2563eb;",
      "--brand: #2563eb;",
      "var-brand: #2563eb;"
    ],
    "answer": 2,
    "explanation": "أسماء custom properties تبدأ بشرطتين --."
  },
  {
    "id": "css-15-002",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "easy",
    "question": "كيف تُستخدم قيمة --brand في خاصية color؟",
    "options": [
      "color: --brand;",
      "color: $brand;",
      "color: get(--brand);",
      "color: var(--brand);"
    ],
    "answer": 3,
    "explanation": "دالة var() تسترجع قيمة custom property."
  },
  {
    "id": "css-15-003",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "easy",
    "question": "ماذا تعني القيمة الثانية في var(--gap, 16px)؟",
    "code": ".box { padding: var(--gap, 16px); }",
    "options": [
      "قيمة احتياطية تُستخدم إذا لم تكن --gap معرّفة أو كانت غير صالحة",
      "قيمة قصوى لا يتجاوزها --gap",
      "قيمة تُضاف إلى --gap",
      "وحدة قياس بديلة عند الطباعة"
    ],
    "answer": 0,
    "explanation": "الوسيط الثاني في var() هو fallback."
  },
  {
    "id": "css-15-004",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "easy",
    "question": "لماذا تُعرّف المتغيرات العامة غالباً على :root؟",
    "options": [
      "لأن var() لا تعمل إلا داخل :root",
      "لأنها تُورّث من الجذر إلى كل عناصر الصفحة",
      "لأن :root يمنع تجاوزها محلياً",
      "لأنها تصبح أسرع حسابياً حصراً"
    ],
    "answer": 1,
    "explanation": "custom properties تُورّث، فتعريفها على الجذر يجعلها متاحة في كل مكان."
  },
  {
    "id": "css-15-005",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "easy",
    "question": "هل --MainColor و--maincolor الاسم نفسه؟",
    "options": [
      "نعم؛ CSS يتجاهل حالة الأحرف في كل الأسماء",
      "نعم؛ إذا عُرّفا على العنصر نفسه فقط",
      "لا؛ أسماء custom properties حساسة لحالة الأحرف",
      "يتوقف على نوع المستند HTML أو XML"
    ],
    "answer": 2,
    "explanation": "على خلاف أسماء خصائص CSS القياسية، أسماء --* حساسة للحالة."
  },
  {
    "id": "css-15-006",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "easy",
    "question": "ماذا يحدث عند إعادة تعريف --bg داخل .card بعد تعريفه على :root؟",
    "options": [
      "تتغير القيمة في الصفحة كلها",
      "تصبح القاعدة غير صالحة لتكرار التعريف",
      "تُدمج القيمتان معاً",
      "يستخدم أبناء .card القيمة المحلية دون التأثير في بقية الصفحة"
    ],
    "answer": 3,
    "explanation": "التعريف الأقرب في شجرة العناصر يسود على الموروث."
  },
  {
    "id": "css-15-007",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "medium",
    "question": "ما الواصفات المطلوبة في قاعدة @property لتسجيل متغير؟",
    "code": "@property --angle { syntax: '<angle>'; inherits: false; initial-value: 0deg; }",
    "options": [
      "syntax وinherits وinitial-value (ما لم تكن syntax هي '*')",
      "syntax فقط",
      "inherits وinitial-value فقط دون syntax",
      "name وtype وdefault"
    ],
    "answer": 0,
    "explanation": "التسجيل يتطلب تحديد النوع وسلوك الوراثة والقيمة الابتدائية."
  },
  {
    "id": "css-15-008",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "medium",
    "question": "لماذا يفيد تسجيل --angle بـ @property عند تحريكه بـ transition؟",
    "options": [
      "لأنه يصبح متغيراً عاماً في كل الصفحات",
      "لأن معرفة نوعه <angle> تتيح استيفاء قيمه تدريجياً بدل القفز المنفصل",
      "لأنه يلغي الحاجة إلى transition",
      "لأنه يحوّل الزاوية إلى بكسلات"
    ],
    "answer": 1,
    "explanation": "المتغيرات غير المسجلة تُحرّك بشكل منفصل (discrete)، والتسجيل يمنحها نوعاً قابلاً للاستيفاء."
  },
  {
    "id": "css-15-009",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "medium",
    "question": "ماذا يحدث عند color: var(--missing) دون fallback؟",
    "code": ".box { color: var(--missing); }",
    "options": [
      "تصبح سوداء دائماً",
      "تُلغى كل قواعد العنصر",
      "تصبح الخاصية غير صالحة عند حساب القيمة فتتصرف كـ unset (تورث أو ترجع لابتدائيتها)",
      "يُستخدم آخر لون عُرّف في الملف"
    ],
    "answer": 2,
    "explanation": "هذا هو invalid at computed-value time، وسلوكه كـ unset بحسب طبيعة الخاصية."
  },
  {
    "id": "css-15-010",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "medium",
    "question": "ما نتيجة var(--a, var(--b, blue)) إذا غاب --a وحضر --b بقيمة green؟",
    "options": [
      "blue",
      "قيمة غير صالحة دائماً",
      "مزيج من green وblue",
      "green"
    ],
    "answer": 3,
    "explanation": "fallback يمكن أن يحتوي var() أخرى بسلسلة احتياطية."
  },
  {
    "id": "css-15-011",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "medium",
    "question": "لماذا لا تعمل font-size: var(--size) إذا كانت --size: 16؟",
    "options": [
      "لأن القيمة المستبدلة 16 بلا وحدة، وfont-size تحتاج طولاً مثل 16px أو calc(var(--size) * 1px)",
      "لأن var() لا تعمل مع font-size",
      "لأن --size يجب أن تبدأ بحرف كبير",
      "لأن الأرقام ممنوعة في custom properties"
    ],
    "answer": 0,
    "explanation": "الاستبدال نصي/رمزي؛ الوحدة يجب أن تكون جزءاً من القيمة أو تُضاف بحساب."
  },
  {
    "id": "css-15-012",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "medium",
    "question": "في السيناريو التالي ما لون نص الابن؟",
    "code": ".parent { --b: red; --a: var(--b); color: var(--a); }\n.child { --b: blue; color: var(--a); }",
    "options": [
      "أزرق؛ لأن --b أعيد تعريفها عند الابن",
      "أحمر؛ لأن --a حُسبت عند الأب حيث --b حمراء ثم وُرّثت نتيجتها",
      "بنفسجي بمزج اللونين",
      "اللون الابتدائي لأن --a غير صالحة"
    ],
    "answer": 1,
    "explanation": "var() داخل custom property تُحل عند العنصر المعرّفة عليه، والموروث هو القيمة بعد الاستبدال."
  },
  {
    "id": "css-15-013",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "medium",
    "question": "ما فائدة نمط background: var(--button-bg, blue) داخل مكوّن زر؟",
    "options": [
      "يمنع أي تخصيص للون الزر",
      "يجعل الزر أزرق في كل الحالات حتماً",
      "يمنح المكوّن قيمة افتراضية مع إتاحة تخصيصه من الخارج بضبط --button-bg",
      "يستبدل الحاجة إلى classes نهائياً"
    ],
    "answer": 2,
    "explanation": "هذا نمط واجهة تخصيص للمكونات: متغير اختياري مع fallback."
  },
  {
    "id": "css-15-014",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "hard",
    "question": "ماذا يحدث عند تعريف --a: var(--b) و--b: var(--a) معاً؟",
    "code": "@property --w { syntax: '<length>'; inherits: false; initial-value: 0px; }",
    "options": [
      "يتبادلان القيم بلا نهاية حتى ينهار المتصفح",
      "يأخذ كل منهما قيمة الآخر الابتدائية",
      "تُلغى كل custom properties في الصفحة",
      "يصبح كلاهما guaranteed-invalid، فيُستخدم fallback عند الإشارة إليهما"
    ],
    "answer": 3,
    "explanation": "الدورات في الاعتماد تجعل المتغيرات المعنية غير صالحة مضمونة."
  },
  {
    "id": "css-15-015",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "hard",
    "question": "ما أثر inherits: false في تسجيل @property على أبناء العنصر؟",
    "options": [
      "لا يرث الأبناء قيمة الأب، بل يحصلون على initial-value ما لم تُضبط لهم قيمة",
      "يرث الأبناء القيمة لكن دون إمكان تغييرها",
      "تُلغى الخاصية عند الأب نفسه",
      "تصبح القيمة ثابتة في الصفحة كلها"
    ],
    "answer": 0,
    "explanation": "inherits تتحكم في انتقال القيمة المحسوبة إلى الأبناء."
  },
  {
    "id": "css-15-016",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "hard",
    "question": "إذا سُجّل --w بنوع <length> ثم أُسندت إليه قيمة red، ماذا يحدث؟",
    "options": [
      "تتحول red إلى طول صفري",
      "الإسناد غير صالح عند حساب القيمة، فتؤول إلى القيمة الموروثة أو الابتدائية بحسب inherits",
      "يُقبل الإسناد لأن custom properties تقبل أي شيء دائماً",
      "تُلغى قاعدة @property كلها"
    ],
    "answer": 1,
    "explanation": "التسجيل يفرض فحص النوع على القيم المسندة."
  },
  {
    "id": "css-15-017",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "hard",
    "question": "لماذا لا تصح كتابة @media (min-width: var(--bp))؟",
    "options": [
      "لأن var() ممنوعة خارج :root",
      "لأن min-width لا تقبل إلا px",
      "لأن media queries لا ترتبط بعنصر، وcustom properties تُحل في سياق عنصر محدد",
      "لأن --bp اسم قصير جداً"
    ],
    "answer": 2,
    "explanation": "لا يوجد عنصر تُورّث منه قيمة --bp عند تقييم شرط الوسائط."
  },
  {
    "id": "css-15-018",
    "topic": "CSS variables, custom properties, @property",
    "difficulty": "hard",
    "question": "إذا عُرّفت --x: ; بقيمة فارغة، فماذا تفعل color: var(--x, red)؟",
    "options": [
      "تستخدم red لأن القيمة فارغة",
      "تستخدم لوناً شفافاً",
      "تصبح القاعدة كلها غير صالحة عند التحليل",
      "تستبدل قيمة فارغة فتصبح الخاصية غير صالحة عند الحساب، ولا يُستخدم fallback"
    ],
    "answer": 3,
    "explanation": "القيمة الفارغة قيمة صالحة للمتغير، فلا يُفعّل fallback رغم أن النتيجة غير صالحة للخاصية."
  },
  {
    "id": "css-16-001",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "easy",
    "question": "لماذا تُعد calc(100% -20px) غير صالحة بينما calc(100% - 20px) صالحة؟",
    "options": [
      "لأن عاملَي + و- في calc يحتاجان مسافات حولهما لتمييزهما عن إشارة العدد",
      "لأن النسبة المئوية لا تُطرح منها px",
      "لأن calc لا تقبل الطرح",
      "لأن 20px يجب أن تسبق 100%"
    ],
    "answer": 0,
    "explanation": "المسافات حول + و- إلزامية في تعبيرات calc."
  },
  {
    "id": "css-16-002",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "easy",
    "question": "ماذا تختار min(90%, 600px)؟",
    "code": ".wrap { width: min(90%, 600px); }",
    "options": [
      "القيمة الأكبر بينهما دائماً",
      "القيمة الأصغر بين 90% من المرجع و600px",
      "متوسط القيمتين",
      "600px دائماً لأنها ثابتة"
    ],
    "answer": 1,
    "explanation": "min() تختار أصغر القيم الممررة بعد حسابها."
  },
  {
    "id": "css-16-003",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "easy",
    "question": "ماذا تختار max(1rem, 2vw)؟",
    "options": [
      "القيمة الأصغر بينهما",
      "مجموع القيمتين",
      "القيمة الأكبر بين 1rem و2vw في السياق الحالي",
      "1rem دائماً لأنها الأولى"
    ],
    "answer": 2,
    "explanation": "max() تختار أكبر القيم، وتفيد كحد أدنى مرن."
  },
  {
    "id": "css-16-004",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "easy",
    "question": "ما ترتيب وسائط clamp() الصحيح؟",
    "options": [
      "clamp(القيمة المفضلة، الحد الأدنى، الحد الأقصى)",
      "clamp(الحد الأقصى، القيمة المفضلة، الحد الأدنى)",
      "clamp(الحد الأدنى، الحد الأقصى، القيمة المفضلة)",
      "clamp(الحد الأدنى، القيمة المفضلة، الحد الأقصى)"
    ],
    "answer": 3,
    "explanation": "clamp تحصر القيمة المفضلة بين حدين أدنى وأقصى."
  },
  {
    "id": "css-16-005",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "easy",
    "question": "إلى أي اتجاه يتدرج linear-gradient(to right, red, blue)؟",
    "options": [
      "من الأحمر يساراً إلى الأزرق يميناً",
      "من الأزرق يساراً إلى الأحمر يميناً",
      "من الأعلى إلى الأسفل",
      "من المركز إلى الحواف"
    ],
    "answer": 0,
    "explanation": "to right تحدد اتجاه خط التدرج، وأول لون عند بدايته."
  },
  {
    "id": "css-16-006",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "easy",
    "question": "ما شكل تدرج radial-gradient(circle at center, white, black)؟",
    "options": [
      "خط مستقيم من اليسار إلى اليمين",
      "دوائر متحدة المركز تبدأ بيضاء في الوسط وتنتهي سوداء عند الحواف",
      "مربعات متداخلة حول المركز",
      "قطاعات زاوية كفطيرة"
    ],
    "answer": 1,
    "explanation": "radial-gradient ينتشر من نقطة مركزية إلى الخارج."
  },
  {
    "id": "css-16-007",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "easy",
    "question": "ماذا يمثل الرقم الأول في hsl(120 100% 50%)؟",
    "options": [
      "نسبة التشبع",
      "نسبة الإضاءة",
      "درجة اللون (hue) على عجلة الألوان، و120 تعني الأخضر",
      "درجة الشفافية"
    ],
    "answer": 2,
    "explanation": "في hsl: hue ثم saturation ثم lightness."
  },
  {
    "id": "css-16-008",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "medium",
    "question": "أي تعبير ضرب صالح في calc؟",
    "options": [
      "calc(10px * 2px)",
      "calc(10px * 2em)",
      "calc(2px * 3%)",
      "calc(10px * 2)"
    ],
    "answer": 3,
    "explanation": "في الضرب يجب أن يكون أحد الطرفين عدداً بلا وحدة."
  },
  {
    "id": "css-16-009",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "medium",
    "question": "ما فائدة clamp(1rem, 2.5vw, 2rem) لحجم خط؟",
    "code": "h1 { font-size: clamp(1rem, 2.5vw, 2rem); }",
    "options": [
      "خط مرن يكبر مع عرض الشاشة لكنه لا ينزل عن 1rem ولا يتجاوز 2rem",
      "خط ثابت عند 2.5vw مهما كان العرض",
      "خط يتغير فجأة عند نقطتي تحول",
      "خط لا علاقة له بعرض الشاشة"
    ],
    "answer": 0,
    "explanation": "هذا أساس typography مرنة دون media queries."
  },
  {
    "id": "css-16-010",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "medium",
    "question": "إذا ذُكرت ألوان تدرج خطي دون مواضع، كيف توزع؟",
    "options": [
      "كلها عند 50%",
      "الأول عند 0% والأخير عند 100% والبقية موزعة بالتساوي بينهما",
      "توزع بحسب طول أسماء الألوان",
      "يُستخدم اللون الأول فقط"
    ],
    "answer": 1,
    "explanation": "غياب المواضع يعني توزيعاً متساوياً على خط التدرج."
  },
  {
    "id": "css-16-011",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "medium",
    "question": "ماذا ينتج عن linear-gradient(red 50%, blue 50%)؟",
    "options": [
      "تدرج ناعم من الأحمر إلى الأزرق",
      "لون بنفسجي موحد",
      "حد فاصل حاد: نصف أحمر ونصف أزرق دون مزج تدريجي",
      "نصف شفاف ونصف أزرق"
    ],
    "answer": 2,
    "explanation": "تساوي موضعي لونين متتاليين يصنع hard stop."
  },
  {
    "id": "css-16-012",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "medium",
    "question": "ما الذي يحدد طول دورة التكرار في repeating-linear-gradient؟",
    "options": [
      "عرض العنصر دائماً",
      "عدد الألوان مضروباً في 10px",
      "قيمة background-size فقط",
      "موضع آخر color stop، إذ يتكرر النمط بعده"
    ],
    "answer": 3,
    "explanation": "التدرج المتكرر يعيد النمط من البداية بعد آخر موقف لوني."
  },
  {
    "id": "css-16-013",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "medium",
    "question": "لأي رسم يناسب conic-gradient أساساً؟",
    "options": [
      "قطاعات زاوية حول نقطة مركزية كالمخطط الدائري (pie chart)",
      "تدرج خطي أفقي فقط",
      "ظلال ناعمة حول العنصر",
      "نقاط متباعدة كشبكة"
    ],
    "answer": 0,
    "explanation": "conic يدور حول المركز بزوايا، فيناسب القطاعات والنسب."
  },
  {
    "id": "css-16-014",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "medium",
    "question": "ماذا تعني color-mix(in srgb, red 30%, blue)؟",
    "code": ".tag { background: color-mix(in srgb, red 30%, blue); }",
    "options": [
      "مزج 30% أحمر مع 30% أزرق و40% شفاف",
      "مزج 30% أحمر مع 70% أزرق في فضاء sRGB",
      "إضافة 30% شفافية إلى الأحمر",
      "اختيار الأحمر عند 30% من العرض"
    ],
    "answer": 1,
    "explanation": "النسبة المحذوفة تُستكمل إلى 100% للون الثاني."
  },
  {
    "id": "css-16-015",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "medium",
    "question": "ماذا تمثل مكونات oklch(70% 0.15 240) بالترتيب؟",
    "options": [
      "الأحمر والأخضر والأزرق",
      "درجة اللون ثم الإضاءة ثم الشفافية",
      "الإضاءة المدركة، ثم التشبع اللوني (chroma)، ثم درجة اللون",
      "التشبع ثم الشفافية ثم الإضاءة"
    ],
    "answer": 2,
    "explanation": "oklch فضاء إدراكي: L للإضاءة وC للكروما وH للهيو."
  },
  {
    "id": "css-16-016",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "hard",
    "question": "ماذا ترجع clamp(200px, 50%, 100px) عندما تكون 50% تساوي 150px؟",
    "options": [
      "100px لأن الحد الأقصى يحسم دائماً",
      "150px لأنها القيمة المفضلة",
      "قيمة غير صالحة تُلغى",
      "200px؛ لأن الحد الأدنى أكبر من الأقصى فتسود صيغة max(min, ...)"
    ],
    "answer": 3,
    "explanation": "clamp تعادل max(MIN, min(VAL, MAX))، فإذا تجاوز MIN قيمة MAX رجع MIN."
  },
  {
    "id": "css-16-017",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "hard",
    "question": "ماذا يغيّر كتابة linear-gradient(in oklch, red, blue)؟",
    "options": [
      "فضاء استيفاء الألوان الوسيطة، فيختلف لون منتصف التدرج عن الاستيفاء في sRGB",
      "اتجاه التدرج فقط",
      "عدد الألوان المسموح بها",
      "شفافية الطرفين"
    ],
    "answer": 0,
    "explanation": "تحديد interpolation method يتحكم في مسار مزج الألوان."
  },
  {
    "id": "css-16-018",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "hard",
    "question": "ماذا تفعل rgb(from var(--brand) r g b / 0.5)؟",
    "options": [
      "تمزج --brand مع 50% أبيض",
      "تأخذ مكونات لون --brand كما هي وتعيد تركيبها بشفافية 50%",
      "تخفف إضاءة اللون إلى النصف",
      "تحول اللون إلى رمادي بنسبة 50%"
    ],
    "answer": 1,
    "explanation": "relative color syntax تستخرج قنوات لون أصلي وتعدل ما يلزم."
  },
  {
    "id": "css-16-019",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "hard",
    "question": "ماذا تعني صيغة الموضعين في red 0 20%, blue 20% 100% داخل تدرج؟",
    "options": [
      "الأحمر يتدرج من 0 إلى 20% نحو الأزرق",
      "يُستخدم الموضع الأول فقط ويُهمل الثاني",
      "الأحمر ثابت من 0 إلى 20% والأزرق ثابت من 20% إلى 100% بحد حاد",
      "التدرج يتكرر خمس مرات"
    ],
    "answer": 2,
    "explanation": "double-position syntax اختصار لموقفين للون نفسه."
  },
  {
    "id": "css-16-020",
    "topic": "Functions: calc/min/max/clamp, color functions, gradients",
    "difficulty": "hard",
    "question": "إذا كان عرض الحاوية 300px، فما قيمة width التالية؟",
    "code": ".x { width: calc(min(50%, 200px) + 20px); }",
    "options": [
      "220px",
      "320px",
      "120px",
      "170px"
    ],
    "answer": 3,
    "explanation": "50% من 300 تساوي 150 وهي الأصغر، ثم يضاف 20 فيكون الناتج 170px."
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "inline-start هي بداية محور inline، وفي RTL تكون من اليمين، لذا يتكيّف الهامش مع اتجاه الكتابة.",
    "id": "css-17-001",
    "options": [
      "يضيف هامشاً من اليسار دائماً",
      "يضيف هامشاً من الأعلى",
      "يضيف هامشاً من اليمين لأنه بداية اتجاه inline",
      "يلغي الهوامش الأفقية"
    ],
    "question": "في صفحة عربية direction: rtl، ما أثر margin-inline-start: 1rem على عنصر؟",
    "code": ".box { direction: rtl; margin-inline-start: 1rem; }",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "column-count تحدد عدد أعمدة المحتوى في Multi-column Layout، ويتدفق النص من عمود إلى التالي.",
    "id": "css-17-002",
    "options": [
      "تقسم النص إلى ثلاثة أعمدة",
      "تنشئ ثلاثة عناصر أبناء",
      "تضبط عرض كل حرف بثلاثة أعمدة",
      "تجعل الحاوية Grid بثلاثة صفوف"
    ],
    "question": "ماذا تفعل column-count: 3 في حاوية نصية؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 3,
    "code": ".article { columns: 2; column-gap: 2rem; }",
    "difficulty": "easy",
    "explanation": "column-gap تضبط الفراغ الفاصل بين الأعمدة المتجاورة.",
    "id": "css-17-003",
    "options": [
      "تحديد ارتفاع كل عمود",
      "إضافة خط فاصل ملوّن فقط",
      "منع كسر العناصر بين الأعمدة",
      "تحديد المسافة بين الأعمدة"
    ],
    "question": "ما وظيفة column-gap في تخطيط متعدد الأعمدة؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "break-inside: avoid تطلب تجنّب كسر محتوى العنصر عبر الأعمدة أو الصفحات قدر الإمكان.",
    "id": "css-17-004",
    "options": [
      "column-span: all",
      "break-inside: avoid",
      "overflow: visible",
      "float: inline-start"
    ],
    "question": "لمنع بطاقة من الانقسام بين عمودين، أي خاصية أنسب؟",
    "code": ".card { break-inside: avoid; }",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "inline-size هو البعد على محور inline، ويقابل width في الكتابة الأفقية، بينما block-size يقابل height.",
    "id": "css-17-005",
    "options": [
      "block-size",
      "inline-size",
      "inline-start",
      "max-block-size فقط"
    ],
    "question": "ما المقابل المنطقي لخاصية width في كتابة أفقية عادية؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "padding-block اختصار لـ padding-block-start وpadding-block-end على محور block.",
    "id": "css-17-006",
    "options": [
      "حشوة يمين 1rem ويسار 2rem دائماً",
      "حشوة لكل الجهات بقيمتين متناوبتين",
      "هامش علوي وسفلي",
      "حشوة بداية محور block مقدارها 1rem ونهايته 2rem"
    ],
    "question": "ماذا تعني padding-block: 1rem 2rem؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "start قيمة منطقية مرتبطة باتجاه inline، فتتكيّف المحاذاة دون قواعد منفصلة لكل لغة.",
    "id": "css-17-007",
    "options": [
      "لأن start تتبع اتجاه الكتابة فتصبح يميناً في RTL ويساراً في LTR",
      "لأنها توسّط النص دائماً",
      "لأن left لا تعمل مع العربية إطلاقاً",
      "لأنها تغيّر اتجاه الصفحة تلقائياً"
    ],
    "question": "لماذا تُفضَّل text-align: start على left في واجهة متعددة اللغات؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "border-inline-end تستهدف حد نهاية inline، وهو اليسار في RTL واليمين في LTR.",
    "id": "css-17-008",
    "options": [
      "border-block-start",
      "outline-offset",
      "border-inline-end",
      "column-rule"
    ],
    "question": "أي خاصية ترسم حداً عند نهاية محور inline؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 3,
    "code": ".article { columns: 3; }\n.article h2 { /* ? */ }",
    "difficulty": "medium",
    "explanation": "column-span: all يجعل العنصر يمتد عبر جميع الأعمدة ويقسم تدفق المحتوى قبله وبعده.",
    "id": "css-17-009",
    "options": [
      "break-inside: avoid",
      "column-fill: auto",
      "inline-size: 100% فقط",
      "column-span: all"
    ],
    "question": "عنوان داخل مقال متعدد الأعمدة يجب أن يمتد عبر كل الأعمدة. ما الحل؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "مع column-fill: auto وارتفاع محدد تُملأ الأعمدة تسلسلياً، وقد تنشأ أعمدة إضافية خارج العرض عند الفيض.",
    "id": "css-17-010",
    "options": [
      "يوازن المحتوى بالتساوي دائماً بين الأعمدة",
      "يملأ الأعمدة بالتتابع حتى الارتفاع قبل الانتقال للعمود التالي",
      "يخفي ما يزيد عن عمود واحد",
      "يحوّل الأعمدة إلى صفوف"
    ],
    "question": "حاوية لها ارتفاع ثابت وcolumn-fill: auto. كيف يُملأ المحتوى؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "inline-start في RTL هي اليمين، فالقيمة المنطقية للطفو تتبع اتجاه الكتابة.",
    "id": "css-17-011",
    "options": [
      "يطفو العنصر إلى اليسار دائماً",
      "يتوقف الطفو عن العمل",
      "يطفو العنصر إلى اليمين",
      "يطفو إلى الأعلى"
    ],
    "question": "ما نتيجة float: inline-start في فقرة RTL؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 0,
    "code": ".badge { position: absolute; inset-inline-start: 0; inset-block-start: 0; }",
    "difficulty": "medium",
    "explanation": "inset-inline-start تساوي right في RTL، وinset-block-start تساوي top في الكتابة الأفقية.",
    "id": "css-17-012",
    "options": [
      "الزاوية العلوية اليمنى",
      "الزاوية العلوية اليسرى",
      "الزاوية السفلية اليمنى",
      "منتصف الحاوية"
    ],
    "question": "ما موضع عنصر مطلق بهذه القواعد في RTL؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "column-rule يُرسم داخل منطقة column-gap ولا يؤثر في حساب أحجام الأعمدة.",
    "id": "css-17-013",
    "options": [
      "يرسم خطاً في منتصف الفجوة دون أن يستهلك مساحة إضافية من التخطيط",
      "يزيد عرض كل عمود بمقدار 1px",
      "يقلّص column-gap تلقائياً إلى الصفر",
      "يحوّل الفجوة إلى حد لكل عمود"
    ],
    "question": "ما أثر column-rule: 1px solid gray على عرض الأعمدة؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "الخصائص المنطقية تتبع محاور الكتابة؛ في الوضع العمودي يسير inline من الأعلى إلى الأسفل.",
    "id": "css-17-014",
    "options": [
      "العرض الأفقي دائماً مهما كان وضع الكتابة",
      "ارتفاع السطر فقط",
      "البعد العمودي على الشاشة لأن محور inline أصبح عمودياً",
      "حجم الخط"
    ],
    "question": "عند writing-mode: vertical-rl، ماذا يمثل inline-size؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "break-before: column يفرض بداية عمود جديد، لكن المحتوى الأطول من العمود لا بد أن يتجزأ رغم ذلك.",
    "id": "css-17-015",
    "options": [
      "يُقتطع ما زاد عن العمود دائماً",
      "يبدأ في عمود جديد ثم قد ينكسر داخلياً لأن تجنّب الكسر مستحيل مع طوله",
      "يتوسع العمود تلقائياً لاحتوائه كاملاً في كل الحالات",
      "تُلغى قاعدة break-before نهائياً"
    ],
    "question": "عنصر داخل أعمدة له break-before: column لكنه أطول من ارتفاع العمود نفسه. ماذا يحدث؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 3,
    "code": ".a { margin-inline-start: 2rem; margin-right: 0; }",
    "difficulty": "hard",
    "explanation": "في RTL يطابق inline-start جهة right، فتتعارض الخاصيتان على الجهة نفسها، وعند تساوي القوة تفوز الأخيرة في الترتيب.",
    "id": "css-17-016",
    "options": [
      "2rem، لأن الخاصية المنطقية تفوز دائماً على الفيزيائية",
      "2rem، لأن margin-right لا تعمل في RTL",
      "تُجمع القيمتان فتصبح 2rem مع هامش إضافي",
      "0، لأن margin-right جاءت أخيرة وتستهدف الجهة نفسها التي يستهدفها inline-start في RTL"
    ],
    "question": "في RTL، ما القيمة الفعلية لجهة اليمين في القاعدة التالية؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "مع ارتفاع ثابت وcolumn-fill: auto يستمر إنشاء أعمدة بعد العدد المحدد عند الحاجة، ما قد يسبب فيضاً أفقياً.",
    "id": "css-17-017",
    "options": [
      "يُضغط النص حتى يناسب عمودين فقط",
      "تتحول الحاوية إلى Grid تلقائياً",
      "تُنشأ أعمدة إضافية خارج العرض المرئي لأن الملء التسلسلي لا يوازن المحتوى",
      "يختفي المحتوى الزائد دون أي فيض"
    ],
    "question": "حاوية columns: 2 وارتفاع ثابت وcolumn-fill: auto ومحتوى طويل جداً يفيض أفقياً. ما التفسير الأقرب؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "مع content-box لا تشمل max-inline-size الحشوة، فيُضاف padding من الجهتين إلى عرض المحتوى.",
    "id": "css-17-018",
    "options": [
      "40ch للمحتوى مضافاً إليها 2rem حشوة وحدود إن وجدت",
      "40ch شاملة الحشوة",
      "38ch لأن الحشوة تُخصم من المحتوى",
      "40ch مضافاً إليها 1rem فقط"
    ],
    "question": "بطاقة لها max-inline-size: 40ch وpadding-inline: 1rem وbox-sizing: content-box. ما العرض الكلي الأقصى تقريباً؟",
    "topic": "Layout techniques, multi-column, logical properties"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": ":focus-visible يطابق عندما يقرر المتصفح أن مؤشر التركيز يجب أن يكون ظاهراً، كالتنقل بلوحة المفاتيح.",
    "id": "css-18-001",
    "options": [
      "إخفاء التركيز عن كل العناصر",
      "تحديد العنصر المرئي في الشاشة",
      "تفعيل العنصر عند تمرير المؤشر",
      "إظهار مؤشر تركيز عندما يكون مفيداً للمستخدم، غالباً عند التنقل بلوحة المفاتيح"
    ],
    "question": "ما الغرض الأساسي من :focus-visible؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 1,
    "code": "@media (prefers-reduced-motion: reduce) { * { animation: none; } }",
    "difficulty": "easy",
    "explanation": "prefers-reduced-motion تعكس تفضيل المستخدم في نظام التشغيل لتقليل الحركة غير الضرورية.",
    "id": "css-18-002",
    "options": [
      "الشاشة صغيرة الحجم",
      "المستخدم طلب تقليل الحركة في إعدادات نظامه",
      "المتصفح لا يدعم الرسوم المتحركة",
      "المستخدم فعّل الوضع الليلي"
    ],
    "question": "ماذا تعني media query التالية؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "WCAG AA تتطلب 4.5:1 للنص العادي، و3:1 للنص الكبير.",
    "id": "css-18-003",
    "options": [
      "3:1",
      "4.5:1",
      "2:1",
      "7:1"
    ],
    "question": "ما الحد الأدنى لنسبة تباين النص العادي وفق WCAG AA؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "إزالة مؤشر التركيز دون بديل واضح يجعل التنقل بلوحة المفاتيح شبه مستحيل.",
    "id": "css-18-004",
    "options": [
      "لأنه يبطئ تحميل الصفحة",
      "لأنه يمنع النقر بالفأرة",
      "لأنه يغيّر ترتيب العناصر",
      "لأن مستخدم لوحة المفاتيح يفقد معرفة موضع التركيز الحالي"
    ],
    "question": "لماذا يُعد outline: none على :focus دون بديل مشكلة؟",
    "code": "button:focus { outline: none; }",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "القيم الموجبة تفرض ترتيباً مصطنعاً صعب الصيانة؛ الأفضل ترتيب DOM منطقي وtabindex=0 عند الحاجة.",
    "id": "css-18-005",
    "options": [
      "يخلق ترتيب تنقل مربكاً يختلف عن الترتيب البصري والمنطقي للمحتوى",
      "يحسّن إمكانية الوصول دائماً",
      "يمنع التركيز عن العنصر",
      "يجعل العنصر غير قابل للنقر"
    ],
    "question": "ما أثر استخدام tabindex بقيم موجبة كبيرة لترتيب التركيز؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "prefers-contrast: more تشير إلى طلب تباين أعلى، ويمكن الاستجابة بتقوية الألوان والحدود.",
    "id": "css-18-006",
    "options": [
      "المستخدم يفضّل ألواناً باهتة",
      "الشاشة منخفضة الدقة",
      "المستخدم يفضّل تبايناً أعلى من المعتاد",
      "المتصفح في وضع الطباعة"
    ],
    "question": "أي وصف ينطبق على prefers-contrast: more؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 3,
    "code": ".field:focus-within { border-color: blue; }",
    "difficulty": "medium",
    "explanation": ":focus-within يطابق العنصر إذا كان هو أو أحد أحفاده حاصلاً على التركيز.",
    "id": "css-18-007",
    "options": [
      "عند تمرير المؤشر فوق الحاوية فقط",
      "عندما تكون الحاوية فارغة",
      "عند تحميل الصفحة",
      "عندما يكون التركيز على الحاوية نفسها أو أي عنصر داخلها"
    ],
    "question": "متى يطابق المحدد التالي؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "حبس التركيز سلوك تفاعلي لا توفره CSS؛ يُدار بـ JavaScript أو سلوك dialog الأصلي.",
    "id": "css-18-008",
    "options": [
      "خاصية outline تحبس التركيز تلقائياً",
      "CSS وحده لا يحبس التركيز؛ يلزم منطق JavaScript أو عنصر dialog أصلي مع إدارة تركيز",
      "z-index العالي يمنع خروج التركيز",
      "visibility: hidden على الخلفية يكفي دائماً دون آثار جانبية"
    ],
    "question": "نافذة حوارية Modal يجب ألا يخرج التركيز منها أثناء فتحها. ما دور CSS هنا؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "الهدف تقليل الحركة المسببة للانزعاج مع الحفاظ على وضوح تغيّر الحالة دون إخفاء المحتوى.",
    "id": "css-18-009",
    "options": [
      "إخفاء المحتوى المتحرك كلياً",
      "تسريع الحركة حتى تنتهي أسرع",
      "إيقاف أو تخفيف الحركة الكبيرة مع إبقاء تغييرات فورية واضحة للحالة",
      "عكس اتجاه الحركة"
    ],
    "question": "تصميم فيه Parallax وانتقالات كبيرة. ما الاستجابة الأنسب لـ prefers-reduced-motion: reduce؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "النص الكبير (نحو 24px أو 18.66px عريض) يحتاج 3:1 في AA، و3.2:1 تتجاوز ذلك.",
    "id": "css-18-010",
    "options": [
      "نعم، لأنه نص كبير وحدّه الأدنى 3:1",
      "لا، لأن كل النصوص تحتاج 4.5:1",
      "نعم، لأن أي تباين فوق 3:1 يجتاز حتى للنص الصغير",
      "لا، لأن الحد الأدنى للنص الكبير 7:1"
    ],
    "question": "نص بحجم 24px عادي الوزن وتباينه 3.2:1. هل يجتاز WCAG AA؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "القيمة none تستثني العنصر من تعديل الألوان القسري، وقد تضر بإمكانية الوصول إن استُعملت دون مبرر.",
    "id": "css-18-011",
    "options": [
      "منع المتصفح من فرض ألوان وضع الألوان القسرية على العنصر، ويجب استعماله بحذر شديد",
      "إجبار العنصر على الشفافية",
      "إلغاء التباين في كل الصفحة",
      "تفعيل الوضع الليلي"
    ],
    "question": "ما وظيفة forced-color-adjust: none؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "مؤشر التركيز الجيد واضح الشكل والموضع، كإطار outline، ولا يعتمد على اللون وحده.",
    "id": "css-18-012",
    "options": [
      "لأن تغيير اللون لا يعمل مع الروابط",
      "لأنه يلغي عمل لوحة المفاتيح",
      "لأن التمييز باللون وحده قد لا يُدرك لدى ضعاف تمييز الألوان، والمؤشر يحتاج وضوحاً شكلياً أيضاً",
      "لأنه يغيّر حجم العنصر"
    ],
    "question": "لماذا لا يكفي تغيير لون النص وحده كمؤشر تركيز؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "الخلفية غير الموحدة تعني تبايناً متغيراً؛ الحل طبقة overlay أو خلفية صلبة خلف النص.",
    "id": "css-18-013",
    "options": [
      "التباين ثابت لأن لون النص ثابت",
      "التباين يختلف باختلاف موضع النص فوق الصورة، فيجب ضمان الحد الأدنى في أسوأ منطقة أو إضافة طبقة تعتيم",
      "الصور لا تخضع لمتطلبات التباين",
      "يكفي حساب متوسط ألوان الصورة"
    ],
    "question": "نص أبيض فوق صورة خلفية متدرجة من الفاتح إلى الداكن. ما مشكلة حساب التباين؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 3,
    "code": "html { scroll-behavior: smooth; }",
    "difficulty": "hard",
    "explanation": "التمرير السلس حركة قد تزعج بعض المستخدمين، فيُعاد إلى auto عند طلب تقليل الحركة.",
    "id": "css-18-014",
    "options": [
      "حذف روابط المرساة",
      "زيادة مدة التمرير",
      "إخفاء شريط التمرير",
      "تجاوزه بـ scroll-behavior: auto داخل media query تقليل الحركة"
    ],
    "question": "صفحة فيها scroll-behavior: smooth وروابط مرساة. ما التعديل الصحيح عند تقليل الحركة؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "المتصفح يستنتج حاجة المؤشر من نمط التفاعل؛ بعد نقر بالفأرة قد لا يظهر رغم أن التركيز انتقل برمجياً.",
    "id": "css-18-015",
    "options": [
      ":focus-visible لا يعمل مع الأزرار أبداً",
      "التركيز البرمجي مستحيل في المتصفحات",
      "قرار :focus-visible يعتمد على سياق التفاعل السابق وطريقة التركيز، فقد لا يُظهر المؤشر للتركيز البرمجي بعد نقر",
      "المؤشر يظهر فقط عند التمرير"
    ],
    "question": "زر حصل على التركيز برمجياً بعد إغلاق Modal، ولم يظهر مؤشر :focus-visible في متصفح ما. ما التفسير الأقرب؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "وضع الألوان القسرية يستبدل الخلفيات والظلال؛ الحدود وألوان النظام تبقى مميزة للحالة.",
    "id": "css-18-016",
    "options": [
      "استخدام حدود أو outline بألوان نظام مثل Highlight أو CanvasText بدل الاعتماد على الخلفية وbox-shadow",
      "زيادة تشبع الخلفية",
      "إضافة ظل أكبر",
      "استخدام صورة خلفية بدل اللون"
    ],
    "question": "في وضع Forced Colors اختفت خلفيات ملوّنة كانت تميّز حالة مختارة. ما الحل الأقوى؟",
    "topic": "Accessibility, focus, reduced motion, contrast"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "Layout Containment يخبر المتصفح أن تخطيط العنصر مستقل، فيقل نطاق إعادة الحساب عند تغيّره.",
    "id": "css-19-001",
    "options": [
      "منع المكوّن من الظهور",
      "تثبيت موضعه في الشاشة",
      "تحويله إلى Flex",
      "عزل حسابات التخطيط داخله عن بقية الصفحة قدر الإمكان"
    ],
    "question": "ما هدف contain: layout على مكوّن؟",
    "code": ".widget { contain: layout; }",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "المتصفح يتخطى Rendering للمحتوى البعيد عن منطقة العرض، ما يسرّع التحميل الأولي للصفحات الطويلة.",
    "id": "css-19-002",
    "options": [
      "تخفي المحتوى نهائياً من المستخدم",
      "تسمح للمتصفح بتخطي عرض المحتوى خارج الشاشة حتى يقترب من الظهور",
      "تحمّل الصور قبل النص",
      "تلغي الحاجة إلى JavaScript"
    ],
    "question": "ماذا تفعل content-visibility: auto؟",
    "code": ".section { content-visibility: auto; }",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": "will-change تلميح تحسيني يتيح للمتصفح تجهيز طبقة أو موارد قبل بدء التغيير.",
    "id": "css-19-003",
    "options": [
      "منع تغيير transform",
      "تلميح للمتصفح بأن transform سيتغير قريباً ليستعد مسبقاً",
      "تنفيذ الحركة فوراً",
      "إلغاء الحاجة إلى transition"
    ],
    "question": "ما معنى will-change: transform؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "Size Containment يفصل حجم العنصر عن محتواه، فبدون أبعاد صريحة قد يصبح الحجم صفراً.",
    "id": "css-19-004",
    "options": [
      "يكبر ليناسب محتواه دائماً",
      "يأخذ حجم الشاشة كاملاً",
      "يختفي من DOM",
      "قد ينهار حجمه لأن حجمه لا يعتمد على محتواه"
    ],
    "question": "ما أثر contain: size على عنصر بلا أبعاد محددة؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 0,
    "code": "el.style.width = '200px';\nconst w = el.offsetWidth;\nel.style.height = w + 'px';",
    "difficulty": "easy",
    "explanation": "التناوب بين تعديل التخطيط وقراءة قياساته يجبر المتصفح على Reflow متكرر مكلف.",
    "id": "css-19-005",
    "options": [
      "الكتابة في التخطيط ثم قراءة قياس يجبر المتصفح على إعادة حساب فورية، وتكرار ذلك",
      "استخدام class بدل style",
      "قراءة offsetWidth مرة واحدة فقط",
      "استخدام transform للحركة"
    ],
    "question": "أي نمط يسبب Layout Thrashing؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "strict اختصار يجمع size وlayout وpaint وstyle، وهو أقوى عزل ويتطلب أبعاداً محددة.",
    "id": "css-19-006",
    "options": [
      "layout وpaint فقط",
      "size وstyle فقط",
      "size وlayout وpaint وstyle",
      "كل خصائص contain بما فيها content-visibility"
    ],
    "question": "ما مكونات contain: strict؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 3,
    "difficulty": "medium",
    "explanation": "الحجم الجوهري التقريبي يحجز مساحة للمحتوى غير المعروض بعد، فيقل اهتزاز التمرير.",
    "id": "css-19-007",
    "options": [
      "لإخفاء المحتوى عن قارئات الشاشة",
      "لتسريع تحميل الخطوط",
      "لمنع التمرير",
      "لحجز حجم تقريبي للمحتوى المتخطى فلا يقفز شريط التمرير والتخطيط"
    ],
    "question": "لماذا تُرفق content-visibility: auto غالباً بـ contain-intrinsic-size؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "كل تلميح قد ينشئ طبقة منفصلة تستهلك ذاكرة؛ يُستخدم باعتدال وقبل الحركة بقليل.",
    "id": "css-19-008",
    "options": [
      "توقف الرسوم المتحركة",
      "استهلاك ذاكرة وطبقات تركيب كثيرة قد يضر الأداء بدل تحسينه",
      "منع النقر على العناصر",
      "زيادة حجم ملف CSS فقط"
    ],
    "question": "ما خطر وضع will-change على عناصر كثيرة دائماً؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "Paint Containment ينشئ Containing Block للأحفاد المطلقة والثابتة ويقصّ المحتوى الفائض.",
    "id": "css-19-009",
    "options": [
      "يبقى الابن ثابتاً بالنسبة للشاشة دائماً دون تغيير",
      "يختفي الابن",
      "يصبح العنصر حاوياً مرجعياً Containing Block للابن الثابت ويُقصّ فيضه",
      "يتحول الابن إلى static"
    ],
    "question": "عنصر له contain: paint وابن position: fixed. ما الأثر المهم؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "Style Containment يمنع تسرّب آثار العدادات والاقتباسات بين داخل العنصر وخارجه.",
    "id": "css-19-010",
    "options": [
      "العدادات Counters والاقتباسات داخل العنصر عن خارجه",
      "ألوان النص فقط",
      "الخطوط المحملة",
      "أحداث النقر"
    ],
    "question": "ماذا تعزل contain: style؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "مع size containment لا يساهم المحتوى في الحجم، فيلزم ارتفاع صريح أو contain-intrinsic-size.",
    "id": "css-19-011",
    "options": [
      "Size Containment يجعل الحجم مستقلاً عن المحتوى، وauto بلا مرجع آخر يعطي صفراً",
      "النص طويل جداً فأخفاه المتصفح",
      "خاصية contain تلغي النص",
      "الارتفاع يحتاج z-index"
    ],
    "question": "بطاقة contain: size وheight: auto ومحتوى نصي طويل، ظهرت بارتفاع صفر. ما السبب؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "content-visibility: hidden يخفي العرض مع الاحتفاظ بالحالة الداخلية، ما يفيد التبويبات الطويلة عند إعادة الإظهار.",
    "id": "css-19-012",
    "options": [
      "لا فرق بينهما إطلاقاً",
      "hidden يبقي العنصر مرئياً",
      "hidden يتخطى العرض مع الحفاظ على حالة العنصر وأحفاده كحالة النماذج والتمرير الداخلي، بينما display:none يدمّر صناديق التخطيط",
      "display:none أسرع دائماً في كل الحالات"
    ],
    "question": "ما الفرق الجوهري بين content-visibility: hidden وdisplay: none؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "بعض قيم will-change تفرض إنشاء طبقة وسياق تراص وحاوية مرجعية، فيتغير مرجع تموضع الأحفاد.",
    "id": "css-19-013",
    "options": [
      "لأن will-change يغيّر position الابن",
      "لأن will-change بقيم مثل transform ينشئ Stacking Context وContaining Block للأحفاد المطلقة والثابتة",
      "لأن المتصفح يعيد ترتيب DOM",
      "لأنه يلغي الإحداثيات"
    ],
    "question": "عنصر will-change: transform وابن مطلق بداخله تغيّر موضعه المرجعي. لماذا؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 3,
    "difficulty": "hard",
    "explanation": "Layout Containment يعزل التخطيط الداخلي، بما فيه انهيار الهوامش وتأثير الطافيات.",
    "id": "css-19-014",
    "options": [
      "يلغي هوامش الأبناء",
      "يجعل الطافيات تخرج بحرية أكبر",
      "يمنع استخدام الهوامش داخله",
      "ينشئ سياق تنسيق مستقلاً فلا تنهار هوامش الأبناء عبر حدوده ولا تتفاعل الطافيات مع الخارج"
    ],
    "question": "ما أثر contain: layout على هوامش الأبناء والعناصر الطافية Floats؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 2,
    "difficulty": "hard",
    "explanation": "تخطي العرض لا يقلل حجم DOM نفسه؛ القوائم الهائلة قد تحتاج إزالة عناصر من DOM أصلاً.",
    "id": "css-19-015",
    "options": [
      "لأنها لا تعمل إلا مع الصور",
      "لأنها تمنع التمرير",
      "لأن DOM الضخم يبقى في الذاكرة ويكلّف في التفاعل والبحث، وقد يلزم Virtualization أو تقسيم صفحات",
      "لأنها تلغي الأحداث"
    ],
    "question": "قائمة من 5000 عنصر تفاعلي معقد. لماذا قد لا تكفي content-visibility: auto وحدها؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "المحتوى المتخطى ليس محذوفاً؛ يصبح ذا صلة عند البحث أو التنقل بالتركيز فيُعرض عند الحاجة.",
    "id": "css-19-016",
    "options": [
      "يبقى قابلاً للاكتشاف؛ البحث قد يجعله ذا صلة فيُعرض، والمحتوى المتخطى يبقى في شجرة إمكانية الوصول",
      "يُحذف من الصفحة نهائياً",
      "لا يمكن الوصول إليه بأي وسيلة",
      "يظهر فقط بعد إعادة التحميل"
    ],
    "question": "محتوى خارج الشاشة بـ content-visibility: auto، كيف يتعامل معه البحث داخل الصفحة وقارئ الشاشة مبدئياً؟",
    "topic": "Performance, containment, content-visibility, will-change"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "Cascade Layers تتيح ترتيب مجموعات القواعد حسب الأولوية بغض النظر عن ترتيب ظهورها لاحقاً.",
    "id": "css-20-001",
    "options": [
      "تحميل الخطوط",
      "إنشاء طبقات رسومية ثلاثية الأبعاد",
      "ضغط ملف CSS",
      "تنظيم قواعد الأنماط في طبقات ذات أولوية محددة للتحكم في التعارض"
    ],
    "question": "ما الغرض من @layer في CSS؟",
    "code": "@layer base, components, utilities;",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 1,
    "code": ".card {\n  & .title { color: red; }\n}",
    "difficulty": "easy",
    "explanation": "الرمز & يمثل المحدد الأب .card، فيصبح الناتج .card .title.",
    "id": "css-20-002",
    "options": [
      "عنصر card داخل title",
      "عنصر title داخل card",
      "كل عناصر title في الصفحة",
      "عنصر يجمع الصنفين معاً"
    ],
    "question": "ما الذي يختاره المحدد المتداخل التالي؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 1,
    "difficulty": "easy",
    "explanation": ":has يختار العنصر بناءً على ما يحتويه أو يرتبط به، فيعمل كمحدد أب نسبي.",
    "id": "css-20-003",
    "options": [
      "كل صورة داخل article",
      "كل article يحتوي على صورة في داخله",
      "article يلي صورة مباشرة",
      "صورة تلي article"
    ],
    "question": "ماذا يختار article:has(img)؟",
    "code": "article:has(img) { padding: 0; }",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 3,
    "difficulty": "easy",
    "explanation": "@scope يحدد جذراً تُطبق الأنماط داخله، مع إمكانية حد سفلي يستثني مناطق فرعية.",
    "id": "css-20-004",
    "options": [
      "تعريف متغيرات عامة",
      "إنشاء نطاق JavaScript",
      "تحديد أبعاد الشاشة",
      "حصر تطبيق الأنماط داخل منطقة محددة من DOM وتقليل تسرّبها للخارج"
    ],
    "question": "ما هدف @scope؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 0,
    "difficulty": "easy",
    "explanation": "الاسم الفريد يعرّف العنصر نفسه قبل الانتقال وبعده فيحرّكه المتصفح بين الموضعين.",
    "id": "css-20-005",
    "options": [
      "ربط عنصر بهوية فريدة ليتتبعه المتصفح أثناء انتقال العرض بين حالتين",
      "تسمية ملف CSS",
      "تحديد مدة الانتقال",
      "إخفاء العنصر أثناء التحميل"
    ],
    "question": "ما وظيفة view-transition-name؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 2,
    "difficulty": "easy",
    "explanation": "الأنماط غير المطبّقة Unlayered لها أولوية أعلى من أنماط الطبقات في Cascade العادي.",
    "id": "css-20-006",
    "options": [
      "قاعدة الطبقة تفوز دائماً",
      "الأولى في الملف تفوز",
      "القاعدة خارج الطبقات تفوز على القواعد داخل الطبقات",
      "يتعادلان فيُلغيان"
    ],
    "question": "قاعدة داخل @layer وأخرى خارج أي طبقة تتعارضان بنفس القوة. أيهما تفوز؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 3,
    "code": ".card {\n  .title { font-weight: bold; }\n}",
    "difficulty": "easy",
    "explanation": "المحدد المتداخل دون & يُعامل ضمنياً كعلاقة سليل من المحدد الأب.",
    "id": "css-20-007",
    "options": [
      "يختار عنصراً يجمع الصنفين",
      "يُلغى كخطأ صياغي دائماً",
      "يختار الأب نفسه",
      "يُفهم كسليل داخل الأب أي .card .title"
    ],
    "question": "في Nesting، ماذا يعني محدد متداخل يبدأ بصنف دون &؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 1,
    "code": "@layer base, components, utilities;",
    "difficulty": "medium",
    "explanation": "في إعلان ترتيب الطبقات، الطبقة المذكورة لاحقاً لها أولوية أعلى للقواعد العادية.",
    "id": "css-20-008",
    "options": [
      "base أعلى أولوية لأنها ذُكرت أولاً",
      "utilities أعلى أولوية من components وbase",
      "components تفوز دائماً",
      "الترتيب لا يؤثر"
    ],
    "question": "ما نتيجة ترتيب الطبقات التالي عند تعارض قاعدتين عاديتين؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "قوة :has هي قوة أثقل وسيط داخله، تضاف إلى بقية المحدد.",
    "id": "css-20-009",
    "options": [
      "لا تُحسب قوة ما داخل :has",
      "تُحسب كصنف واحد فقط",
      "تُضاف قوة أثقل محدد داخل :has أي المعرف، إلى قوة div",
      "تُلغى قوة div"
    ],
    "question": "كيف تُحسب Specificity للمحدد div:has(#hero)؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 0,
    "code": ".card {\n  padding: 1rem;\n  @media (min-width: 600px) { padding: 2rem; }\n}",
    "difficulty": "medium",
    "explanation": "التداخل يبقي قواعد المكوّن ونسخه المتجاوبة متجاورة، ما يحسّن القراءة والصيانة.",
    "id": "css-20-010",
    "options": [
      "تجميع أنماط العنصر واستجابته في مكان واحد دون تكرار المحدد",
      "جعل الاستعلام يعمل على كل العناصر",
      "إلغاء الحاجة إلى نقاط التحول",
      "تحويل العنصر إلى حاوية"
    ],
    "question": "ما فائدة تداخل @media داخل قاعدة عنصر؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 0,
    "difficulty": "medium",
    "explanation": "يُعرَّف جذر وحد سفلي بصيغة @scope (root) to (limit)، فتُستثنى المنطقة داخل الحد.",
    "id": "css-20-011",
    "options": [
      "نطاق له حد سفلي يستثني شجرة فرعية داخلية من الأنماط",
      "نطاق دائري الشكل بصرياً",
      "نطاق بلا جذر",
      "نطاق يطبق على الصفحة كلها"
    ],
    "question": "ما المقصود بـ Donut Scope في @scope؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 2,
    "difficulty": "medium",
    "explanation": "المتصفح يلتقط لقطة قديمة وجديدة ويعرضهما كعناصر زائفة قابلة للتحريك أثناء الانتقال.",
    "id": "css-20-012",
    "options": [
      "عنصران حقيقيان في DOM",
      "أول وآخر عنصر في الصفحة",
      "لقطتا الحالة القديمة والجديدة للصفحة أثناء الانتقال، ويمكن تحريك ظهورهما واختفائهما",
      "نسختا ملف CSS"
    ],
    "question": "ماذا تمثل ::view-transition-old(root) و::view-transition-new(root)؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 1,
    "difficulty": "medium",
    "explanation": "داخل :has المحدد نسبي؛ علامة > تقصر العلاقة على الأبناء المباشرين.",
    "id": "css-20-013",
    "options": [
      "الأول ابنة مباشرة والثاني أي سليلة",
      "الأول أي صورة سليلة، والثاني صورة ابنة مباشرة فقط",
      "لا فرق بينهما",
      "الثاني يختار الصورة نفسها"
    ],
    "question": "ما الفرق بين :has(img) و:has(> img)؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 3,
    "code": "@import url('reset.css') layer(base);",
    "difficulty": "medium",
    "explanation": "يمكن إسناد الأنماط المستوردة إلى طبقة مباشرة عند الاستيراد للتحكم في أولويتها.",
    "id": "css-20-014",
    "options": [
      "تنشئ طبقة رسومية للملف",
      "تؤجل تحميل الملف لنهاية الصفحة",
      "تدمج الملف في HTML",
      "تستورد الملف وتضع قواعده داخل طبقة base"
    ],
    "question": "ماذا تفعل الصيغة التالية؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 2,
    "code": ".btn {\n  &:hover, &:focus-visible { background: navy; }\n}",
    "difficulty": "medium",
    "explanation": "& تلتصق بالحالة الزائفة دون مسافة، فتستهدف العنصر نفسه في حالتي hover وfocus-visible.",
    "id": "css-20-015",
    "options": [
      "زر داخل زر",
      "كل الأزرار دائماً",
      "الزر عند التمرير فوقه أو عند تركيز ظاهر",
      "الزر بعد عنصر مُركّز"
    ],
    "question": "ماذا يختار المحدد المتداخل التالي؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 0,
    "difficulty": "hard",
    "explanation": "أولوية الطبقات تنعكس مع !important، فتصبح الطبقة الأولى الأقوى، وغير المطبّقة الأضعف.",
    "id": "css-20-016",
    "options": [
      "الطبقة الأسبق في الترتيب تفوز مع !important، عكس القواعد العادية",
      "الطبقة الأخيرة تفوز كما في العادي",
      "غير المطبّقة تفوز دائماً حتى مع !important",
      "يُلغى التعارض"
    ],
    "question": "قاعدتان !important في طبقتين مختلفتين تتعارضان. كيف تنعكس الأولوية؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 3,
    "code": "div:has(.a, :unknown-pseudo) { color: red; }",
    "difficulty": "hard",
    "explanation": ":has و:is و:where تقبل قوائم متسامحة، فلا يُبطل محدد غير صالح بقية القائمة.",
    "id": "css-20-017",
    "options": [
      "تُلغى القاعدة كلها حتماً",
      "يتحول المحدد إلى *",
      "يتوقف تحليل ملف CSS كله",
      ":has قائمة متسامحة Forgiving، فيُتجاهل غير الصالح ويعمل الباقي"
    ],
    "question": "داخل :has قائمة محددات أحدها غير صالح في متصفح ما. ما سلوك القائمة؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "Scoping Proximity عامل في Cascade: النطاق الأقرب إلى العنصر له أولوية عند التعادل.",
    "id": "css-20-018",
    "options": [
      "حجم الجذر الأكبر يفوز",
      "قرب جذر النطاق من العنصر؛ الأقرب يفوز",
      "اسم النطاق أبجدياً",
      "لون الخلفية"
    ],
    "question": "قاعدتان داخل @scope بجذرين متداخلين وتعادلتا في القوة والترتيب. ما عامل الحسم الإضافي؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 1,
    "difficulty": "hard",
    "explanation": "تكرار اسم الانتقال بين عناصر مشاركة في الوقت نفسه يجعل الهوية غامضة فيُجهض الانتقال.",
    "id": "css-20-019",
    "options": [
      "يتحرك العنصران معاً كوحدة واحدة",
      "يُجهض الانتقال أو يفشل لأن الاسم يجب أن يكون فريداً بين العناصر المشاركة",
      "يُختار الأول تلقائياً دون مشكلة",
      "يتكرر الانتقال مرتين"
    ],
    "question": "عنصران ظاهران لهما view-transition-name نفسه أثناء انتقال. ما النتيجة؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  },
  {
    "answer": 3,
    "code": "#a, .b {\n  & .title { color: red; }\n}",
    "difficulty": "hard",
    "explanation": "تمثيل الأب المركّب بـ :is يجعل قوة المحدد المتداخل مساوية لأثقل بدائل الأب.",
    "id": "css-20-020",
    "options": [
      "لأن التداخل يضاعف القوة دائماً",
      "لأن .title تصبح معرفاً",
      "لأن القواعد المتداخلة تُعامل كـ !important",
      "لأن & تتوسع إلى :is(#a, .b) وقوتها قوة أثقل وسيط وهو المعرف، حتى لعناصر .b"
    ],
    "question": "أب محدده قائمة #a, .b وبداخله قاعدة متداخلة. لماذا قد ترتفع Specificity الناتجة عن المتوقع؟",
    "topic": "Modern CSS: layers, nesting, :has, scope, view transitions basics"
  }
];
