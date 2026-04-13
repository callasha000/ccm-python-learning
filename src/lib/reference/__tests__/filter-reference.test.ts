import { referenceEntries } from "@/content/reference/entries";
import { filterReference } from "../filter-reference";

test("matches entries by title and keyword", () => {
  const results = filterReference(referenceEntries, "loop");

  expect(results.some((entry) => entry.title === "for loops")).toBe(true);
});
