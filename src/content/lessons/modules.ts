import type { Lesson } from "../schema";

export const modulesLesson: Lesson = {
  slug: "modules",
  title: "Borrow Tools From Modules",
  summary:
    "Import code from Python modules so you can use built-in helpers without rewriting them.",
  difficulty: "Beginner",
  durationMinutes: 9,
  objectives: [
    "Explain what a module is.",
    "Import a module or a single helper.",
    "Use a helper from the math or random module.",
  ],
  sections: [
    {
      id: "module-idea",
      title: "Modules are toolboxes of code",
      paragraphs: [
        "A module is a file of Python code that groups related helpers together. Python already ships with many useful modules.",
        "Import lets you bring those helpers into your program instead of rebuilding them from scratch.",
      ],
      example: {
        caption: "Importing the math module",
        code: "import math\nprint(math.sqrt(16))",
        output: "4.0",
      },
    },
    {
      id: "specific-imports",
      title: "You can import just what you need",
      paragraphs: [
        "Sometimes it is clearer to import one helper directly, especially when you only need a single function.",
        "Either style can work. Pick the one that keeps your code readable to you.",
      ],
      example: {
        caption: "Importing one helper",
        code: "from random import choice\nprint(choice(['tea', 'water']))",
      },
    },
  ],
  tryIt: {
    title: "Use the math toolbox",
    starterCode: "import math\nprint(math.ceil(2.1))",
    hint: "Try floor() or sqrt() with a different number.",
  },
  quiz: {
    questions: [
      {
        id: "import-meaning",
        prompt: "What does import do in Python?",
        options: [
          {
            id: "a",
            label: "It brings helpers from another module into your code.",
          },
          { id: "b", label: "It deletes variables you do not need." },
          { id: "c", label: "It changes a list into a dictionary." },
        ],
        correctOptionId: "a",
        explanation:
          "Import lets your program use code that already exists in another module.",
      },
    ],
  },
  challenge: {
    prompt: "Import randint from random and print a number between 1 and 3.",
    starterCode: "",
    successCriteria: [
      "Use from random import randint.",
      "Call randint with 1 and 3.",
      "Print the result.",
    ],
  },
  referenceLinks: ["import", "math-module", "random-module"],
};
