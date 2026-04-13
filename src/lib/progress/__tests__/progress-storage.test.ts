import { loadProgress, saveLessonCompletion } from "../progress-storage";

beforeEach(() => {
  window.localStorage.clear();
});

test("persists lesson completion in localStorage", () => {
  saveLessonCompletion("python-intro", { lessonComplete: true });

  expect(loadProgress().lessons["python-intro"]?.lessonComplete).toBe(true);
});
