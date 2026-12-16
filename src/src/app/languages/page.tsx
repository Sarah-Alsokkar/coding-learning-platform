import Link from "next/link";
import { ArrowLeft, BookOpen, Check, Clock3 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { courses, languageCatalog } from "@/lib/curriculum";

export default function LanguagesPage() {
  const activeLanguages = languageCatalog.filter((language) => language.available);
  const upcomingLanguages = languageCatalog.filter((language) => !language.available);

  return (
    <AppShell active="languages" title="لغات البرمجة" description="تعلّم اللغة من خلال دروس قصيرة وتطبيقات عملية.">
      <section className="language-group">
        <div className="section-heading"><h2>متاحة للتعلّم الآن</h2><span className="catalog-count">{activeLanguages.length} مسارات</span></div>
        <div className="language-grid">
          {activeLanguages.map((language) => {
            const course = courses.find((item) => item.slug === language.slug);
            if (!course) return null;
            return (
              <Link className="language-card" href={`/courses#course-${course.slug}`} key={language.slug}>
                <span className="language-icon" style={{ backgroundColor: `${language.color}22`, color: language.color }}>{language.symbol}</span>
                <span className="language-card-copy"><strong>{language.name}</strong><small>{course.lessons.length} دروس · {course.category}</small></span>
                <Check className="language-status" size={16} />
                <ArrowLeft className="language-arrow" size={16} />
              </Link>
            );
          })}
        </div>
      </section>
      <section className="language-group upcoming-group">
        <div className="section-heading"><h2>قريبًا</h2><span className="catalog-count">{upcomingLanguages.length} لغات</span></div>
        <div className="language-grid">
          {upcomingLanguages.map((language) => (
            <article className="language-card upcoming-language" key={language.slug}>
              <span className="language-icon" style={{ backgroundColor: `${language.color}22`, color: language.color }}>{language.symbol}</span>
              <span className="language-card-copy"><strong>{language.name}</strong><small>{language.group}</small></span>
              <span className="coming-label"><Clock3 size={13} />قريبًا</span>
            </article>
          ))}
        </div>
      </section>
      <aside className="catalog-note"><BookOpen /><p><strong>منهج يتوسع باستمرار</strong><span>المسارات المتاحة الآن تحتوي دروسًا مكتوبة وتمارين. اللغات التي تحمل علامة «قريبًا» ظاهرة في الكتالوج فقط ولم يُنشر منهجها بعد.</span></p><Link href="/courses">استكشف المسارات <ArrowLeft size={15} /></Link></aside>
    </AppShell>
  );
}
