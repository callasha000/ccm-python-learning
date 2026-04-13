export type LessonDifficulty = "Beginner";

export type LessonCodeExample = {
  code: string;
  caption: string;
  output?: string;
};

export type LessonSection = {
  id: string;
  title: string;
  paragraphs: string[];
  example?: LessonCodeExample;
};

export type LessonTryIt = {
  title: string;
  starterCode: string;
  hint: string;
};

export type QuizOption = {
  id: string;
  label: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
};

export type LessonQuiz = {
  questions: QuizQuestion[];
};

export type LessonChallenge = {
  prompt: string;
  starterCode: string;
  successCriteria: string[];
  expectedOutput?: string;
  requiredSnippets?: string[];
};

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  difficulty: LessonDifficulty;
  durationMinutes: number;
  objectives: string[];
  sections: LessonSection[];
  tryIt: LessonTryIt;
  quiz: LessonQuiz;
  challenge: LessonChallenge;
  referenceLinks: string[];
};

export type ReferenceTopic =
  | "basics"
  | "text"
  | "flow"
  | "collections"
  | "functions"
  | "modules"
  | "files";

export type ReferenceEntry = {
  slug: string;
  title: string;
  topic: ReferenceTopic;
  summary: string;
  syntax: string;
  keywords: string[];
  lessonSlugs: string[];
};
