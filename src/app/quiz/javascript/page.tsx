"use client";

// صفحة اختبار JavaScript على المسار /quiz/javascript.
// اختيار مستوى الصعوبة فقط، ثم تُعرض كل أسئلة المستوى مخلوطة دون تكرار،
// مع تصحيح فوري وتفسير، وحفظ أفضل نتيجة لكل مستوى بمفتاح تخزين مستقل.

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Braces,
  Check,
  ChevronDown,
  CircleHelp,
  Flame,
  Gauge,
  Layers,
  Lightbulb,
  ListChecks,
  Play,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Sprout,
  Trophy,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { javascriptQuestions, type JavaScriptQuestion } from "@/lib/quiz/javascript-questions";

// لوحة الألوان المعتمدة لصفحة الاختبارات.
const COLORS = {
  ink: "#28332B", // النص والعناوين
  primary: "#53634C", // اللون الأساسي والأزرار
  secondary: "#879477", // الحدود والعناصر الثانوية (لا يُستخدم نصاً صغيراً)
  surfaceSoft: "#B8B99A", // أسطح ثانوية
  highlight: "#E1D8BC", // تمييز خفيف
  background: "#F7F1E5", // خلفية الصفحة
  success: "#2E7D4F", // لون نجاح وظيفي متناسق مع اللوحة
  successBg: "#E4F0E4",
  danger: "#B3402E", // لون خطأ وظيفي متناسق مع اللوحة
  dangerBg: "#F7E6E0",
} as const;

const BEST_KEY = "madar-javascript-quiz-best-v1";

// نشتق نوع الصعوبة من نوع السؤال نفسه حتى لا نعتمد على تصديرات إضافية.
type JavaScriptDifficulty = JavaScriptQuestion["difficulty"];
type DifficultyFilter = "all" | JavaScriptDifficulty;
type Screen = "setup" | "quiz" | "result";
type ReviewFilter = "all" | "wrong";

// سؤال جاهز للمحاولة بعد خلط خياراته، مع تتبع موضع الإجابة الصحيحة الجديد.
type PreparedQuestion = {
  question: JavaScriptQuestion;
  options: string[];
  correctIndex: number;
};

// أفضل نتيجة لمستوى واحد؛ correct وtotal اختياريان توافقاً مع قيم قديمة مخزنة كنسبة فقط.
type BestResult = { percent: number; correct?: number; total?: number };
type BestMap = Partial<Record<DifficultyFilter, BestResult>>;

const difficultyLabels: Record<JavaScriptDifficulty, string> = {
  easy: "سهل Easy",
  medium: "متوسط Medium",
  hard: "صعب Hard",
};

type LevelOption = {
  value: DifficultyFilter;
  title: string;
  english: string;
  description: string;
  icon: LucideIcon;
};

// بطاقات المستويات المعروضة للمستخدم، مع وصف قصير يوضح طبيعة كل مستوى.
const LEVEL_OPTIONS: LevelOption[] = [
  {
    value: "all",
    title: "الكل",
    english: "All Levels",
    description: "تجربة شاملة تجمع الأسئلة السهلة والمتوسطة والصعبة معاً.",
    icon: Layers,
  },
  {
    value: "easy",
    title: "سهل",
    english: "Easy",
    description: "أساسيات المحددات والألوان ونموذج الصندوق، بداية مثالية للانطلاق.",
    icon: Sprout,
  },
  {
    value: "medium",
    title: "متوسط",
    english: "Medium",
    description: "تطبيق أعمق على Flexbox وGrid والتخطيط والتصميم المتجاوب.",
    icon: Gauge,
  },
  {
    value: "hard",
    title: "صعب",
    english: "Hard",
    description: "تحديات دقيقة في التفاصيل والسلوكيات المتقدمة وإمكانية الوصول.",
    icon: Flame,
  },
];

// خلط Fisher–Yates دون تعديل المصفوفة الأصلية.
function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// تجهيز محاولة كاملة: خلط كل الأسئلة دون تكرار، وخلط خيارات كل سؤال مع حفظ الإجابة.
function prepareAttempt(pool: JavaScriptQuestion[]): PreparedQuestion[] {
  return shuffle(pool).map((question) => {
    const order = shuffle(question.options.map((_, index) => index));
    return {
      question,
      options: order.map((index) => question.options[index]),
      correctIndex: order.indexOf(question.answer),
    };
  });
}

