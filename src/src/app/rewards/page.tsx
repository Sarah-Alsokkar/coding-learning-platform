"use client";

import Link from "next/link";
import { ArrowLeft, Award, Flame, LockKeyhole, Medal, Sparkles, Target, Trophy, Zap } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { useLearningProgress } from "@/components/progress-provider";
import { courses } from "@/lib/curriculum";

const levels = [
  { name: "مستكشف", xp: 0 },
  { name: "متدرّب", xp: 100 },
  { name: "ممارس", xp: 250 },
  { name: "صانع", xp: 500 },
  { name: "متخصص", xp: 900 },
];

function localDateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function RewardsPage() {
  const { progress } = useLearningProgress();
  const levelIndex = levels.reduce((current, level, index) => progress.xp >= level.xp ? index : current, 0);
  const currentLevel = levels[levelIndex];
  const nextLevel = levels[levelIndex + 1];
  const levelProgress = nextLevel ? Math.min(100, Math.round(((progress.xp - currentLevel.xp) / (nextLevel.xp - currentLevel.xp)) * 100)) : 100;
  const now = new Date();
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setDate(now.getDate() - (6 - index));
    return { key: localDateKey(date), label: new Intl.DateTimeFormat("ar", { weekday: "short" }).format(date), date: new Intl.DateTimeFormat("ar", { day: "numeric" }).format(date) };
  });
  const weeklyCount = weekDays.filter((day) => progress.studyDays.includes(day.key)).length;
  const bestQuiz = Math.max(0, ...Object.values(progress.quizBestScores));
  const finishedCourse = courses.some((course) => course.lessons.every((lesson) => progress.completedLessons.includes(lesson.slug)));
  const badges = [
    { title: "أول خطوة", description: "أكمل أول درس", unlocked: progress.completedLessons.length >= 1, icon: Sparkles, color: "#d68143" },
    { title: "مئة نقطة", description: "اجمع 100 نقطة خبرة", unlocked: progress.xp >= 100, icon: Zap, color: "#b18a2d" },
    { title: "أسبوع منضبط", description: "حافظ على سلسلة 3 أيام", unlocked: progress.bestStreak >= 3, icon: Flame, color: "#d66349" },
    { title: "درجة كاملة", description: "احصل على 100% في اختبار", unlocked: bestQuiz === 100, icon: Medal, color: "#627da5" },
    { title: "أكملت مسارًا", description: "أنهِ جميع دروس أحد المسارات", unlocked: finishedCourse, icon: Trophy, color: "#9b7b43" },
  ];

  return (
    <AppShell active="rewards" title="الإنجازات والجوائز" description="كل درس يضيف خبرة، وكل يوم دراسة يبني عادة جديدة.">
      <section className="rewards-overview">
        <article className="level-card"><div className="level-symbol"><Award /></div><div className="level-copy"><span>مستواك الحالي</span><h2>{currentLevel.name}</h2><p>{progress.xp} XP {nextLevel ? `من ${nextLevel.xp} XP للمستوى التالي` : "· أعلى مستوى"}</p><div className="level-track"><span style={{ width: `${levelProgress}%` }} /></div></div><div className="level-number">{String(levelIndex + 1).padStart(2, "0")}</div></article>
        <article className="streak-card"><div className="streak-card-top"><span className="streak-flame"><Flame fill="currentColor" /></span><span>أفضل سلسلة: {progress.bestStreak} أيام</span></div><strong>{progress.streak}<small> يومًا</small></strong><p>تعلّم اليوم للحفاظ على إيقاعك.</p><Link href="/courses">ابدأ درسًا <ArrowLeft size={15} /></Link></article>
      </section>

      <section className="weekly-section">
        <div className="section-heading"><div><h2>نشاط هذا الأسبوع</h2><p>هدفك 5 أيام تعلّم في الأسبوع.</p></div><span className="week-counter">{weeklyCount} / 5 أيام</span></div>
        <div className="week-activity" aria-label={`${weeklyCount} أيام دراسة هذا الأسبوع`}>
          {weekDays.map((day) => {
            const active = progress.studyDays.includes(day.key);
            return <div className={`week-day${active ? " active" : ""}`} key={day.key}><span>{day.label}</span><strong>{active ? <Flame size={16} fill="currentColor" /> : day.date}</strong></div>;
          })}
        </div>
        <div className="weekly-goal-track"><span style={{ width: `${Math.min(100, (weeklyCount / 5) * 100)}%` }} /></div>
      </section>

      <section className="badges-section">
        <div className="section-heading"><div><h2>مجموعة الشارات</h2><p>افتح الشارات عبر التعلّم والاستمرار.</p></div><span className="week-counter">{badges.filter((badge) => badge.unlocked).length} / {badges.length} مفتوحة</span></div>
        <div className="badge-grid">
          {badges.map(({ title, description, unlocked, icon: Icon, color }) => <article className={`badge-card${unlocked ? " unlocked" : " locked"}`} key={title}><div className="badge-icon" style={{ color: unlocked ? color : undefined }}><Icon />{!unlocked && <LockKeyhole className="badge-lock" />}</div><strong>{title}</strong><p>{description}</p><span>{unlocked ? "تم الفتح" : "غير مفتوحة"}</span></article>)}
        </div>
      </section>

      <section className="reward-next-step"><span className="stat-icon green"><Target /></span><div><strong>خطوتك القادمة</strong><p>{progress.completedLessons.length ? "أكمل اختبارًا أو ابدأ درسًا جديدًا لزيادة خبرتك." : "ابدأ أول درس لتحصل على نقاط الخبرة وتفتح أول شارة."}</p></div><Link className="button-primary" href={progress.completedLessons.length ? "/quiz" : "/courses"}>{progress.completedLessons.length ? "ابدأ اختبارًا" : "اختر مسارًا"} <ArrowLeft /></Link></section>
    </AppShell>
  );
}
