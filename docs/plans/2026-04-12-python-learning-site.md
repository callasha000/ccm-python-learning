# Python Learning Site Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a beginner-friendly Python learning website with original lessons, in-browser execution, quizzes, challenges, search, and progress tracking.

**Architecture:** Use a Next.js App Router app inside `src/` with typed lesson and reference data modules, a client-side progress store backed by `localStorage`, and a dedicated Pyodide worker for code execution. Keep routes thin and data-driven so lessons and reference content can scale without page rewrites.

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind CSS, Vitest, React Testing Library, Pyodide, localStorage

---

### Task 1: Scaffold the App Shell And Test Harness

**Files:**
- Create: `package.json`
- Create: `package-lock.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.mjs`
- Create: `eslint.config.mjs`
- Create: `vitest.config.mts`
- Create: `vitest.setup.ts`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/globals.css`
- Create: `src/components/layout/site-header.tsx`
- Create: `src/components/layout/site-footer.tsx`
- Create: `src/components/ui/container.tsx`
- Test: `src/app/__tests__/home-page.test.tsx`

**Step 1: Bootstrap project infrastructure**

Run: `npx create-next-app@latest temp-seed --ts --eslint --tailwind --app --src-dir --use-npm --import-alias "@/*" --disable-git --yes`
Expected: a throwaway scaffold exists under `temp-seed/` so the required app and config files can be copied into the harness repo root.

**Step 2: Add the failing home page smoke test**

```tsx
import { render, screen } from "@testing-library/react";
import HomePage from "../page";

test("renders the beginner hero and primary lesson navigation", () => {
  render(<HomePage />);

  expect(
    screen.getByRole("heading", { name: /learn python one small win at a time/i }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /start the first lesson/i })).toBeVisible();
  expect(screen.getByRole("link", { name: /browse the python reference/i })).toBeVisible();
});
```

**Step 3: Run test to verify it fails**

Run: `npm test -- src/app/__tests__/home-page.test.tsx`
Expected: FAIL because the app shell and home page content do not exist yet.

**Step 4: Write minimal implementation**

Create a root layout, global styles, and a home page with an original hero, simple feature cards, and navigation entry points. Keep the shell intentionally small so later tasks can layer in lesson data and dashboard summaries.

**Step 5: Run test to verify it passes**

Run: `npm test -- src/app/__tests__/home-page.test.tsx`
Expected: PASS

**Step 6: Commit**

```bash
git add package.json package-lock.json next.config.ts tsconfig.json postcss.config.mjs eslint.config.mjs vitest.config.mts vitest.setup.ts src/app src/components
git commit -m "feat: scaffold next learning app shell"
```

### Task 2: Define The Lesson And Reference Content Model

**Files:**
- Create: `src/content/schema.ts`
- Create: `src/content/lessons/index.ts`
- Create: `src/content/lessons/python-intro.ts`
- Create: `src/content/lessons/variables-and-types.ts`
- Create: `src/content/lessons/strings-and-text.ts`
- Create: `src/content/lessons/lists-and-loops.ts`
- Create: `src/content/lessons/conditionals.ts`
- Create: `src/content/lessons/functions.ts`
- Create: `src/content/lessons/dictionaries.ts`
- Create: `src/content/lessons/modules.ts`
- Create: `src/content/lessons/file-io.ts`
- Create: `src/content/lessons/practice-patterns.ts`
- Create: `src/content/reference/entries.ts`
- Create: `src/lib/lessons/get-lessons.ts`
- Test: `src/content/__tests__/lesson-catalog.test.ts`

**Step 1: Write the failing test**

```ts
import { lessons } from "../lessons";
import { referenceEntries } from "../reference/entries";

