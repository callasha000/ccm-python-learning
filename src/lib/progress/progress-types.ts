export type LessonProgress = {
  lessonComplete: boolean;
  quizComplete: boolean;
  challengeComplete: boolean;
};

export type ProgressState = {
  lessons: Record<string, LessonProgress>;
};

export type LessonProgressPatch = Partial<LessonProgress>;

export function createEmptyProgress(): ProgressState {
  return {
    lessons: {},
  };
}

export function createEmptyLessonProgress(): LessonProgress {
  return {
    lessonComplete: false,
    quizComplete: false,
    challengeComplete: false,
  };
}
