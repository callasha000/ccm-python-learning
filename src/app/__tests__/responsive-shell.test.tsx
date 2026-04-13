import { render, screen } from "@testing-library/react";
import HomePage from "../page";

test("exposes the mobile navigation trigger", () => {
  render(<HomePage />);

  expect(screen.getByRole("button", { name: /open lesson menu/i })).toBeVisible();
});
