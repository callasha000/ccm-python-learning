import type { Lesson } from "../schema";

export const pythonIntroLesson: Lesson = {
  slug: "python-intro",
  title: "Meet Python",
  summary:
    "Learn what Python is, where it shines, and how simple code turns into useful output.",
  difficulty: "Beginner",
  durationMinutes: 8,
  objectives: [
    "Explain what Python is good at.",
    "Recognize a Python statement and its output.",
    "Use print() to show a message.",
  ],
  sections: [
    {
      id: "welcome",
      title: "Why people start with Python",
      paragraphs: [
        "Python reads almost like plain English, so beginners can focus on ideas before they worry about lots of symbols.",
        "It is used for websites, automation, data work, and small personal tools, which means the same basics can grow into many projects.",
      ],
      example: {
        caption: "A tiny Python program",
        code: 'print("Hello from Python")',
        output: "Hello from Python",
      },
    },
    {
      id: "statements",
      title: "Code runs one statement at a time",
      paragraphs: [
        "A statement is an instruction you give to Python. When Python reads a file or a console entry, it runs each instruction in order.",
        "The print() function is a friendly first tool because it lets you see a result right away.",
      ],
      example: {
        caption: "Two statements in order",
        code: 'print("step 1")\nprint("step 2")',
        output: "step 1\nstep 2",
      },
    },
  ],
  tryIt: {
    title: "Introduce yourself",
    starterCode:
      'print("Hello, learner!")\nprint("I am ready to practice Python.")',
    hint: "Change both strings so the program sounds like you.",
  },
  quiz: {
    questions: [
      {
        id: "intro-purpose",
        prompt: "Why is Python often recommended to beginners?",
        options: [
          {
            id: "a",
            label: "It reads clearly and works for many kinds of projects.",
          },
          { id: "b", label: "It only works for websites." },
          { id: "c", label: "It never uses functions." },
        ],
        correctOptionId: "a",
        explanation:
          "Python is popular because its syntax is approachable and its uses are broad.",
      },
    ],
  },
  challenge: {
    prompt: "Write a two-line welcome message for a new coding club member.",
    starterCode: 'print("Welcome!")\n',
    successCriteria: [
      "Use print() on both lines.",
      "Write a warm, clear message.",
    ],
    expectedOutput: "A two-line greeting",
  },
  referenceLinks: ["print-function", "strings", "comments"],
};
