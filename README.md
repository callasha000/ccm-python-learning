# Python Field Notes

Python Field Notes is a beginner-friendly Python learning site built with Next.js, TypeScript, Tailwind CSS, and a Pyodide worker for in-browser code execution. The app ships with ten original lessons, quizzes, small challenges, a searchable reference, and a local progress dashboard.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Vitest + React Testing Library
- Pyodide in a dedicated web worker
- `localStorage` for progress

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm test` runs the Vitest suite.
- `npm run lint` runs ESLint.
- `npm run build` builds the Next.js app.

## App Structure

- `src/app/` contains the routed pages for the home page, lessons, dashboard, and reference.
- `src/content/` holds the typed lesson and reference seed data.
- `src/components/` contains the reusable UI for lessons, the dashboard, the editor, and the reference browser.
- `src/lib/progress/` manages local progress persistence and challenge evaluation.
- `src/lib/python/` contains the worker-backed playground client.
- `public/pyodide-worker.js` loads Pyodide and runs Python code off the main thread.

## Content Model

Lessons are file-backed TypeScript modules with a shared schema. Each lesson includes:

- slug, title, summary, difficulty, and duration
- objectives
- multiple lesson sections with optional code examples
- a try-it starter snippet
- quiz questions
- a challenge prompt with starter code
- reference links back into the local reference dataset

Reference entries are also typed modules and include a slug, topic, summary, syntax, keywords, and related lesson links.

## Progress Model

Progress is stored in `localStorage` under a single app key. Each lesson can persist:

- `lessonComplete`
- `quizComplete`
- `challengeComplete`

The dashboard derives completion counts and next-lesson recommendations from that state.

## Verification

The repo-local handoff workflow uses these commands before merge:

```bash
npm test
npm run lint
npm run build
```
