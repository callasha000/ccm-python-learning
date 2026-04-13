"use client";

import { useState } from "react";
import { loadProgress, saveLessonCompletion } from "@/lib/progress/progress-storage";
import type { LessonProgress } from "@/lib/progress/progress-types";

type CompletionBarProps = {
  lessonSlug: string;
};

function createDefaultProgress(): LessonProgress {
  return {
    lessonComplete: false,
    quizComplete: false,
    challengeComplete: false,
  };
}

export function CompletionBar({ lessonSlug }: CompletionBarProps) {
  const [progress, setProgress] = useState<LessonProgress>(
    () => loadProgress().lessons[lessonSlug] ?? createDefaultProgress(),
  );

  const handleMarkComplete = () => {
    const next = saveLessonCompletion(lessonSlug, { lessonComplete: true });
    setProgress(next.lessons[lessonSlug] ?? createDefaultProgress());
  };

  const statuses = [
    { label: "Lesson", complete: progress.lessonComplete },
    { label: "Quiz", complete: progress.quizComplete },
    { label: "Challenge", complete: progress.challengeComplete },
  ];

  return (
    <section className="rounded-[1.75rem] border border-black/10 bg-[var(--paper)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-3">
          {statuses.map((status) => (
            <span
              key={status.label}
              className={
                status.complete
                  ? "rounded-full bg-[rgba(28,107,98,0.14)] px-3 py-2 text-sm font-medium text-[var(--accent-deep)]"
                  : "rounded-full bg-white px-3 py-2 text-sm font-medium text-[var(--muted-ink)]"
              }
            >
              {status.label}: {status.complete ? "done" : "pending"}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={handleMarkComplete}
          className="rounded-full bg-[var(--accent-warm)] px-5 py-3 font-semibold text-[var(--paper)]"
        >
          Mark lesson complete
        </button>
      </div>
    </section>
  );
}
