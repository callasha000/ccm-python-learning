# Python Learning Site Design

## Goal

Build an original, beginner-friendly Python tutorial website that feels familiar to learners who want a lesson index, quick explanations, and interactive examples, while remaining clearly distinct in tone, content, and UI from W3Schools.

## Constraints

- Use Next.js, TypeScript, Tailwind, Pyodide, and `localStorage`.
- Ship a home page, lesson pages with sidebar navigation, at least 10 lessons, interactive code execution, quizzes, practice challenges, a searchable reference, and a dashboard.
- Keep content original, simple, and easy to extend.
- Respect the repo-local workflow: write design and plan docs first, then execute one task per run through the handoff flow.

## Approaches Considered

### 1. Temporary scaffold import plus typed content modules and a Pyodide worker

Create the Next.js scaffold in a temporary directory with `create-next-app`, copy the generated app/tooling files into this harness repo, and build the product on top of a typed lesson data layer. Keep Python execution inside a dedicated worker script in `public/`.

Why this is the recommendation:

- It keeps the harness docs/scripts intact while still using the official Next.js scaffold.
- The typed content layer is easier to review and extend than MDX for a lesson-heavy beginner product.
- A dedicated worker keeps Pyodide off the main thread, which matters for responsiveness on lower-powered devices.

### 2. Manual Next.js scaffold inside the repo

Create `package.json`, Next config, Tailwind setup, and app files by hand.

Trade-offs:

- It avoids copying from a temporary scaffold.
- It increases setup risk and makes it easier to drift from current official defaults.
- It adds avoidable noise to the first implementation task.

### 3. MDX-first lesson authoring with embedded interactive blocks

Author lessons as MDX files with custom components for code blocks, quizzes, and challenges.

Trade-offs:

- It is attractive for long-form editorial workflows.
- It adds parsing, serialization, and component orchestration complexity before the content model is proven.
- The prompt only requires seeded data and extensibility, not a CMS-style authoring stack.

## Recommended Design

### Application architecture

Use the Next.js App Router with a mostly static route surface:

- `/` for the landing experience
- `/lessons/[slug]` for lesson detail pages
- `/reference` for searchable reference entries
- `/dashboard` for local progress insights

The app will load lesson and reference content from typed modules under `src/content/`. Route code should never hardcode lesson copy. It should only render a lesson object identified by slug.

### Content architecture

Each lesson will follow the same schema so new lessons can be added with predictable structure:

- `slug`, `title`, `summary`, `difficulty`, `durationMinutes`
- `objectives` array
- `sections` array with short explanations and code examples
- `tryIt` starter snippet
- `quiz` questions with answer metadata and explanations
- `challenge` prompt, expected concepts, and optional starter code
- `referenceLinks` pointing into the local reference dataset

The reference section will be a flat array of entries grouped by topic. Search can stay client-side in v1 because the dataset is small and local.

### Interaction model

The site has three interactive systems:

1. Progress tracking: `localStorage` stores lesson completion, quiz outcomes, challenge completion, and dashboard aggregates.
2. Python execution: a client-side playground posts code to a dedicated Pyodide worker and receives stdout or error output.
3. Instant feedback: quizzes and challenges respond immediately in the lesson UI without a network dependency.

### UI direction

The site should feel like a modern study workbook rather than a cloned reference portal. The design direction for v1:

- warm paper background tones with teal and rust accents
- expressive heading typography paired with a clear monospace code font
- soft rule lines, card borders, and subtle notebook-style textures
- compact but readable lesson layouts with sticky navigation on desktop and collapsible navigation on mobile

### Planned file tree

```text
.
+-- docs/
|   +-- architecture.md
|   `-- plans/
|       +-- latest-task-request.md
|       +-- 2026-04-12-python-learning-site-design.md
|       `-- 2026-04-12-python-learning-site.md
+-- public/
|   `-- pyodide-worker.js
+-- src/
|   +-- app/
|   |   +-- dashboard/page.tsx
|   |   +-- lessons/[slug]/page.tsx
|   |   +-- reference/page.tsx
|   |   +-- globals.css
|   |   +-- layout.tsx
|   |   `-- page.tsx
|   +-- components/
|   |   +-- dashboard/
|   |   +-- editor/
|   |   +-- layout/
|   |   +-- lesson/
|   |   +-- reference/
|   |   `-- ui/
|   +-- content/
|   |   +-- lessons/
|   |   |   +-- index.ts
|   |   |   +-- python-intro.ts
|   |   |   +-- variables-and-types.ts
|   |   |   +-- strings-and-text.ts
|   |   |   +-- lists-and-loops.ts
|   |   |   +-- conditionals.ts
|   |   |   +-- functions.ts
|   |   |   +-- dictionaries.ts
|   |   |   +-- modules.ts
|   |   |   +-- file-io.ts
|   |   |   `-- practice-patterns.ts
|   |   `-- reference/entries.ts
|   +-- lib/
|   |   +-- lessons/
|   |   +-- progress/
|   |   +-- python/
|   |   `-- utils/
+-- package.json
+-- tailwind.config.ts or inline Tailwind v4 CSS setup
+-- tsconfig.json
+-- next.config.ts
+-- vitest.setup.ts
`-- README.md
```

## Testing Strategy

- Use Vitest with React Testing Library for unit and component behavior.
- Keep route components mostly synchronous and data-driven so they can be tested without server mocks.
- Test the progress storage helpers with direct `localStorage` assertions.
- Test the Pyodide worker client through message protocol abstractions and component states, not by mocking out the entire UI flow.
- Reserve browser-level verification for manual smoke testing in this repo unless Playwright becomes necessary later.

## Risks And Mitigations

- Pyodide startup cost: show a clear loading state and initialize lazily when a playground is first opened.
- Large initial scope: split implementation into task-sized increments with one handoff per run.
- Content sprawl: define the lesson schema once and keep each lesson module concise.
- Mobile complexity: design the shell around stacked layouts first, then enhance with sticky desktop navigation.

## Success Criteria

- A learner can navigate through at least 10 original beginner lessons.
- Each lesson includes readable explanations, runnable code, a short quiz, and a small practice challenge.
- Progress persists across reloads.
- The reference page is searchable and linked back into lessons.
- The codebase has an obvious place for future lesson additions without page rewrites.