test("ships at least ten beginner lessons with quizzes and challenges", () => {
  expect(lessons).toHaveLength(10);
  expect(lessons.every((lesson) => lesson.quiz.questions.length > 0)).toBe(true);
  expect(lessons.every((lesson) => lesson.challenge.prompt.length > 0)).toBe(true);
  expect(referenceEntries.length).toBeGreaterThan(12);
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- src/content/__tests__/lesson-catalog.test.ts`
Expected: FAIL because the content schema and seeded data do not exist yet.

**Step 3: Write minimal implementation**

Define the shared TypeScript lesson schema, seed 10 original lesson modules, aggregate them in `index.ts`, and add a searchable reference dataset keyed by topic and slug. Keep the content short, beginner-friendly, and fully original.

**Step 4: Run test to verify it passes**

Run: `npm test -- src/content/__tests__/lesson-catalog.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add src/content src/lib/lessons
git commit -m "feat: add seeded python lesson content"
```

### Task 3: Build Progress Storage And Dashboard Metrics

**Files:**
- Create: `src/lib/progress/progress-types.ts`
- Create: `src/lib/progress/progress-storage.ts`
- Create: `src/lib/progress/progress-selectors.ts`
- Create: `src/components/dashboard/progress-summary.tsx`
- Create: `src/components/dashboard/progress-ring.tsx`
- Create: `src/app/dashboard/page.tsx`
- Test: `src/lib/progress/__tests__/progress-storage.test.ts`
- Test: `src/app/dashboard/__tests__/dashboard-page.test.tsx`

**Step 1: Write the failing storage test**

```ts
import { loadProgress, saveLessonCompletion } from "../progress-storage";

test("persists lesson completion in localStorage", () => {
  saveLessonCompletion("python-intro", { lessonComplete: true });

  expect(loadProgress().lessons["python-intro"]?.lessonComplete).toBe(true);
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/progress/__tests__/progress-storage.test.ts`
Expected: FAIL because the progress helpers do not exist yet.

**Step 3: Write minimal implementation**

Implement progress types, defensive `localStorage` read and write helpers, summary selectors, and a dashboard page that reads client progress and renders completion counts and next-step recommendations.

**Step 4: Run tests to verify they pass**

Run: `npm test -- src/lib/progress/__tests__/progress-storage.test.ts src/app/dashboard/__tests__/dashboard-page.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add src/lib/progress src/components/dashboard src/app/dashboard
git commit -m "feat: add progress dashboard and storage"
```

### Task 4: Build Lesson Routing And Sidebar Navigation

**Files:**
- Create: `src/app/lessons/[slug]/page.tsx`
- Create: `src/app/lessons/[slug]/not-found.tsx`
- Create: `src/components/layout/lesson-sidebar.tsx`
- Create: `src/components/layout/lesson-shell.tsx`
- Create: `src/components/lesson/lesson-section.tsx`
- Create: `src/components/lesson/objectives-card.tsx`
- Create: `src/lib/lessons/get-lesson-by-slug.ts`
- Test: `src/app/lessons/[slug]/__tests__/lesson-page.test.tsx`

**Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import LessonPage from "../page";

test("renders the lesson body with sidebar navigation", async () => {
  const page = await LessonPage({ params: Promise.resolve({ slug: "python-intro" }) });
  render(page);

  expect(screen.getByRole("navigation", { name: /lesson navigation/i })).toBeVisible();
  expect(screen.getByRole("heading", { name: /meet python/i })).toBeInTheDocument();
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- src/app/lessons/[slug]/__tests__/lesson-page.test.tsx`
Expected: FAIL because the route and lesson shell do not exist yet.

**Step 3: Write minimal implementation**

Generate lesson pages from the seeded content, render a reusable sidebar, and add responsive layout behavior so the sidebar can collapse into a mobile summary panel.

**Step 4: Run test to verify it passes**

Run: `npm test -- src/app/lessons/[slug]/__tests__/lesson-page.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add src/app/lessons src/components/layout src/components/lesson src/lib/lessons
git commit -m "feat: add lesson routing and sidebar shell"
```

### Task 5: Add The Pyodide Playground

**Files:**
- Create: `public/pyodide-worker.js`
- Create: `src/components/editor/python-playground.tsx`
- Create: `src/components/editor/output-panel.tsx`
- Create: `src/components/editor/run-toolbar.tsx`
- Create: `src/lib/python/playground-client.ts`
- Create: `src/lib/python/playground-types.ts`
- Test: `src/lib/python/__tests__/playground-client.test.ts`
- Test: `src/components/editor/__tests__/python-playground.test.tsx`

**Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PythonPlayground } from "../python-playground";

test("runs starter code and shows output", async () => {
  render(<PythonPlayground starterCode={'print("hello")'} lessonSlug="python-intro" />);

  await userEvent.click(screen.getByRole("button", { name: /run code/i }));

  expect(await screen.findByText("hello")).toBeInTheDocument();
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- src/components/editor/__tests__/python-playground.test.tsx`
Expected: FAIL because the playground and worker client do not exist yet.

**Step 3: Write minimal implementation**

Implement a worker-backed Pyodide execution client with loading, running, success, and error states. Render a text-area-based code editor with output history and reset behavior. Keep the worker versioned and isolated from the React tree.

**Step 4: Run tests to verify they pass**

Run: `npm test -- src/lib/python/__tests__/playground-client.test.ts src/components/editor/__tests__/python-playground.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add public/pyodide-worker.js src/components/editor src/lib/python
git commit -m "feat: add pyodide playground"
```

### Task 6: Add Quizzes, Challenges, And Completion Hooks

**Files:**
- Create: `src/components/lesson/quiz-card.tsx`
- Create: `src/components/lesson/challenge-card.tsx`
- Create: `src/components/lesson/completion-bar.tsx`
- Create: `src/lib/progress/challenge-evaluator.ts`
- Modify: `src/app/lessons/[slug]/page.tsx`
- Test: `src/components/lesson/__tests__/quiz-card.test.tsx`
- Test: `src/components/lesson/__tests__/challenge-card.test.tsx`

**Step 1: Write the failing quiz test**

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QuizCard } from "../quiz-card";

test("shows instant feedback after an answer is submitted", async () => {
  render(<QuizCard question={sampleQuestion} lessonSlug="python-intro" />);

  await userEvent.click(screen.getByRole("radio", { name: /because python is case-sensitive/i }));
  await userEvent.click(screen.getByRole("button", { name: /check answer/i }));

  expect(screen.getByText(/correct/i)).toBeVisible();
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- src/components/lesson/__tests__/quiz-card.test.tsx`
Expected: FAIL because the lesson interaction components do not exist yet.

**Step 3: Write minimal implementation**

Render quiz and challenge cards inside lesson pages, persist completion state through the progress store, and surface small encouragement and retry affordances without adding server state.

**Step 4: Run tests to verify they pass**

Run: `npm test -- src/components/lesson/__tests__/quiz-card.test.tsx src/components/lesson/__tests__/challenge-card.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add src/components/lesson src/lib/progress src/app/lessons/[slug]/page.tsx
git commit -m "feat: add lesson quizzes and challenges"
```

### Task 7: Build The Searchable Reference Experience

**Files:**
- Create: `src/app/reference/page.tsx`
- Create: `src/components/reference/reference-browser.tsx`
- Create: `src/components/reference/reference-card.tsx`
- Create: `src/components/reference/reference-search.tsx`
- Create: `src/lib/reference/filter-reference.ts`
- Test: `src/lib/reference/__tests__/filter-reference.test.ts`
- Test: `src/app/reference/__tests__/reference-page.test.tsx`

**Step 1: Write the failing filter test**

```ts
import { filterReference } from "../filter-reference";
import { referenceEntries } from "@/content/reference/entries";

test("matches entries by title and keyword", () => {
  const results = filterReference(referenceEntries, "loop");
  expect(results.some((entry) => entry.title === "for loops")).toBe(true);
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/reference/__tests__/filter-reference.test.ts`
Expected: FAIL because the reference filter utility does not exist yet.

**Step 3: Write minimal implementation**

Add a client-side searchable reference browser with topic chips, plain-language summaries, syntax snippets, and links back into related lessons.

**Step 4: Run tests to verify they pass**

Run: `npm test -- src/lib/reference/__tests__/filter-reference.test.ts src/app/reference/__tests__/reference-page.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add src/app/reference src/components/reference src/lib/reference
git commit -m "feat: add searchable python reference"
```

### Task 8: Polish The UI, Document The App, And Verify End-To-End

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/page.tsx`
- Modify: `src/app/dashboard/page.tsx`
- Modify: `src/app/lessons/[slug]/page.tsx`
- Modify: `src/app/reference/page.tsx`
- Create: `README.md`
- Test: `src/app/__tests__/responsive-shell.test.tsx`

**Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import HomePage from "../page";

test("exposes the mobile navigation trigger", () => {
  render(<HomePage />);
  expect(screen.getByRole("button", { name: /open lesson menu/i })).toBeVisible();
});
```

**Step 2: Run test to verify it fails**

Run: `npm test -- src/app/__tests__/responsive-shell.test.tsx`
Expected: FAIL because the final responsive navigation affordance and polished shell states are not complete yet.

**Step 3: Write minimal implementation**

Refine the visual system, tighten responsive behavior, add onboarding copy for the dashboard and reference flows, and write the README with setup, architecture, data model, and verification notes.

**Step 4: Run tests and build verification**

Run: `npm test`
Expected: PASS

Run: `npm run build`
Expected: PASS

**Step 5: Commit**

```bash
git add src/app src/components src/lib README.md
git commit -m "feat: polish python learning site v1"
```