// التحقق من شكل نتيجة محفوظة واحدة قبل الوثوق بها.
function parseBestResult(value: unknown): BestResult | null {
  if (typeof value === "number") {
    // قيمة رقمية قديمة تمثل النسبة المئوية فقط.
    return value >= 0 && value <= 100 ? { percent: value } : null;
  }
  if (typeof value !== "object" || value === null || !("percent" in value)) return null;
  const { percent, correct, total } = value as Record<string, unknown>;
  if (typeof percent !== "number" || percent < 0 || percent > 100) return null;
  if (correct === undefined && total === undefined) return { percent };
  if (
    typeof correct === "number" &&
    typeof total === "number" &&
    correct >= 0 &&
    total > 0 &&
    correct <= total
  ) {
    return { percent, correct, total };
  }
  return null;
}

// قراءة أفضل النتائج لكل مستوى، مع توافق القيم القديمة:
// رقم مفرد أو كائن نتيجة واحد يُعاملان كنتيجة لمستوى «الكل».
function readBestMap(): BestMap {
  try {
    const raw = window.localStorage.getItem(BEST_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === "number") {
      const legacy = parseBestResult(parsed);
      return legacy ? { all: legacy } : {};
    }
    if (typeof parsed !== "object" || parsed === null) return {};
    if ("percent" in parsed) {
      const legacy = parseBestResult(parsed);
      return legacy ? { all: legacy } : {};
    }
    const map: BestMap = {};
    (Object.keys(parsed) as DifficultyFilter[]).forEach((key) => {
      if (key === "all" || key === "easy" || key === "medium" || key === "hard") {
        const result = parseBestResult((parsed as Record<string, unknown>)[key]);
        if (result) map[key] = result;
      }
    });
    return map;
  } catch {
    return {};
  }
}

