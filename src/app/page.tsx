"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { getLessons } from "@/lib/lessons/get-lessons";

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
  const lessons = getLessons();
  const [showLessonMenu, setShowLessonMenu] = useState(false);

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
                <button
                  type="button"
                  aria-controls="lesson-catalog"
                  aria-expanded={showLessonMenu}
                  onClick={() => setShowLessonMenu((current) => !current)}
                  className="inline-flex items-center justify-center rounded-full border border-[var(--accent-warm)]/25 bg-white/80 px-6 py-3 font-semibold text-[var(--accent-warm)] transition-transform hover:-translate-y-0.5"
                >
                  Open lesson menu
                </button>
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
                This workbook ships with
              </p>
              <p className="mt-4 font-display text-4xl">{lessons.length} lessons</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[var(--muted-ink)]">
                <li>Interactive code editor backed by Pyodide</li>
                <li>Instant quiz and challenge feedback</li>
                <li>Reference search and local-only progress tracking</li>
              </ul>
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

        <section
          id="lesson-catalog"
          className="rounded-[2rem] border border-black/10 bg-white/70 p-6 shadow-[0_18px_45px_rgba(71,61,36,0.08)]"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
                Lesson catalog
              </p>
              <h2 className="font-display text-3xl sm:text-4xl">
                Pick a lesson path that matches your energy today.
              </h2>
              <p className="max-w-2xl leading-7 text-[var(--muted-ink)]">
                Read in order, jump ahead to a reference-heavy topic, or reopen a quick
                practice pattern when you want a short win.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="rounded-full border border-[var(--accent-deep)]/20 bg-[var(--paper)] px-5 py-3 font-semibold text-[var(--accent-deep)]"
            >
              View the progress dashboard
            </Link>
          </div>

          <div
            className={
              showLessonMenu
                ? "mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
                : "mt-6 hidden gap-4 md:grid md:grid-cols-2 xl:grid-cols-3"
            }
          >
            {lessons.map((lesson, index) => (
              <article
                key={lesson.slug}
                className="rounded-[1.5rem] border border-black/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(246,240,223,0.92))] p-5 shadow-[0_18px_45px_rgba(71,61,36,0.08)]"
              >
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--muted-ink)]">
                  Lesson {index + 1}
                </p>
                <h3 className="mt-3 font-display text-2xl">{lesson.title}</h3>
                <p className="mt-3 leading-7 text-[var(--muted-ink)]">{lesson.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm text-[var(--muted-ink)]">
                  <span className="rounded-full bg-white px-3 py-1">
                    {lesson.durationMinutes} min
                  </span>
                  <span className="rounded-full bg-white px-3 py-1">
                    {lesson.difficulty}
                  </span>
                </div>
                <Link
                  href={`/lessons/${lesson.slug}`}
                  className="mt-5 inline-flex items-center rounded-full bg-[var(--accent-deep)] px-4 py-3 font-semibold text-[var(--paper)]"
                >
                  Open {lesson.title}
                </Link>
              </article>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
