import type { LessonChallenge } from "@/content/schema";

export type ChallengeEvaluation = {
  passed: boolean;
  feedback: string;
};

export function evaluateChallengeSubmission(
  submission: string,
  challenge: LessonChallenge,
): ChallengeEvaluation {
  const trimmed = submission.trim();
  if (!trimmed) {
    return {
      passed: false,
      feedback: "Write some code before you check the challenge.",
    };
  }

  const missingSnippet = challenge.requiredSnippets?.find(
    (snippet) => !trimmed.includes(snippet),
  );
  if (missingSnippet) {
    return {
      passed: false,
      feedback: `Try adding ${missingSnippet} before you check again.`,
    };
  }

  if (challenge.expectedOutput && !trimmed.includes("print")) {
    return {
      passed: false,
      feedback: "Show the result with print() so you can confirm the output.",
    };
  }

  if (
    !challenge.requiredSnippets?.length &&
    challenge.starterCode.trim() &&
    trimmed === challenge.starterCode.trim()
  ) {
    return {
      passed: false,
      feedback: "Change the starter code so it solves the prompt in your own words.",
    };
  }

  return {
    passed: true,
    feedback: "Challenge complete. Nice work.",
  };
}
