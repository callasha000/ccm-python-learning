import { render, screen } from "@testing-library/react";
import ReferencePage from "../page";

test("shows a searchable reference browser with seeded entries", () => {
  render(<ReferencePage />);

  expect(
    screen.getByRole("heading", { name: /python reference/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("textbox", { name: /search the reference/i }),
  ).toBeVisible();
  expect(screen.getByText(/for loops/i)).toBeVisible();
});
