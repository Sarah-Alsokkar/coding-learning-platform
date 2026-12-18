// صفحة الاختبارات الرئيسية على المسار /quiz.
// تعرض بطاقات لغات الاختبارات وتربط كل بطاقة بصفحة اختبارها،
// دون استيراد بنوك الأسئلة حتى تبقى الصفحة خفيفة وسريعة.

import Link from "next/link";
import {
  ArrowLeft,
  Braces,
  Coffee,
  Database,
  Globe,
  Hash,
  LayoutTemplate,
  Lightbulb,
  ListChecks,
  Paintbrush,
  Shuffle,
  Terminal,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";

// لوحة الألوان المعتمدة لصفحات الاختبارات.
const COLORS = {
  ink: "#28332B", // النص والعناوين
  primary: "#53634C", // اللون الأساسي والأزرار
  secondary: "#879477", // الحدود والعناصر الثانوية (لا يُستخدم نصاً صغيراً)
  surfaceSoft: "#B8B99A", // أسطح ثانوية
  highlight: "#E1D8BC", // تمييز خفيف
  background: "#F7F1E5", // خلفية الصفحة
} as const;

type QuizLanguage = {
  name: string;
  href: string;
  description: string;
  questionCount: number;
  icon: LucideIcon;
};

// لغات الاختبارات المتاحة، مع عدد أسئلة كل بنك كما هو في صفحته.
const QUIZ_LANGUAGES: QuizLanguage[] = [
  {
    name: "HTML",
    href: "/quiz/html",
    description: "بنية الصفحات والعناصر والنماذج والدلالات وإمكانية الوصول.",
    questionCount: 350,
    icon: LayoutTemplate,
  },
  {
    name: "CSS",
    href: "/quiz/css",
    description: "التنسيق والتخطيط بـFlexbox وGrid والتصميم المتجاوب والحركات.",
    questionCount: 450,
    icon: Paintbrush,
  },
  {
    name: "JavaScript",
    href: "/quiz/javascript",
    description: "اللغة والمصفوفات والدوال والبرمجة غير المتزامنة وواجهات المتصفح.",
    questionCount: 1000,
    icon: Braces,
  },
  {
    name: "Java",
    href: "/quiz/java",
    description: "البرمجة كائنية التوجه والمجموعات والخيوط وStreams.",
    questionCount: 700,
    icon: Coffee,
  },
  {
    name: "C#",
    href: "/quiz/csharp",
    description: "الأنواع والكائنات وLINQ والبرمجة غير المتزامنة وإدارة الذاكرة.",
    questionCount: 700,
    icon: Hash,
  },
  {
    name: "PHP",
    href: "/quiz/php",
    description: "النماذج والجلسات وقواعد البيانات وأمان تطبيقات الويب.",
    questionCount: 600,
    icon: Globe,
  },
  {
    name: "Python",
    href: "/quiz/python",
    description: "بنية اللغة والمجموعات والكائنات والمكتبة القياسية.",
    questionCount: 900,
    icon: Terminal,
  },
  {
    name: "SQL",
    href: "/quiz/sql",
    description: "الاستعلامات والجداول والربط والتجميع وأمان قواعد البيانات.",
    questionCount: 500,
    icon: Database,
  },
];

// مزايا تجربة الاختبار المعروضة في الترويسة.
const FEATURES = [
  { label: "تصحيح فوري", icon: Zap },
  { label: "تفسير لكل إجابة", icon: Lightbulb },
  { label: "خلط جديد كل محاولة", icon: Shuffle },
] as const;

export default function QuizIndexPage() {
  return (
    <AppShell
      active="quiz"
      title="الاختبارات"
      description="اختبر فهمك للغات البرمجة بأسئلة تفاعلية مع تصحيح فوري وتفسير واضح لكل إجابة."
    >
      <div
        className="mx-auto w-full max-w-5xl rounded-3xl p-4 shadow-sm sm:p-7"
        style={{ backgroundColor: COLORS.background, color: COLORS.ink }}
      >
        {/* ترويسة أنيقة تقدّم صفحة الاختبارات ومزاياها باختصار */}
        <div
          className="relative overflow-hidden rounded-3xl px-5 py-7 text-center sm:px-8 sm:py-9"
          style={{
            background: `linear-gradient(135deg, ${COLORS.ink} 0%, ${COLORS.primary} 100%)`,
            color: COLORS.background,
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full opacity-20"
            style={{ backgroundColor: COLORS.surfaceSoft }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-14 -right-8 h-40 w-40 rounded-full opacity-15"
            style={{ backgroundColor: COLORS.highlight }}
          />
          <div className="relative">
            <span
              className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl shadow-lg"
              style={{ backgroundColor: COLORS.highlight, color: COLORS.ink }}
            >
              <ListChecks aria-hidden size={34} />
            </span>
            <h2 className="text-2xl font-extrabold sm:text-3xl">الاختبارات</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-7 sm:text-base sm:leading-8">
              اختر لغتك وابدأ اختباراً تفاعلياً بمستوى الصعوبة الذي يناسبك،
              وتعلّم من تفسير كل إجابة خطوة بخطوة.
            </p>
            <ul className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-bold sm:text-sm">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li
                    key={feature.label}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5"
                    style={{ backgroundColor: "rgba(247, 241, 229, 0.16)" }}
                  >
                    <Icon aria-hidden size={15} />
                    {feature.label}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <h3 className="mb-1 mt-7 flex items-center gap-2 text-lg font-extrabold">
          <ListChecks aria-hidden size={21} style={{ color: COLORS.primary }} />
          اختر لغة الاختبار
        </h3>
        <p className="mb-4 text-sm leading-7">
          لكل لغة اختبارها المستقل بمستويات سهل ومتوسط وصعب، وستُخلط الأسئلة
          والخيارات في كل محاولة.
        </p>

        {/* شبكة بطاقات اللغات، وكل بطاقة رابط كامل لصفحة اختبارها */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUIZ_LANGUAGES.map((language) => {
            const Icon = language.icon;
            return (
              <Link
                key={language.href}
                href={language.href}
                aria-label={`ابدأ اختبار ${language.name}`}
                className="group flex min-h-52 flex-col items-start gap-2 rounded-2xl border-2 bg-white p-5 text-right outline-none transition hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{
                  borderColor: COLORS.surfaceSoft,
                  boxShadow: "0 2px 8px rgba(40, 51, 43, 0.06)",
                  color: COLORS.ink,
                }}
              >
                <span
                  className="grid h-12 w-12 place-items-center rounded-xl transition group-hover:scale-105"
                  style={{ backgroundColor: COLORS.highlight, color: COLORS.primary }}
                >
                  <Icon aria-hidden size={25} />
                </span>
                <span dir="ltr" className="text-xl font-extrabold leading-7">
                  {language.name}
                </span>
                <span className="flex-1 text-sm leading-6">{language.description}</span>
                <span
                  className="rounded-full px-2.5 py-1 text-xs font-extrabold"
                  style={{ backgroundColor: COLORS.background, color: COLORS.primary }}
                >
                  {language.questionCount} سؤال
                </span>
                <span
                  className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold text-white transition group-hover:opacity-90"
                  style={{
                    background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.ink} 100%)`,
                  }}
                >
                  ابدأ الاختبار
                  <ArrowLeft aria-hidden size={17} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