export default function JavaScriptQuizPage() {
  const [screen, setScreen] = useState<Screen>("setup");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");
  // المستوى الذي بدأت به المحاولة الحالية، حتى تُحفظ نتيجتها في مكانها الصحيح.
  const [attemptLevel, setAttemptLevel] = useState<DifficultyFilter>("all");
  const [attempt, setAttempt] = useState<PreparedQuestion[]>([]);
  const [step, setStep] = useState(0);
  // إجابات المستخدم بمواضع الخيارات بعد الخلط، وnull تعني لم يُجب بعد.
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [bestMap, setBestMap] = useState<BestMap>({});
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const questionHeadingRef = useRef<HTMLHeadingElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setBestMap(readBestMap());
  }, []);

  // نقل التركيز إلى عنوان السؤال عند الانتقال، ليتابع مستخدم لوحة المفاتيح وقارئ الشاشة.
  useEffect(() => {
    if (screen === "quiz") questionHeadingRef.current?.focus();
    if (screen === "result") resultHeadingRef.current?.focus();
  }, [screen, step]);

  // حساب أسئلة كل مستوى من البيانات الفعلية لعرضها على البطاقات.
  const levelCounts = useMemo<Record<DifficultyFilter, number>>(() => {
    const counts: Record<DifficultyFilter, number> = {
      all: javascriptQuestions.length,
      easy: 0,
      medium: 0,
      hard: 0,
    };
    javascriptQuestions.forEach((question) => {
      counts[question.difficulty] += 1;
    });
    return counts;
  }, []);

  const pool = useMemo(
    () =>
      difficulty === "all"
        ? javascriptQuestions
        : javascriptQuestions.filter((question) => question.difficulty === difficulty),
    [difficulty],
  );

  const selectedLevel = LEVEL_OPTIONS.find((level) => level.value === difficulty);
  const selectedBest = bestMap[difficulty];
  const attemptBest = bestMap[attemptLevel];

  const current = attempt[step];
  const selected = answers[step] ?? null;
  const answered = selected !== null;
  const correctCount = attempt.reduce(
    (sum, item, index) => sum + (answers[index] === item.correctIndex ? 1 : 0),
    0,
  );
  const wrongCount = attempt.length - correctCount;
  const percent = attempt.length ? Math.round((correctCount / attempt.length) * 100) : 0;

  // عناصر المراجعة مع الاحتفاظ برقم السؤال الأصلي في المحاولة.
  const reviewItems = attempt
    .map((item, index) => ({ item, index, isCorrect: answers[index] === item.correctIndex }))
    .filter((entry) => reviewFilter === "all" || !entry.isCorrect);

  function startAttempt() {
    if (pool.length === 0) return;
    const prepared = prepareAttempt(pool);
    setAttemptLevel(difficulty);
    setAttempt(prepared);
    setAnswers(prepared.map(() => null));
    setStep(0);
    setReviewFilter("all");
    setScreen("quiz");
  }

  function chooseAnswer(index: number) {
    // قفل الخيارات بعد أول إجابة حتى لا تتغير النتيجة بعد رؤية التصحيح.
    if (answered) return;
    setAnswers((previous) => previous.map((value, i) => (i === step ? index : value)));
  }

  function finishAttempt() {
    const result: BestResult = { percent, correct: correctCount, total: attempt.length };
    const previousBest = bestMap[attemptLevel];
    if (!previousBest || percent > previousBest.percent) {
      const nextMap: BestMap = { ...bestMap, [attemptLevel]: result };
      try {
        window.localStorage.setItem(BEST_KEY, JSON.stringify(nextMap));
      } catch {
        // تجاهل فشل التخزين (وضع خاص مثلاً) دون كسر عرض النتيجة.
      }
      setBestMap(nextMap);
    }
    setReviewFilter("all");
    setScreen("result");
  }

  function formatBest(best: BestResult): string {
    return best.total !== undefined && best.correct !== undefined
      ? `${best.percent}% (${best.correct} من ${best.total})`
      : `${best.percent}%`;
  }

  return (
    <AppShell
      active="quiz"
      title="اختبار JavaScript"
      description="اختبر فهمك للغة JavaScript بأسئلة تفاعلية مع تصحيح فوري وتفسير واضح لكل إجابة."
    >
      <div
        className="mx-auto w-full max-w-4xl rounded-3xl p-4 shadow-sm sm:p-7"
        style={{ backgroundColor: COLORS.background, color: COLORS.ink }}
      >
        {screen === "setup" && (
          <section aria-labelledby="javascript-quiz-setup">
            {/* ترويسة أنيقة تقدّم الاختبار ومزاياه باختصار */}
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
                  <Braces aria-hidden size={34} />
                </span>
                <h2 id="javascript-quiz-setup" className="text-2xl font-extrabold sm:text-3xl">
                  اختبار JavaScript
                </h2>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-7 sm:text-base sm:leading-8">
                  اختبر فهمك للمتغيرات والدوال والمصفوفات والكائنات والبرمجة غير
                  المتزامنة، وتعلّم من تفسير كل إجابة خطوة بخطوة.
                </p>
                <ul className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-bold sm:text-sm">
                  <li
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5"
                    style={{ backgroundColor: "rgba(247, 241, 229, 0.16)" }}
                  >
                    <Zap aria-hidden size={15} />
                    تصحيح فوري
                  </li>
                  <li
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5"
                    style={{ backgroundColor: "rgba(247, 241, 229, 0.16)" }}
                  >
                    <Lightbulb aria-hidden size={15} />
                    تفسير لكل إجابة
                  </li>
                  <li
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5"
                    style={{ backgroundColor: "rgba(247, 241, 229, 0.16)" }}
                  >
                    <Shuffle aria-hidden size={15} />
                    خلط جديد كل محاولة
                  </li>
                </ul>
              </div>
            </div>

            <h3 className="mb-1 mt-7 flex items-center gap-2 text-lg font-extrabold">
              <ListChecks aria-hidden size={21} style={{ color: COLORS.primary }} />
              اختر مستوى الصعوبة
            </h3>
            <p className="mb-4 text-sm leading-7">
              ستُعرض أسئلة المستوى المختار كلها مخلوطة الترتيب والخيارات، سؤالاً واحداً في كل
              مرة.
            </p>

            {/* بطاقات اختيار المستوى */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label="مستوى الصعوبة">
              {LEVEL_OPTIONS.map((level) => {
                const Icon = level.icon;
                const isActive = difficulty === level.value;
                const levelBest = bestMap[level.value];
                return (
                  <button
                    key={level.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setDifficulty(level.value)}
                    className="relative flex min-h-44 flex-col items-start gap-2 rounded-2xl border-2 p-4 text-right outline-none transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2"
                    style={{
                      backgroundColor: isActive ? COLORS.highlight : "#FFFFFF",
                      borderColor: isActive ? COLORS.primary : COLORS.surfaceSoft,
                      boxShadow: isActive
                        ? `0 10px 24px rgba(40, 51, 43, 0.18)`
                        : "0 2px 8px rgba(40, 51, 43, 0.06)",
                      color: COLORS.ink,
                    }}
                  >
                    {isActive && (
                      <span
                        className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-extrabold text-white"
                        style={{ backgroundColor: COLORS.primary }}
                      >
                        <Check aria-hidden size={13} />
                        مختار
                      </span>
                    )}
                    <span
                      className="grid h-11 w-11 place-items-center rounded-xl"
                      style={{
                        backgroundColor: isActive ? COLORS.primary : COLORS.highlight,
                        color: isActive ? "#FFFFFF" : COLORS.primary,
                      }}
                    >
                      <Icon aria-hidden size={23} />
                    </span>
                    <span className="text-lg font-extrabold leading-6">
                      {level.title}
                      <span dir="ltr" className="mr-2 text-xs font-bold" style={{ color: COLORS.primary }}>
                        {level.english}
                      </span>
                    </span>
                    <span className="flex-1 text-sm leading-6">{level.description}</span>
                    <span
                      className="rounded-full px-2.5 py-1 text-xs font-extrabold"
                      style={{ backgroundColor: COLORS.background, color: COLORS.primary }}
                    >
                      {levelCounts[level.value]} سؤال
                    </span>
                    {levelBest && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold">
                        <Trophy aria-hidden size={14} style={{ color: COLORS.primary }} />
                        أفضل نتيجة: {formatBest(levelBest)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectedBest && (
              <p
                className="mt-5 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-center text-sm font-bold"
                style={{ backgroundColor: COLORS.highlight }}
                aria-live="polite"
              >
                <Trophy aria-hidden size={18} style={{ color: COLORS.primary }} />
                أفضل نتيجة سابقة في مستوى {selectedLevel?.title}: {formatBest(selectedBest)}
              </p>
            )}

            <div className="mt-7 text-center">
              <button
                type="button"
                onClick={startAttempt}
                disabled={pool.length === 0}
                className="inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-2xl px-10 py-4 text-lg font-extrabold text-white shadow-lg outline-none transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                style={{
                  background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.ink} 100%)`,
                }}
              >
                <Play aria-hidden size={23} />
                ابدأ الاختبار الآن
              </button>
              <p className="mt-3 text-sm" aria-live="polite">
                المستوى المختار: <strong>{selectedLevel?.title}</strong> ·{" "}
                {levelCounts[difficulty]} سؤال بانتظارك
              </p>
            </div>
          </section>
        )}

        {screen === "quiz" && current && (
          <section aria-labelledby="javascript-quiz-question">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
              <span className="inline-flex items-center gap-1.5">
                <CircleHelp aria-hidden size={17} style={{ color: COLORS.primary }} />
                السؤال {step + 1} من {attempt.length}
              </span>
              <span
                className="rounded-full px-3 py-1 text-xs font-extrabold"
                style={{ backgroundColor: COLORS.surfaceSoft, color: COLORS.ink }}
              >
                {difficultyLabels[current.question.difficulty]}
              </span>
            </div>

            <div
              className="mb-5 h-3 overflow-hidden rounded-full"
              style={{ backgroundColor: COLORS.highlight }}
              role="progressbar"
              aria-label="تقدم الاختبار"
              aria-valuemin={0}
              aria-valuemax={attempt.length}
              aria-valuenow={step + 1}
            >
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${((step + 1) / attempt.length) * 100}%`,
                  background: `linear-gradient(90deg, ${COLORS.secondary}, ${COLORS.primary})`,
                }}
              />
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
              <h2
                id="javascript-quiz-question"
                ref={questionHeadingRef}
                tabIndex={-1}
                className="mb-4 text-lg font-extrabold leading-8 outline-none sm:text-xl sm:leading-9"
              >
                {current.question.question}
              </h2>

              {current.question.code && (
                // عرض الكود نصاً خاماً داخل pre فقط، دون أي إدراج HTML غير آمن.
                <pre
                  dir="ltr"
                  className="mb-4 overflow-x-auto rounded-xl p-3.5 text-left font-mono text-sm leading-6"
                  style={{ backgroundColor: COLORS.ink, color: COLORS.background }}
                >
                  <code>{current.question.code}</code>
                </pre>
              )}

              <div className="grid gap-2.5" role="group" aria-label="خيارات الإجابة">
                {current.options.map((option, index) => {
                  const isSelected = selected === index;
                  const isCorrect = index === current.correctIndex;
                  let backgroundColor = "#FFFFFF";
                  let borderColor: string = COLORS.surfaceSoft;
                  if (answered && isCorrect) {
                    backgroundColor = COLORS.successBg;
                    borderColor = COLORS.success;
                  } else if (answered && isSelected && !isCorrect) {
                    backgroundColor = COLORS.dangerBg;
                    borderColor = COLORS.danger;
                  } else if (isSelected) {
                    backgroundColor = COLORS.highlight;
                    borderColor = COLORS.primary;
                  }
                  return (
                    <button
                      key={`${current.question.id}-${index}`}
                      type="button"
                      aria-pressed={isSelected}
                      disabled={answered}
                      onClick={() => chooseAnswer(index)}
                      className="flex min-h-12 items-center gap-2.5 rounded-xl border-2 px-3.5 py-3 text-right text-sm font-semibold leading-6 outline-none transition hover:-translate-y-px focus-visible:ring-2 focus-visible:ring-offset-1 disabled:cursor-default disabled:hover:translate-y-0 sm:text-base"
                      style={{ backgroundColor, borderColor, color: COLORS.ink }}
                    >
                      <span
                        aria-hidden
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-extrabold"
                        style={{ backgroundColor: COLORS.highlight, color: COLORS.ink }}
                      >
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="flex-1">{option}</span>
                      {answered && isCorrect && (
                        <span
                          className="inline-flex shrink-0 items-center gap-1 font-bold"
                          style={{ color: COLORS.success }}
                        >
                          <Check aria-hidden size={18} />
                          صحيحة
                        </span>
                      )}
                      {answered && isSelected && !isCorrect && (
                        <span
                          className="inline-flex shrink-0 items-center gap-1 font-bold"
                          style={{ color: COLORS.danger }}
                        >
                          <X aria-hidden size={18} />
                          خاطئة
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  aria-live="polite"
                  className="mt-4 rounded-xl border-2 px-4 py-3 text-sm leading-7 sm:text-base sm:leading-8"
                  style={{
                    backgroundColor:
                      selected === current.correctIndex ? COLORS.successBg : COLORS.dangerBg,
                    borderColor:
                      selected === current.correctIndex ? COLORS.success : COLORS.danger,
                  }}
                >
                  <p className="mb-1 flex items-center gap-1.5 font-extrabold">
                    {selected === current.correctIndex ? (
                      <>
                        <Check aria-hidden size={19} style={{ color: COLORS.success }} />
                        إجابة صحيحة، أحسنت
                      </>
                    ) : (
                      <>
                        <X aria-hidden size={19} style={{ color: COLORS.danger }} />
                        إجابة خاطئة — الصحيحة: {current.options[current.correctIndex]}
                      </>
                    )}
                  </p>
                  <p>{current.question.explanation}</p>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm">
                {answered ? "راجع التفسير ثم تابع إلى السؤال التالي." : "اختر إجابة لعرض التصحيح فوراً."}
              </span>
              {step < attempt.length - 1 ? (
                <button
                  type="button"
                  disabled={!answered}
                  onClick={() => setStep((value) => value + 1)}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-3 font-extrabold text-white shadow outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  style={{ backgroundColor: COLORS.primary }}
                >
                  التالي
                  <ArrowLeft aria-hidden size={18} />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!answered}
                  onClick={finishAttempt}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-3 font-extrabold text-white shadow outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  style={{ backgroundColor: COLORS.primary }}
                >
                  عرض النتيجة
                  <Check aria-hidden size={18} />
                </button>
              )}
            </div>
          </section>
        )}

        {screen === "result" && (
          <section aria-labelledby="javascript-quiz-result">
            <div aria-live="polite" className="text-center">
              <span
                className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-full shadow"
                style={{ backgroundColor: COLORS.highlight, color: COLORS.primary }}
              >
                <Trophy aria-hidden size={32} />
              </span>
              <h2
                id="javascript-quiz-result"
                ref={resultHeadingRef}
                tabIndex={-1}
                className="text-2xl font-extrabold outline-none"
              >
                نتيجتك: {percent}%
              </h2>
              <p className="mt-1 text-sm leading-7">
                مستوى {LEVEL_OPTIONS.find((level) => level.value === attemptLevel)?.title}
                {attemptBest && (
                  <>
                    {" "}
                    · أفضل نتيجة محفوظة لهذا المستوى: {formatBest(attemptBest)}
                  </>
                )}
              </p>

              <div className="mx-auto mt-5 grid max-w-lg grid-cols-3 gap-3">
                <div
                  className="rounded-2xl border-2 bg-white px-3 py-4"
                  style={{ borderColor: COLORS.success }}
                >
                  <p
                    className="flex items-center justify-center gap-1 text-2xl font-extrabold"
                    style={{ color: COLORS.success }}
                  >
                    <Check aria-hidden size={22} />
                    {correctCount}
                  </p>
                  <p className="mt-1 text-sm font-bold">إجابة صحيحة</p>
                </div>
                <div
                  className="rounded-2xl border-2 bg-white px-3 py-4"
                  style={{ borderColor: COLORS.danger }}
                >
                  <p
                    className="flex items-center justify-center gap-1 text-2xl font-extrabold"
                    style={{ color: COLORS.danger }}
                  >
                    <X aria-hidden size={22} />
                    {wrongCount}
                  </p>
                  <p className="mt-1 text-sm font-bold">إجابة خاطئة</p>
                </div>
                <div
                  className="rounded-2xl border-2 bg-white px-3 py-4"
                  style={{ borderColor: COLORS.surfaceSoft }}
                >
                  <p className="flex items-center justify-center gap-1 text-2xl font-extrabold">
                    <ListChecks aria-hidden size={22} style={{ color: COLORS.primary }} />
                    {attempt.length}
                  </p>
                  <p className="mt-1 text-sm font-bold">المجموع</p>
                </div>
              </div>
            </div>

            {/* مراجعة الإجابات: فلترة وقابلة للطي حتى تبقى خفيفة مهما كبرت المحاولة */}
            <div className="mt-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-extrabold">مراجعة الإجابات</h3>
                <div className="flex gap-2" role="group" aria-label="فلترة المراجعة">
                  <button
                    type="button"
                    aria-pressed={reviewFilter === "all"}
                    onClick={() => setReviewFilter("all")}
                    className="min-h-10 rounded-full border-2 px-4 py-1.5 text-sm font-extrabold outline-none transition focus-visible:ring-2 focus-visible:ring-offset-1"
                    style={{
                      backgroundColor: reviewFilter === "all" ? COLORS.primary : "#FFFFFF",
                      borderColor: COLORS.primary,
                      color: reviewFilter === "all" ? "#FFFFFF" : COLORS.ink,
                    }}
                  >
                    الكل ({attempt.length})
                  </button>
                  <button
                    type="button"
                    aria-pressed={reviewFilter === "wrong"}
                    onClick={() => setReviewFilter("wrong")}
                    className="min-h-10 rounded-full border-2 px-4 py-1.5 text-sm font-extrabold outline-none transition focus-visible:ring-2 focus-visible:ring-offset-1"
                    style={{
                      backgroundColor: reviewFilter === "wrong" ? COLORS.danger : "#FFFFFF",
                      borderColor: COLORS.danger,
                      color: reviewFilter === "wrong" ? "#FFFFFF" : COLORS.ink,
                    }}
                  >
                    الخطأ فقط ({wrongCount})
                  </button>
                </div>
              </div>
              <p className="mb-3 text-sm">اضغط أي سؤال لعرض إجابتك والتفسير.</p>

              {reviewItems.length === 0 ? (
                <p
                  className="flex items-center justify-center gap-2 rounded-2xl border-2 bg-white px-4 py-6 text-center font-bold"
                  style={{ borderColor: COLORS.success, color: COLORS.success }}
                >
                  <Trophy aria-hidden size={20} />
                  رائع، لا توجد إجابات خاطئة في هذه المحاولة
                </p>
              ) : (
                <div className="grid gap-2.5">
                  {reviewItems.map(({ item, index, isCorrect }) => {
                    const userAnswer = answers[index];
                    return (
                      <details
                        key={item.question.id}
                        className="group rounded-xl border-2 bg-white text-sm leading-7"
                        style={{ borderColor: isCorrect ? COLORS.success : COLORS.danger }}
                      >
                        <summary className="flex cursor-pointer list-none items-start gap-2 px-4 py-3 font-bold outline-none focus-visible:ring-2 focus-visible:ring-offset-1 [&::-webkit-details-marker]:hidden">
                          {isCorrect ? (
                            <Check
                              aria-hidden
                              size={18}
                              className="mt-1 shrink-0"
                              style={{ color: COLORS.success }}
                            />
                          ) : (
                            <X
                              aria-hidden
                              size={18}
                              className="mt-1 shrink-0"
                              style={{ color: COLORS.danger }}
                            />
                          )}
                          <span className="flex-1">
                            {index + 1}. {item.question.question}{" "}
                            <span
                              className="font-extrabold"
                              style={{ color: isCorrect ? COLORS.success : COLORS.danger }}
                            >
                              ({isCorrect ? "صحيحة" : "خاطئة"})
                            </span>
                          </span>
                          <ChevronDown
                            aria-hidden
                            size={18}
                            className="mt-1 shrink-0 transition-transform group-open:rotate-180"
                            style={{ color: COLORS.primary }}
                          />
                        </summary>
                        <div className="border-t px-4 py-3" style={{ borderColor: COLORS.highlight }}>
                          {item.question.code && (
                            <pre
                              dir="ltr"
                              className="my-2 overflow-x-auto rounded-lg p-2.5 text-left font-mono text-xs leading-5"
                              style={{ backgroundColor: COLORS.ink, color: COLORS.background }}
                            >
                              <code>{item.question.code}</code>
                            </pre>
                          )}
                          <p>
                            إجابتك:{" "}
                            <strong style={{ color: isCorrect ? COLORS.success : COLORS.danger }}>
                              {userAnswer === null || userAnswer === undefined
                                ? "دون إجابة"
                                : item.options[userAnswer]}
                            </strong>
                          </p>
                          {!isCorrect && (
                            <p>
                              الإجابة الصحيحة:{" "}
                              <strong style={{ color: COLORS.success }}>
                                {item.options[item.correctIndex]}
                              </strong>
                            </p>
                          )}
                          <p>{item.question.explanation}</p>
                        </div>
                      </details>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={startAttempt}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-3 font-extrabold text-white shadow outline-none transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{
                  background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.ink} 100%)`,
                }}
              >
                <RotateCcw aria-hidden size={18} />
                إعادة المحاولة بخلط جديد
              </button>
              <button
                type="button"
                onClick={() => setScreen("setup")}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border-2 bg-white px-6 py-3 font-extrabold outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{ borderColor: COLORS.primary, color: COLORS.ink }}
              >
                <SlidersHorizontal aria-hidden size={18} />
                العودة لتغيير المستوى
              </button>
              <Link
                href="/quiz"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl px-3 py-3 font-bold outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{ color: COLORS.primary }}
              >
                صفحة الاختبارات العامة
                <ArrowRight aria-hidden size={18} />
              </Link>
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
