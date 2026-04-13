import { lessons } from "@/content/lessons";

export function getLessonBySlug(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug) ?? null;
}
