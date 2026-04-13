import { lessons } from "../lessons";
import { referenceEntries } from "../reference/entries";

test("ships at least ten beginner lessons with quizzes and challenges", () => {
  expect(lessons).toHaveLength(10);
  expect(lessons.every((lesson) => lesson.quiz.questions.length > 0)).toBe(true);
  expect(lessons.every((lesson) => lesson.challenge.prompt.length > 0)).toBe(true);
  expect(referenceEntries.length).toBeGreaterThan(12);
});
