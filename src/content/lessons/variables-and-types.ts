import type { Lesson } from "../schema";

export const variablesAndTypesLesson: Lesson = {
  slug: "variables-and-types",
  title: "Store Ideas With Variables",
  summary:
    "Save values with names and notice the difference between text, numbers, and true-or-false values.",
  difficulty: "Beginner",
  durationMinutes: 10,
  objectives: [
    "Create variables with meaningful names.",
    "Identify strings, integers, floats, and booleans.",
    "Update a variable with a new value.",
  ],
  sections: [
    {
      id: "names",
      title: "Variables remember values",
      paragraphs: [
        "A variable is a label that points to a value. Instead of repeating a number or phrase everywhere, you can give it a name.",
        "Good variable names describe what the value means, not just what kind of value it is.",
      ],
      example: {
        caption: "Saving a learner name",
        code: 'learner_name = "Ava"\nprint(learner_name)',
        output: "Ava",
      },
    },
    {
      id: "types",
      title: "Different values have different types",
      paragraphs: [
        "Strings hold text, integers hold whole numbers, floats hold decimal numbers, and booleans hold True or False.",
        "You do not have to declare the type ahead of time in Python, but it still matters when you combine values.",
      ],
      example: {
        caption: "A few common Python types",
        code: "level = 1\nprice = 2.5\nis_ready = True\nprint(level, price, is_ready)",
        output: "1 2.5 True",
      },
    },
  ],
  tryIt: {
    title: "Track a study streak",
    starterCode:
      "days_practiced = 3\ngoal_reached = False\nprint(days_practiced)\nprint(goal_reached)",
    hint: "Change the values to match your own week.",
  },
  quiz: {
    questions: [
      {
        id: "type-check",
        prompt: "Which value is a boolean?",
        options: [
          { id: "a", label: '"chapter one"' },
          { id: "b", label: "7" },
          { id: "c", label: "False" },
        ],
        correctOptionId: "c",
        explanation: "Booleans in Python are the special values True and False.",
      },
    ],
  },
  challenge: {
    prompt:
      "Create variables for a learner's name, age, and whether they finished today's lesson, then print them.",
    starterCode: 'name = ""\nage = 0\nfinished_today = False\n',
    successCriteria: [
      "Use three different variable names.",
      "Store text, a number, and a boolean.",
      "Print all three values.",
    ],
  },
  referenceLinks: ["variables", "numbers", "booleans"],
};
