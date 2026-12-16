"use client";

import React, { useState } from "react";
import Link from "next/link";

interface Track {
id: string;
title: string;
englishTitle: string;
description: string;
level: "مبتدئ" | "متوسط" | "متقدم";
lessonsCount: number;
duration: string;
progress: number;
skills: string[];
icon: string;
}

const TRACKS_DATA: Track[] = [
{
id: "frontend-web",
title: "تطوير واجهات الويب الحديثة",
englishTitle: "Frontend Web Development",
description:
"ابدأ من أساسيات بناء صفحات الويب وصولاً إلى تطوير تطبيقات تفاعلية متكاملة باستخدام React و Next.js.",
level: "مبتدئ",
lessonsCount: 24,
duration: "18 ساعة",
progress: 65,
skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js"],
icon: "🌐",
},
{
id: "backend-api",
title: "تطوير الخلفية وقواعد البيانات",
englishTitle: "Backend & Databases",
description:
"تعلّم بناء الخوادم، تصميم قواعد البيانات العلائقية، وبناء واجهات برمجة التطبيقات REST APIs بأمان وكفاءة.",
level: "متوسط",
lessonsCount: 20,
duration: "22 ساعة",
progress: 30,
skills: ["Node.js", "PostgreSQL", "Prisma", "REST API", "Authentication"],
icon: "⚙️",
},
{
id: "python-programming",
title: "أساسيات البرمجة وحل المشكلات بـ Python",
englishTitle: "Python & Problem Solving",
description:
"مدخل عملي لفهم المنطق البرمجي، هياكل البيانات، والخوارزميات خطوة بخطوة مع تمارين تطبيقية.",
level: "مبتدئ",
lessonsCount: 18,
duration: "14 ساعة",
progress: 100,
skills: ["Python", "Algorithms", "Data Structures", "OOP"],
icon: "🐍",
},
{
id: "fullstack-engineering",
title: "مسار المطور المتكامل",
englishTitle: "Full-Stack Engineering",
description:
"اربط الواجهة الأمامية بالخلفية وأطلق مشاريع حقيقية كاملة من الصفر وحتى النشر على السحابة.",
level: "متقدم",
lessonsCount: 32,
duration: "35 ساعة",
progress: 0,
skills: ["Next.js", "Prisma", "Git & GitHub", "Deployment", "Testing"],
icon: "🚀",
},
];

export default function TracksPage() {
const [selectedLevel, setSelectedLevel] = useState<string>("الكل");
const [searchQuery, setSearchQuery] = useState<string>("");

const levels = ["الكل", "مبتدئ", "متوسط", "متقدم"];

const filteredTracks = TRACKS_DATA.filter((track) => {
const matchesLevel =
selectedLevel === "الكل" || track.level === selectedLevel;
const matchesSearch =
track.title.includes(searchQuery) ||
track.englishTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
track.skills.some((skill) =>
skill.toLowerCase().includes(searchQuery.toLowerCase())
);
return matchesLevel && matchesSearch;
});

return (
<div
dir="rtl"
className="min-h-screen bg-[#F7F1E5] text-[#28332B] py-10 px-4 sm:px-8"
>
<div className="max-w-6xl mx-auto">
{/* رأس الصفحة */}
<div className="text-center mb-10">
<span className="inline-block px-4 py-1.5 rounded-full bg-[#E1D8BC] text-[#53634C] text-sm font-semibold mb-3 border border-[#B8B99A]">
مسارات التعلّم المنظمة
</span>
<h1 className="text-3xl sm:text-4xl font-extrabold text-[#28332B] mb-3">
اختر مسارك البرمجي وابدأ الرحلة
</h1>
<p className="text-[#53634C] max-w-2xl mx-auto text-base sm:text-lg">
مسارات تعليمية متدرجة تأخذك من الأساسيات وحتى بناء مشاريع حقيقية خطوة بخطوة.
</p>
</div>

    {/* شريط البحث والتصفية حسب المستوى */}
    <div className="bg-[#E1D8BC]/60 p-4 rounded-2xl border border-[#B8B99A] mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
      <div className="w-full md:w-1/2">
        <input
          type="text"
          placeholder="ابحث عن مسار أو مهارة (مثل: React, Python, Prisma)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-[#F7F1E5] text-[#28332B] placeholder-[#879477] border border-[#B8B99A] focus:outline-none focus:ring-2 focus:ring-[#53634C] text-sm"
        />
      </div>

      <div className="flex flex-wrap gap-2 w-full md:w-auto justify-center">
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => setSelectedLevel(level)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              selectedLevel === level
                ? "bg-[#28332B] text-[#F7F1E5]": "bg-[#F7F1E5] text-[#28332B] border border-[#B8B99A] hover:bg-[#E1D8BC]"
            }`}
          >
            {level}
          </button>
        ))}
      </div>
    </div>

    {/* شبكة بطاقات المسارات */}
    {filteredTracks.length === 0 ? (
      <div className="text-center py-16 bg-[#E1D8BC]/50 rounded-2xl border border-[#B8B99A]">
        <p className="text-[#53634C] text-lg">
          لا توجد مسارات مطابقة لبحثك حالياً.
        </p>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTracks.map((track) => (
          <div
            key={track.id}
            className="bg-[#E1D8BC]/45 rounded-2xl border border-[#B8B99A] hover:border-[#53634C] transition overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* الشريط العلوي للبطاقة */}
              <div className="h-2 bg-[#53634C]" />

              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl bg-[#E1D8BC] border border-[#B8B99A] p-3 rounded-xl">
                      {track.icon}
                    </span>
                    <div>
                      <h2 className="text-xl font-bold text-[#28332B]">
                        {track.title}
                      </h2>
                      <span className="text-xs font-medium text-[#879477]">
                        {track.englishTitle}
                      </span>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full text-xs font-semibold shrink-0 bg-[#E1D8BC] text-[#28332B] border border-[#B8B99A]">
                    {track.level}
                  </span>
                </div>

                <p className="text-[#53634C] text-sm leading-relaxed mb-5">
                  {track.description}
                </p>

                {/* المهارات المغطاة */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {track.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-[#F7F1E5] text-[#28332B] border border-[#B8B99A] rounded-lg text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* معلومات المدة وعدد الدروس */}
                <div className="flex items-center gap-6 text-xs text-[#53634C] border-t border-[#B8B99A]/70 pt-4">
                  <span>📚 {track.lessonsCount} درس</span>
                  <span>⏱️ {track.duration}</span>
                </div>
              </div>
            </div>

            {/* شريط التقدم وزر الدخول */}
            <div className="px-6 pb-6">
              <div className="mb-4">
                <div className="flex justify-between text-xs font-medium text-[#53634C] mb-1.5">
                  <span>نسبة الإنجاز</span>
                  <span>{track.progress}%</span>
                </div>
                <div className="w-full h-2 bg-[#E1D8BC] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#879477] transition-all"
                    style={{ width: `${track.progress}%` }}
                  />
                </div>
              </div>

              <Link
                href={`/lesson?track=${track.id}`}
                className="block w-full text-center py-2.5 px-4 rounded-xl bg-[#28332B] hover:bg-[#53634C] text-[#F7F1E5] font-semibold text-sm transition"
              >
                {track.progress === 0
                  ? "ابدأ المسار الآن"
                  : track.progress === 100
                  ? "مراجعة المسار"
                  : "متابعة التعلّم"}
              </Link>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
</div>
);
}