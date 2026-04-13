import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QuizCard } from "../quiz-card";

const sampleQuestion = {
  id: "case-sensitivity",
  prompt: "Why would name and Name count as different values in Python?",
  options: [
    {
      id: "a",
      label: "Because Python removes capital letters before it compares names.",
    },
    {
      id: "b",
      label: "Because Python is case-sensitive.",
    },
    {
      id: "c",
      label: "Because variables can only use one letter.",
    },
  ],
  correctOptionId: "b",
  explanation: "Python treats uppercase and lowercase letters as different characters.",
};

test("shows instant feedback after an answer is submitted", async () => {
  render(<QuizCard question={sampleQuestion} lessonSlug="python-intro" />);

  await userEvent.click(
    screen.getByRole("radio", { name: /because python is case-sensitive/i }),
  );
  await userEvent.click(screen.getByRole("button", { name: /check answer/i }));

  expect(screen.getByText(/correct/i)).toBeVisible();
});
