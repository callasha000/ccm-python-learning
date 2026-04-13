"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/content/schema";
import { saveLessonCompletion } from "@/lib/progress/progress-storage";

type QuizCardProps = {
  question: QuizQuestion;
  lessonSlug: string;
};

export function QuizCard({ question, lessonSlug }: QuizCardProps) {
  const [selectedOptionId, setSelectedOptionId] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = () => {
    if (!selectedOptionId) {
      setFeedback("Choose an answer before you check it.");
      setIsCorrect(false);
      return;
    }

    const nextIsCorrect = selectedOptionId === question.correctOptionId;
    setIsCorrect(nextIsCorrect);
    setFeedback(
      nextIsCorrect
        ? `Correct. ${question.explanation}`
        : `Not yet. ${question.explanation}`,
    );

    if (nextIsCorrect) {
      saveLessonCompletion(lessonSlug, { quizComplete: true });
    }
  };

  return (
    <section className="rounded-[1.75rem] border border-black/10 bg-white/80 p-6 shadow-[0_18px_45px_rgba(71,61,36,0.08)]">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
        Quiz
      </p>
      <h2 className="mt-3 font-display text-3xl">{question.prompt}</h2>
      <fieldset className="mt-5 space-y-3">
        <legend className="sr-only">Answer choices</legend>
        {question.options.map((option) => (
          <label
            key={option.id}
            className="flex cursor-pointer items-start gap-3 rounded-2xl border border-black/10 bg-[var(--paper)] px-4 py-3"
          >
            <input
              type="radio"
              name={question.id}
              value={option.id}
              checked={selectedOptionId === option.id}
              onChange={(event) => setSelectedOptionId(event.target.value)}
              className="mt-1"
            />
            <span>{option.label}</span>
          </label>
        ))}
      </fieldset>
      <button
        type="button"
        onClick={handleSubmit}
        className="mt-5 rounded-full bg-[var(--accent-deep)] px-5 py-3 font-semibold text-[var(--paper)]"
      >
        Check answer
      </button>
      {feedback ? (
        <p
          className={
            isCorrect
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
