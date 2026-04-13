import {
  createEmptyLessonProgress,
  createEmptyProgress,
  type LessonProgressPatch,
  type ProgressState,
} from "./progress-types";

export const PROGRESS_STORAGE_KEY = "python-field-notes-progress";

function getStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage;
}

function normalizeProgress(value: unknown): ProgressState {
  const empty = createEmptyProgress();

  if (!value || typeof value !== "object") {
    return empty;
  }

  const lessonsValue = Reflect.get(value, "lessons");
  if (!lessonsValue || typeof lessonsValue !== "object") {
    return empty;
  }

  const lessons = Object.fromEntries(
    Object.entries(lessonsValue).map(([slug, lesson]) => {
      const lessonRecord =
        lesson && typeof lesson === "object" ? lesson : createEmptyLessonProgress();

      return [
        slug,
        {
          lessonComplete: Boolean(Reflect.get(lessonRecord, "lessonComplete")),
          quizComplete: Boolean(Reflect.get(lessonRecord, "quizComplete")),
          challengeComplete: Boolean(Reflect.get(lessonRecord, "challengeComplete")),
        },
      ];
    }),
  );

  return { lessons };
}

export function loadProgress(storage: Storage | null = getStorage()) {
  if (!storage) {
    return createEmptyProgress();
  }

  const raw = storage.getItem(PROGRESS_STORAGE_KEY);
  if (!raw) {
    return createEmptyProgress();
  }

  try {
    const parsed = JSON.parse(raw);
    return normalizeProgress(parsed);
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(
  progress: ProgressState,
  storage: Storage | null = getStorage(),
) {
  const normalized = normalizeProgress(progress);

  if (storage) {
    storage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(normalized));
  }

  return normalized;
}

export function saveLessonCompletion(
  lessonSlug: string,
  patch: LessonProgressPatch,
  storage: Storage | null = getStorage(),
) {
  const current = loadProgress(storage);
  const next = {
    ...current,
    lessons: {
      ...current.lessons,
      [lessonSlug]: {
        ...createEmptyLessonProgress(),
        ...current.lessons[lessonSlug],
        ...patch,
      },
    },
  };

  return saveProgress(next, storage);
}
