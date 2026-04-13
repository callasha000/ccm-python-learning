import { render, screen } from "@testing-library/react";
import HomePage from "../page";

test("renders the beginner hero and primary lesson navigation", () => {
  render(<HomePage />);

  expect(
    screen.getByRole("heading", { name: /learn python one small win at a time/i }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /start the first lesson/i })).toBeVisible();
  expect(
    screen.getByRole("link", { name: /browse the python reference/i }),
  ).toBeVisible();
});
