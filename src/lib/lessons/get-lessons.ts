import { lessons } from "@/content/lessons";

export function getLessons() {
  return lessons;
}

export function getLessonSlugs() {
  return lessons.map((lesson) => lesson.slug);
}
