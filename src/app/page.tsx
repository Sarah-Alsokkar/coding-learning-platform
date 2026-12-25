"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, Flame, Gauge, Sparkles, Trophy, Zap } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { useLearningProgress } from "@/components/progress-provider";
import { courses, getAllLessons } from "@/lib/curriculum";

export default function HomePage() {
  const { progress, hydrated } = useLearningProgress();
  const allLessons = getAllLessons();
  const nextLesson = allLessons.find(({ lesson }) => !progress.completedLessons.includes(lesson.slug)) ?? allLessons[0];
  const totalCompleted = progress.completedLessons.length;
  const totalProgress = Math.round((totalCompleted / allLessons.length) * 100);

  return (
    <AppShell active="home" title="أهلًا بعودتك إلى مدار" description="اختر خطوتك التالية، وسجّل تقدمك درسًا بعد درس.">
      <section className="hero-card learning-hero" aria-labelledby="continue-title">
        <div className="hero-copy">
          <p className="eyebrow">{nextLesson.course.language} · {nextLesson.lesson.kind === "challenge" ? "تحدٍ عملي" : "الدرس التالي"}</p>
          <h2 id="continue-title">{nextLesson.lesson.title}</h2>
          <p>{nextLesson.lesson.intro}</p>
          <Link className="button-primary" href={`/learn/${nextLesson.lesson.slug}`}>متابعة التعلّم <ArrowLeft /></Link>
        </div>
        <div className="progress-visual" aria-label={`أنجزت ${totalProgress} بالمئة من المنهج`}>
          <div className="progress-center"><strong>{hydrated ? totalProgress : 0}٪</strong><span>من الدروس</span></div>
        </div>
      </section>

      <section className="stats-grid" aria-label="إحصائيات التعلّم">
        <article className="stat-card"><span className="stat-icon green"><Zap /></span><div><strong>{progress.xp} XP</strong><span>نقاط الخبرة</span></div></article>
        <article className="stat-card"><span className="stat-icon orange"><Flame /></span><div><strong>{progress.streak} أيام</strong><span>سلسلة التعلّم · الأفضل {progress.bestStreak}</span></div></article>
        <article className="stat-card"><span className="stat-icon yellow"><Gauge /></span><div><strong>{totalCompleted} / {allLessons.length}</strong><span>دروس مكتملة</span></div></article>
      </section>

      <section className="course-section">
        <div className="section-heading"><h2>مسارات التعلّم</h2><Link href="/courses">عرض جميع المسارات <ArrowLeft /></Link></div>
        <div className="course-grid">
          {courses.map((course) => {
            const completed = course.lessons.filter((lesson) => progress.completedLessons.includes(lesson.slug)).length;
            const percent = Math.round((completed / course.lessons.length) * 100);
            const next = course.lessons.find((lesson) => !progress.completedLessons.includes(lesson.slug)) ?? course.lessons[0];
            return (
              <article className="course-card" key={course.slug}>
                <div className="course-card-top"><span className="language-icon" style={{ backgroundColor: `${course.color}24`, color: course.color }}>{course.code}</span><span className="course-level">{course.level}</span></div>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="course-progress"><div className="progress-label"><span>{completed} من {course.lessons.length} دروس</span><span>{percent}%</span></div><div className="progress-track"><span style={{ width: `${percent}%` }} /></div></div>
                <div className="course-card-footer"><span>{course.lessons.length} دروس · {course.category}</span><Link href={`/learn/${next.slug}`}>ابدأ <ArrowLeft /></Link></div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="home-bottom-grid">
        <article className="daily-card">
          <div className="daily-card-icon"><Sparkles /></div>
          <div><p className="eyebrow">تحدي اليوم</p><h2>اكتب دالة ترحّب بزائر جديد</h2><p>اختبر الدوال النصية بثلاث حالات حقيقية.</p><Link href="/practice">ابدأ التحدي <ArrowLeft /></Link></div>
          <span className="daily-xp">+40 XP</span>
        </article>
        <article className="achievement-teaser">
          <span className="stat-icon yellow"><Trophy /></span>
          <div><strong>كل خطوة تُحسب</strong><p>{progress.completedLessons.length ? "تابع لتحصل على شارات جديدة." : "أكمل أول درس وافتح شارة البداية."}</p><Link href="/rewards">صفحة الإنجازات</Link></div>
          <BookOpen className="achievement-watermark" />
        </article>
      </section>
    </AppShell>
  );
}
