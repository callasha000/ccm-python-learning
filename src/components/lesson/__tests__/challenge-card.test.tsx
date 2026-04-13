import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChallengeCard } from "../challenge-card";

const sampleChallenge = {
  prompt: "Print the word warm.",
  starterCode: 'print("warm")',
  successCriteria: ["Use print()."],
  expectedOutput: "warm",
  requiredSnippets: ['print("warm")'],
};

test("marks a challenge complete when the submission passes evaluation", async () => {
  render(<ChallengeCard challenge={sampleChallenge} lessonSlug="python-intro" />);

  await userEvent.click(screen.getByRole("button", { name: /check answer/i }));

  expect(screen.getByText(/challenge complete/i)).toBeVisible();
});
