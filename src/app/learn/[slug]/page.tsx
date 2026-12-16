"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Check, Circle, Clock3, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { CodeChallenge } from "@/components/code-challenge";
import { useLearningProgress } from "@/components/progress-provider";
import { findLesson } from "@/lib/curriculum";

export default function LessonPage() {
  const params = useParams<{ slug: string }>();
  const record = findLesson(params.slug);
  const { progress, completeLesson } = useLearningProgress();

  if (!record) {
    return <AppShell active="courses" title="الدرس غير موجود"><div className="empty-state"><BookOpen /><strong>لم نعثر على هذا الدرس</strong><Link href="/courses">العودة إلى المسارات</Link></div></AppShell>;
  }

  const { course, lesson } = record;
  const completed = progress.completedLessons.includes(lesson.slug);
  const lessonIndex = course.lessons.findIndex((item) => item.slug === lesson.slug);
  const previousLesson = course.lessons[lessonIndex - 1];
  const nextLesson = course.lessons[lessonIndex + 1];
  const courseCompleted = course.lessons.filter((item) => progress.completedLessons.includes(item.slug)).length;
  const coursePercent = Math.round((courseCompleted / course.lessons.length) * 100);

  return (
    <AppShell active="courses" title={course.title} description="تعلّم الفكرة، طبّقها، ثم تابع إلى الخطوة التالية.">
      <div className="lesson-layout">
        <aside className="lesson-map">
          <div className="lesson-map-heading"><span className="language-icon" style={{ backgroundColor: `${course.color}24`, color: course.color }}>{course.code}</span><div><strong>{course.language}</strong><small>{course.lessons.length} دروس في هذا المسار</small></div></div>
          <div className="lesson-map-progress"><span>تقدم المسار</span><strong>{coursePercent}%</strong><div className="progress-track"><span style={{ width: `${coursePercent}%` }} /></div></div>
          <nav className="lesson-outline" aria-label="دروس المسار">
            {course.lessons.map((item, index) => {
              const isComplete = progress.completedLessons.includes(item.slug);
              return (
                <Link className={`outline-item${item.slug === lesson.slug ? " current" : ""}`} href={`/learn/${item.slug}`} key={item.slug}>
                  <span className={`outline-status${isComplete ? " complete" : ""}`}>{isComplete ? <Check size={13} /> : <Circle size={13} />}</span>
                  <span className="outline-copy"><strong>{String(index + 1).padStart(2, "0")} · {item.title}</strong><small>{item.kind === "challenge" ? "تحدٍ عملي" : "درس"} · {item.duration} دقائق</small></span>
                </Link>
              );
            })}
          </nav>
          <Link className="lesson-quiz-link" href={`/quiz?course=${course.slug}`}><Sparkles size={15} />اختبار هذا المسار<ArrowLeft size={14} /></Link>
        </aside>

        <article className="lesson-stage">
          <div className="lesson-meta"><span>{course.category}</span><span><Clock3 size={14} />{lesson.duration} دقائق</span><span><Sparkles size={14} />{lesson.xp} XP</span>{completed && <span className="completed-tag"><Check size={13} />مكتمل</span>}</div>
          <h2>{lesson.title}</h2>
          <p className="lesson-intro">{lesson.intro}</p>
          {lesson.sections.map((section, index) => (
            <section className="lesson-section" key={`${section.title}-${index}`}>
              <h3><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</h3>
              <p>{section.body}</p>
              {section.code && <pre className="lesson-code" dir="ltr"><code>{section.code}</code></pre>}
            </section>
          ))}

          {lesson.kind === "challenge" && lesson.starterCode && lesson.functionName && lesson.tests && (
            <CodeChallenge starterCode={lesson.starterCode} functionName={lesson.functionName} tests={lesson.tests} onPassed={() => completeLesson(lesson.slug, lesson.xp)} />
          )}

          <div className="lesson-completion">
            <div className="completion-copy">{completed ? <><Check size={17} /><span><strong>أُضيف هذا الدرس إلى تقدمك</strong><small>يمكنك مراجعته في أي وقت.</small></span></> : <><Circle size={17} /><span><strong>أنهيت قراءة الدرس؟</strong><small>علّمه مكتملًا لتحصل على {lesson.xp} XP.</small></span></>}</div>
            {completed ? (nextLesson ? <Link className="button-primary" href={`/learn/${nextLesson.slug}`}>الدرس التالي <ArrowLeft /></Link> : <Link className="button-primary" href={`/quiz?course=${course.slug}`}>اختبر المسار <ArrowLeft /></Link>) : lesson.kind === "challenge" && lesson.tests ? <span className="completion-hint">اجتز جميع الاختبارات أولًا</span> : <button className="button-primary" onClick={() => completeLesson(lesson.slug, lesson.xp)} type="button">إكمال الدرس <Check /></button>}
          </div>
          <div className="lesson-neighbors">
            {previousLesson ? <Link href={`/learn/${previousLesson.slug}`}><ArrowRight size={15} /><span><small>الدرس السابق</small><strong>{previousLesson.title}</strong></span></Link> : <span />}
            {nextLesson && <Link className="next-neighbor" href={`/learn/${nextLesson.slug}`}><span><small>الدرس التالي</small><strong>{nextLesson.title}</strong></span><ArrowLeft size={15} /></Link>}
          </div>
        </article>
      </div>
    </AppShell>
  );
}
