import type { LessonSection as LessonSectionData } from "@/content/schema";

type LessonSectionProps = {
  section: LessonSectionData;
};

export function LessonSection({ section }: LessonSectionProps) {
  return (
    <section className="rounded-[1.75rem] border border-black/10 bg-white/80 p-6 shadow-[0_18px_45px_rgba(71,61,36,0.08)]">
      <h2 className="font-display text-3xl">{section.title}</h2>
      <div className="mt-4 space-y-4 leading-7 text-[var(--muted-ink)]">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {section.example ? (
        <div className="mt-5 rounded-[1.25rem] bg-[var(--ink)] px-4 py-4 text-[var(--paper)]">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--paper-deep)]">
            {section.example.caption}
          </p>
          <pre className="mt-3 overflow-x-auto text-sm leading-6">
            <code>{section.example.code}</code>
          </pre>
          {section.example.output ? (
            <p className="mt-3 border-t border-white/10 pt-3 text-sm text-[var(--paper-deep)]">
              Output: {section.example.output}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
