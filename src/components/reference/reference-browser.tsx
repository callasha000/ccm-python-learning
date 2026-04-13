"use client";

import { useDeferredValue, useState } from "react";
import type { ReferenceEntry, ReferenceTopic } from "@/content/schema";
import { filterReference } from "@/lib/reference/filter-reference";
import { ReferenceCard } from "./reference-card";
import { ReferenceSearch } from "./reference-search";

type ReferenceBrowserProps = {
  entries: ReferenceEntry[];
  lessonTitleBySlug: Record<string, string>;
};

export function ReferenceBrowser({
  entries,
  lessonTitleBySlug,
}: ReferenceBrowserProps) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<ReferenceTopic | "all">("all");
  const deferredQuery = useDeferredValue(query);
  const topics = Array.from(new Set(entries.map((entry) => entry.topic)));
  const filteredEntries = filterReference(entries, deferredQuery, topic);

  return (
    <section className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <ReferenceSearch query={query} onQueryChange={setQuery} />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTopic("all")}
            className={
              topic === "all"
                ? "rounded-full bg-[var(--accent-deep)] px-4 py-2 text-sm font-semibold text-[var(--paper)]"
                : "rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--muted-ink)]"
            }
          >
            All topics
          </button>
          {topics.map((nextTopic) => (
            <button
              key={nextTopic}
              type="button"
              onClick={() => setTopic(nextTopic)}
              className={
                topic === nextTopic
                  ? "rounded-full bg-[var(--accent-deep)] px-4 py-2 text-sm font-semibold text-[var(--paper)]"
                  : "rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--muted-ink)]"
              }
            >
              {nextTopic}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-[var(--muted-ink)]">
        Showing {filteredEntries.length} reference entries
      </p>

      <div className="grid gap-4 xl:grid-cols-2">
        {filteredEntries.map((entry) => (
          <ReferenceCard
            key={entry.slug}
            entry={entry}
            lessonTitleBySlug={lessonTitleBySlug}
          />
        ))}
      </div>
    </section>
  );
}
