import { render, screen } from "@testing-library/react";
import LessonPage from "../page";

test("renders the lesson body with sidebar navigation", async () => {
  const page = await LessonPage({
    params: Promise.resolve({ slug: "python-intro" }),
  });

  render(page);

  expect(screen.getByRole("navigation", { name: /lesson navigation/i })).toBeVisible();
  expect(screen.getByRole("heading", { name: /meet python/i })).toBeInTheDocument();
});
