import { render, screen } from "@testing-library/react";
import DashboardPage from "../page";

beforeEach(() => {
  window.localStorage.clear();
});

test("shows lesson progress totals and the next recommended lesson", async () => {
  window.localStorage.setItem(
    "python-field-notes-progress",
    JSON.stringify({
      lessons: {
        "python-intro": {
          lessonComplete: true,
          quizComplete: true,
          challengeComplete: false,
        },
      },
    }),
  );

  render(<DashboardPage />);

  expect(
    screen.getByRole("heading", { name: /your practice dashboard/i }),
  ).toBeInTheDocument();
  expect(await screen.findByText(/1 of 10 lessons complete/i)).toBeVisible();
  expect(
    screen.getByRole("link", { name: /store ideas with variables/i }),
  ).toBeVisible();
});
