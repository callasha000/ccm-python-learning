import type { ReferenceEntry, ReferenceTopic } from "@/content/schema";

export function filterReference(
  entries: ReferenceEntry[],
  query: string,
  topic?: ReferenceTopic | "all",
) {
  const normalizedQuery = query.trim().toLowerCase();

  return entries.filter((entry) => {
    if (topic && topic !== "all" && entry.topic !== topic) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      entry.title,
      entry.summary,
      entry.syntax,
      entry.topic,
      ...entry.keywords,
    ].join(" ");

    return haystack.toLowerCase().includes(normalizedQuery);
  });
}
