"use client";

import { useState } from "react";
import type { LessonChallenge } from "@/content/schema";
import { evaluateChallengeSubmission } from "@/lib/progress/challenge-evaluator";
import { saveLessonCompletion } from "@/lib/progress/progress-storage";

type ChallengeCardProps = {
  challenge: LessonChallenge;
  lessonSlug: string;
};

export function ChallengeCard({ challenge, lessonSlug }: ChallengeCardProps) {
  const [submission, setSubmission] = useState(challenge.starterCode);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const handleCheck = () => {
    const result = evaluateChallengeSubmission(submission, challenge);
    setFeedback(result.feedback);
    setIsComplete(result.passed);

    if (result.passed) {
      saveLessonCompletion(lessonSlug, { challengeComplete: true });
    }
  };

  return (
    <section className="rounded-[1.75rem] border border-black/10 bg-white/80 p-6 shadow-[0_18px_45px_rgba(71,61,36,0.08)]">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
        Challenge
      </p>
      <h2 className="mt-3 font-display text-3xl">Try the next step</h2>
      <p className="mt-3 leading-7 text-[var(--muted-ink)]">{challenge.prompt}</p>
      <textarea
        aria-label="Challenge answer"
        value={submission}
        onChange={(event) => setSubmission(event.target.value)}
        spellCheck={false}
        className="mt-5 min-h-56 w-full rounded-[1.5rem] border border-black/10 bg-[var(--ink)] p-4 font-mono text-sm leading-6 text-[var(--paper)]"
      />
      <button
        type="button"
        onClick={handleCheck}
        className="mt-5 rounded-full bg-[var(--accent-deep)] px-5 py-3 font-semibold text-[var(--paper)]"
      >
        Check answer
      </button>
      {feedback ? (
        <p
          className={
            isComplete
              ? "mt-4 rounded-2xl bg-[rgba(28,107,98,0.12)] px-4 py-3 text-[var(--accent-deep)]"
              : "mt-4 rounded-2xl bg-[rgba(182,93,60,0.12)] px-4 py-3 text-[var(--accent-warm)]"
          }
        >
          {feedback}
        </p>
      ) : null}
    </section>
  );
}
