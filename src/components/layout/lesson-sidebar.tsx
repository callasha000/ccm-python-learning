import Link from "next/link";
import type { Lesson } from "@/content/schema";

type LessonSidebarProps = {
  lessons: Lesson[];
  currentSlug: string;
};

function linkClasses(isActive: boolean) {
  return [
    "block rounded-2xl px-4 py-3 transition-colors",
    isActive
      ? "bg-[var(--accent-deep)] text-[var(--paper)]"
      : "bg-white/75 text-[var(--muted-ink)] hover:text-[var(--accent-deep)]",
  ].join(" ");
}

export function LessonSidebar({ lessons, currentSlug }: LessonSidebarProps) {
  return (
    <aside className="space-y-4">
      <details className="rounded-[1.5rem] border border-black/10 bg-white/80 p-4 lg:hidden">
        <summary className="cursor-pointer font-semibold text-[var(--accent-deep)]">
          Lesson menu
        </summary>
        <div className="mt-4 space-y-2">
          {lessons.map((lesson, index) => (
            <Link
              key={lesson.slug}
              href={`/lessons/${lesson.slug}`}
              className={linkClasses(lesson.slug === currentSlug)}
            >
              <span className="block font-mono text-xs uppercase tracking-[0.24em] opacity-70">
                Lesson {index + 1}
              </span>
              <span className="mt-1 block font-medium">{lesson.title}</span>
            </Link>
          ))}
        </div>
      </details>

      <nav
        aria-label="Lesson navigation"
        className="rounded-[1.75rem] border border-black/10 bg-white/80 p-5 shadow-[0_18px_45px_rgba(71,61,36,0.08)]"
      >
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
          Lesson path
        </p>
        <div className="mt-4 space-y-2">
          {lessons.map((lesson, index) => (
            <Link
              key={lesson.slug}
              href={`/lessons/${lesson.slug}`}
              className={linkClasses(lesson.slug === currentSlug)}
            >
              <span className="block font-mono text-xs uppercase tracking-[0.24em] opacity-70">
                Lesson {index + 1}
              </span>
              <span className="mt-1 block font-medium">{lesson.title}</span>
            </Link>
          ))}
        </div>
      </nav>
    </aside>
  );
}
