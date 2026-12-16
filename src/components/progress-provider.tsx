"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type LearningProgress = {
  completedLessons: string[];
  xp: number;
  streak: number;
  bestStreak: number;
  lastStudyDay: string | null;
  studyDays: string[];
  quizBestScores: Record<string, number>;
  completedQuizzes: string[];
};

type ProgressContextValue = {
  progress: LearningProgress;
  hydrated: boolean;
  completeLesson: (slug: string, xp: number) => void;
  submitQuiz: (quizId: string, score: number, xp: number) => void;
  logStudy: (xp?: number) => void;
};

const storageKey = "madar-learning-progress-v1";
const initialProgress: LearningProgress = {
  completedLessons: [],
  xp: 0,
  streak: 0,
  bestStreak: 0,
  lastStudyDay: null,
  studyDays: [],
  quizBestScores: {},
  completedQuizzes: [],
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function recordActivity(progress: LearningProgress, xp: number): LearningProgress {
  const today = dateKey(new Date());
  if (progress.lastStudyDay === today) {
    return {
      ...progress,
      xp: progress.xp + xp,
      studyDays: progress.studyDays.includes(today) ? progress.studyDays : [...progress.studyDays, today],
    };
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const streak = progress.lastStudyDay === dateKey(yesterday) ? progress.streak + 1 : 1;

  return {
    ...progress,
    xp: progress.xp + xp,
    streak,
    bestStreak: Math.max(progress.bestStreak, streak),
    lastStudyDay: today,
    studyDays: progress.studyDays.includes(today) ? progress.studyDays : [...progress.studyDays, today],
  };
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(initialProgress);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<LearningProgress>;
        setProgress({ ...initialProgress, ...parsed });
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(storageKey, JSON.stringify(progress));
  }, [hydrated, progress]);

  function completeLesson(slug: string, xp: number) {
    setProgress((current) => {
      if (current.completedLessons.includes(slug)) return current;
      return {
        ...recordActivity(current, xp),
        completedLessons: [...current.completedLessons, slug],
      };
    });
  }

  function submitQuiz(quizId: string, score: number, xp: number) {
    setProgress((current) => {
      const previousBest = current.quizBestScores[quizId] ?? 0;
      const firstAttempt = !current.completedQuizzes.includes(quizId);
      const improved = score > previousBest;
      const awardedXp = firstAttempt ? Math.round(xp * score / 100) : improved ? Math.round(xp * (score - previousBest) / 100) : 0;
      const next = recordActivity(current, awardedXp);
      return {
        ...next,
        quizBestScores: { ...current.quizBestScores, [quizId]: Math.max(previousBest, score) },
        completedQuizzes: firstAttempt ? [...current.completedQuizzes, quizId] : current.completedQuizzes,
      };
    });
  }

  function logStudy(xp = 0) {
    setProgress((current) => recordActivity(current, xp));
  }

  return (
    <ProgressContext.Provider value={{ progress, hydrated, completeLesson, submitQuiz, logStudy }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useLearningProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useLearningProgress must be used inside ProgressProvider");
  return context;
}
