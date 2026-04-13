import Link from "next/link";
import { Container } from "@/components/ui/container";

const highlights = [
  {
    title: "Start with guided lessons",
    copy: "Short explanations, clear code samples, and one idea per step.",
  },
  {
    title: "Practice as you learn",
    copy: "Every lesson is built to grow into quizzes, challenges, and runnable snippets.",
  },
  {
    title: "Keep a quick reference nearby",
    copy: "Browse beginner-friendly Python notes without leaving the app shell.",
  },
];

export default function HomePage() {
  return (
    <main className="flex-1 py-10 sm:py-14">
      <Container className="space-y-10">
        <section className="overflow-hidden rounded-[2rem] border border-black/10 bg-[linear-gradient(135deg,rgba(254,249,235,0.98),rgba(227,244,240,0.94))] shadow-[0_24px_80px_rgba(39,74,68,0.12)]">
          <div className="grid gap-10 px-6 py-8 sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end">
            <div className="space-y-6">
              <p className="font-mono text-sm uppercase tracking-[0.32em] text-[var(--accent-deep)]">
                Beginner Python workbook
              </p>
              <div className="space-y-4">
                <h1 className="max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
                  Learn Python one small win at a time.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-[var(--muted-ink)]">
                  Build confidence with short lessons, friendly examples, and a study
                  flow that keeps the next step obvious.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/lessons/python-intro"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--accent-deep)] px-6 py-3 font-semibold text-[var(--paper)] transition-transform hover:-translate-y-0.5"
                >
                  Start the first lesson
                </Link>
                <Link
                  href="/reference"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--accent-deep)]/20 bg-white/70 px-6 py-3 font-semibold text-[var(--accent-deep)] transition-transform hover:-translate-y-0.5"
                >
                  Browse the Python reference
                </Link>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-black/10 bg-[rgba(255,255,255,0.75)] p-5 backdrop-blur">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--muted-ink)]">
                Lesson flow
              </p>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-[var(--muted-ink)]">
                <li>1. Read one focused concept.</li>
                <li>2. Try an example in the editor.</li>
                <li>3. Lock it in with a quick challenge.</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {highlights.map((highlight) => (
            <article
              key={highlight.title}
              className="rounded-[1.5rem] border border-black/10 bg-white/80 p-6 shadow-[0_18px_45px_rgba(71,61,36,0.08)]"
            >
              <h2 className="font-display text-2xl">{highlight.title}</h2>
              <p className="mt-3 leading-7 text-[var(--muted-ink)]">{highlight.copy}</p>
            </article>
          ))}
        </section>
      </Container>
    </main>
  );
}
