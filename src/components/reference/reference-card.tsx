import Link from "next/link";
import type { ReferenceEntry } from "@/content/schema";

type ReferenceCardProps = {
  entry: ReferenceEntry;
  lessonTitleBySlug: Record<string, string>;
};

export function ReferenceCard({
  entry,
  lessonTitleBySlug,
}: ReferenceCardProps) {
  return (
    <article className="rounded-[1.75rem] border border-black/10 bg-white/80 p-6 shadow-[0_18px_45px_rgba(71,61,36,0.08)]">
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-[var(--paper)] px-3 py-1 text-xs font-mono uppercase tracking-[0.24em] text-[var(--muted-ink)]">
          {entry.topic}
        </span>
        <h2 className="font-display text-2xl">{entry.title}</h2>
      </div>
      <p className="mt-4 leading-7 text-[var(--muted-ink)]">{entry.summary}</p>
      <pre className="mt-4 overflow-x-auto rounded-[1.25rem] bg-[var(--ink)] px-4 py-3 text-sm text-[var(--paper)]">
        <code>{entry.syntax}</code>
      </pre>
      <div className="mt-4 flex flex-wrap gap-2">
        {entry.keywords.map((keyword) => (
          <span
            key={keyword}
            className="rounded-full bg-[rgba(28,107,98,0.12)] px-3 py-1 text-sm text-[var(--accent-deep)]"
          >
            {keyword}
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        {entry.lessonSlugs.map((lessonSlug) => (
          <Link
            key={lessonSlug}
            href={`/lessons/${lessonSlug}`}
            className="rounded-full border border-[var(--accent-deep)]/20 bg-white px-4 py-2 text-sm font-medium text-[var(--accent-deep)]"
          >
            {lessonTitleBySlug[lessonSlug] ?? lessonSlug}
          </Link>
        ))}
      </div>
    </article>
  );
}
