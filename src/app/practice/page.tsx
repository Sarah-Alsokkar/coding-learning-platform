"use client";

import Link from "next/link";
import { ArrowLeft, Check, Code2, LockKeyhole, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { CodeChallenge } from "@/components/code-challenge";
import { useLearningProgress } from "@/components/progress-provider";
import { courses } from "@/lib/curriculum";

const challenges = courses.flatMap((course) => course.lessons.filter((lesson) => lesson.kind === "challenge").map((lesson) => ({ course, lesson })));
const dailyChallenge = challenges[0];

export default function PracticePage() {
  const { progress, completeLesson } = useLearningProgress();
  const challengeComplete = progress.completedLessons.includes(dailyChallenge.lesson.slug);

  return (
    <AppShell active="practice" title="التدريب العملي" description="طبّق المفاهيم على تحديات قصيرة، واختبر الحل قبل احتسابه.">
      <section className="practice-spotlight">
        <div className="practice-spotlight-copy"><span className="challenge-kicker"><Sparkles size={15} />تحدي اليوم · JavaScript</span><h2>رسالة ترحيب لكل زائر</h2><p>اكتب دالة تعيد تحية باسم المستخدم. ثلاث حالات اختبار تنتظر الحل.</p><div className="practice-reward"><Sparkles size={15} />40 XP <span>·</span> 3 حالات اختبار</div></div>
        <div className="practice-mark" aria-hidden="true">{challengeComplete ? <Check /> : <Code2 />}</div>
      </section>

      <section className="practice-layout">
        <div className="practice-main">
          <CodeChallenge starterCode={dailyChallenge.lesson.starterCode ?? ""} functionName={dailyChallenge.lesson.functionName ?? "greet"} tests={dailyChallenge.lesson.tests ?? []} onPassed={() => completeLesson(dailyChallenge.lesson.slug, dailyChallenge.lesson.xp)} />
        </div>
        <aside className="practice-aside">
          <article className="practice-help"><div className="help-icon"><LockKeyhole size={17} /></div><strong>تنفيذ معزول</strong><p>تعمل الشيفرة داخل إطار sandbox في المتصفح، من دون وصول إلى بيانات الموقع أو واجهته.</p></article>
          <article className="practice-help"><div className="help-icon success"><Check size={17} /></div><strong>{challengeComplete ? "التحدي مكتمل" : "اجتز كل الحالات"}</strong><p>{challengeComplete ? "أُضيفت نقاط هذا التحدي إلى رصيدك." : "تظهر نتيجة كل حالة، ولا يُحتسب التحدي إلا عند نجاحها جميعًا."}</p></article>
          <div className="section-heading practice-list-heading"><h2>تحديات أخرى</h2><span>{challenges.length}</span></div>
          <div className="practice-challenge-list">
            {challenges.map(({ course, lesson }) => {
              const done = progress.completedLessons.includes(lesson.slug);
              return <Link className="practice-challenge-item" href={`/learn/${lesson.slug}`} key={lesson.slug}><span className="challenge-list-mark" style={{ color: course.color }}>{course.code}</span><span><strong>{lesson.title}</strong><small>{course.language} · {lesson.xp} XP</small></span>{done ? <Check size={15} /> : <ArrowLeft size={15} />}</Link>;
            })}
          </div>
        </aside>
      </section>
      <p className="practice-limit-note">تشغيل JavaScript هنا تجريبي ومعزول. تشغيل Python وSQL ولغات أخرى يتطلب مشغّلًا خلفيًا معزولًا.</p>
    </AppShell>
  );
}
