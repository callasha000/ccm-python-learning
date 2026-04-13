import type { Lesson } from "@/content/schema";
import type { ProgressState } from "./progress-types";

export type DashboardMetrics = {
  completedLessons: number;
  completedQuizzes: number;
  completedChallenges: number;
  totalLessons: number;
  completionPercent: number;
  nextLesson: Lesson | null;
};

export function getCompletedLessonCount(progress: ProgressState) {
  return Object.values(progress.lessons).filter((lesson) => lesson.lessonComplete).length;
}

export function getCompletedQuizCount(progress: ProgressState) {
  return Object.values(progress.lessons).filter((lesson) => lesson.quizComplete).length;
}

export function getCompletedChallengeCount(progress: ProgressState) {
  return Object.values(progress.lessons).filter((lesson) => lesson.challengeComplete).length;
}

export function getNextLesson(lessons: Lesson[], progress: ProgressState) {
  return lessons.find((lesson) => !progress.lessons[lesson.slug]?.lessonComplete) ?? null;
}

export function getDashboardMetrics(lessons: Lesson[], progress: ProgressState): DashboardMetrics {
  const totalLessons = lessons.length;
  const completedLessons = getCompletedLessonCount(progress);
  const completedQuizzes = getCompletedQuizCount(progress);
  const completedChallenges = getCompletedChallengeCount(progress);

  return {
    completedLessons,
    completedQuizzes,
    completedChallenges,
    totalLessons,
    completionPercent:
      totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100),
    nextLesson: getNextLesson(lessons, progress),
  };
}
