"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Lesson } from "@/content/schema";
import {
  getDashboardMetrics,
  type DashboardMetrics,
} from "@/lib/progress/progress-selectors";
import { loadProgress } from "@/lib/progress/progress-storage";
import { createEmptyProgress } from "@/lib/progress/progress-types";
import { ProgressRing } from "./progress-ring";

type ProgressSummaryProps = {
  lessons: Lesson[];
};

function buildMetrics(lessons: Lesson[]): DashboardMetrics {
  return getDashboardMetrics(lessons, createEmptyProgress());
}

export function ProgressSummary({ lessons }: ProgressSummaryProps) {
  const [metrics, setMetrics] = useState(() => buildMetrics(lessons));

  useEffect(() => {
    setMetrics(getDashboardMetrics(lessons, loadProgress()));
  }, [lessons]);

  return (
    <section className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <article className="rounded-[1.75rem] border border-black/10 bg-white/80 p-6 shadow-[0_18px_45px_rgba(71,61,36,0.08)]">
        <ProgressRing value={metrics.completionPercent} label="Lesson progress" />
      </article>

      <div className="grid gap-6">
        <article className="rounded-[1.75rem] border border-black/10 bg-white/80 p-6 shadow-[0_18px_45px_rgba(71,61,36,0.08)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
                Snapshot
              </p>
              <h2 className="mt-3 font-display text-3xl">Current snapshot</h2>
              <p className="mt-3 max-w-2xl leading-7 text-[var(--muted-ink)]">
                {metrics.completedLessons} of {metrics.totalLessons} lessons complete
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.25rem] bg-[var(--paper)] px-4 py-3">
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--muted-ink)]">
                  Quizzes cleared
                </p>
                <p className="mt-2 text-2xl font-semibold">{metrics.completedQuizzes}</p>
              </div>
              <div className="rounded-[1.25rem] bg-[var(--paper)] px-4 py-3">
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--muted-ink)]">
                  Challenges done
                </p>
                <p className="mt-2 text-2xl font-semibold">{metrics.completedChallenges}</p>
              </div>
            </div>
          </div>
        </article>

        <article className="rounded-[1.75rem] border border-black/10 bg-[linear-gradient(135deg,rgba(254,249,235,0.98),rgba(227,244,240,0.94))] p-6 shadow-[0_18px_45px_rgba(39,74,68,0.1)]">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
            Next lesson
          </p>
          {metrics.nextLesson ? (
            <div className="mt-4 space-y-3">
              <h3 className="font-display text-2xl">{metrics.nextLesson.title}</h3>
              <p className="max-w-2xl leading-7 text-[var(--muted-ink)]">
                {metrics.nextLesson.summary}
              </p>
              <Link
                href={`/lessons/${metrics.nextLesson.slug}`}
                className="inline-flex items-center rounded-full bg-[var(--accent-deep)] px-5 py-3 font-semibold text-[var(--paper)]"
              >
                {metrics.nextLesson.title}
              </Link>
            </div>
          ) : (
            <p className="mt-4 leading-7 text-[var(--muted-ink)]">
              You have finished every seeded lesson. Revisit a favorite or wait for more content.
            </p>
          )}
        </article>
      </div>
    </section>
  );
}
