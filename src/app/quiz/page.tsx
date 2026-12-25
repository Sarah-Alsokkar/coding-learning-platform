"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CircleHelp, RotateCcw, Sparkles, Trophy, X } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { useLearningProgress } from "@/components/progress-provider";
import { courses, quizQuestions } from "@/lib/curriculum";

function QuizFlow() {
  const searchParams = useSearchParams();
  const courseFilter = searchParams.get("course") ?? "all";
  const selectedCourse = courses.find((course) => course.slug === courseFilter);
  const questions = quizQuestions.filter((question) => !selectedCourse || question.courseSlug === selectedCourse.slug);
  const quizId = selectedCourse?.slug ?? "general";
  const { progress, submitQuiz } = useLearningProgress();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<number | null>(null);

  const score = Math.round((questions.reduce((correct, question, index) => correct + (answers[index] === question.answer ? 1 : 0), 0) / questions.length) * 100);
  const bestScore = progress.quizBestScores[quizId] ?? 0;

  function finishQuiz() {
    const finalScore = score;
    submitQuiz(quizId, finalScore, 50);
    setResult(finalScore);
  }

  function restartQuiz() {
    setStep(0);
    setAnswers({});
    setResult(null);
  }

  return (
    <AppShell active="quiz" title="اختبر ما تعلّمته" description={selectedCourse ? `اختبار قصير لمسار ${selectedCourse.language}.` : "أسئلة متنوعة من المسارات المتاحة. اختر إجابتك وتعلّم من التفسير."}>
      <div className="quiz-layout">
        {result === null && questions.length > 0 ? (
          <section className="quiz-card" aria-labelledby="quiz-question">
            <div className="quiz-topline"><span className="quiz-label"><CircleHelp size={16} />اختبار قصير</span><span>{step + 1} / {questions.length}</span></div>
            <div className="quiz-progress"><span style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div>
            <p className="quiz-topic">{courses.find((course) => course.slug === questions[step].courseSlug)?.language}</p>
            <h2 id="quiz-question">{questions[step].question}</h2>
            <div className="quiz-options">
              {questions[step].options.map((option, index) => {
                const isSelected = answers[step] === index;
                return <button aria-pressed={isSelected} className={`quiz-option${isSelected ? " selected" : ""}`} key={option} onClick={() => setAnswers((current) => ({ ...current, [step]: index }))} type="button"><span className="option-marker">{String.fromCharCode(65 + index)}</span><span>{option}</span>{isSelected && <Check size={17} />}</button>;
              })}
            </div>
            <div className="quiz-actions">
              <span>{bestScore ? `أفضل نتيجة سابقة: ${bestScore}%` : "أجب عن جميع الأسئلة لإظهار النتيجة."}</span>
              {step > 0 && <button className="text-button" onClick={() => setStep((current) => current - 1)} type="button"><ArrowRight />السابق</button>}
              {step < questions.length - 1 ? <button className="button-primary" disabled={answers[step] === undefined} onClick={() => setStep((current) => current + 1)} type="button">التالي <ArrowLeft /></button> : <button className="button-primary" disabled={answers[step] === undefined} onClick={finishQuiz} type="button">إنهاء الاختبار <Check /></button>}
            </div>
          </section>
        ) : result !== null ? (
          <section className="quiz-result" aria-live="polite">
            <div className={`result-medal${result >= 80 ? " success" : ""}`}>{result >= 80 ? <Trophy /> : <Sparkles />}</div>
            <p className="eyebrow">اكتمل الاختبار</p>
            <h2>{result >= 80 ? "أداء رائع، استمر!" : "بداية جيدة، راجع الإجابات وحاول مجددًا."}</h2>
            <div className="result-score"><strong>{result}%</strong><span>{Math.round((result / 100) * questions.length)} من {questions.length} إجابات صحيحة</span></div>
            <p className="result-best">أفضل نتيجة لك: {Math.max(bestScore, result)}% · النقاط تُمنح على الإجابات الصحيحة فقط.</p>
            <div className="quiz-review">
              {questions.map((question, index) => <article className={`review-row${answers[index] === question.answer ? " correct" : " incorrect"}`} key={`${question.courseSlug}-${index}`}><span className="review-icon">{answers[index] === question.answer ? <Check size={15} /> : <X size={15} />}</span><div><strong>{question.question}</strong><p>{question.explanation}</p><small>الإجابة الصحيحة: {question.options[question.answer]}</small></div></article>)}
            </div>
            <div className="result-actions"><button className="button-secondary" onClick={restartQuiz} type="button"><RotateCcw size={16} />إعادة المحاولة</button><Link className="button-primary" href="/courses">اختر مسارًا آخر <ArrowLeft /></Link></div>
          </section>
        ) : <div className="empty-state"><CircleHelp /><strong>لا توجد أسئلة لهذا المسار بعد</strong><Link href="/courses">العودة إلى المسارات</Link></div>}
      </div>
    </AppShell>
  );
}

export default function QuizPage() {
  return <Suspense fallback={<div className="page-loading">جارٍ تجهيز الاختبار...</div>}><QuizFlow /></Suspense>;
}
