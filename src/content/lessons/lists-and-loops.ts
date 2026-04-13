import type { Lesson } from "../schema";

export const listsAndLoopsLesson: Lesson = {
  slug: "lists-and-loops",
  title: "Collect Values In Lists And Loops",
  summary: "Group related values in a list and repeat work with a for loop.",
  difficulty: "Beginner",
  durationMinutes: 12,
  objectives: [
    "Create and update a list.",
    "Read list items by position.",
    "Loop through each item with a for loop.",
  ],
  sections: [
    {
      id: "lists",
      title: "Lists keep related values together",
      paragraphs: [
        "A list stores several values in order. This is useful when you want to keep a group of lessons, scores, or names together.",
        "Lists use square brackets, and each item is separated with a comma.",
      ],
      example: {
        caption: "A short lesson list",
        code: 'topics = ["intro", "variables", "loops"]\nprint(topics[1])',
        output: "variables",
      },
    },
    {
      id: "loops",
      title: "Loops repeat a clear action",
      paragraphs: [
        "A for loop walks through each item in a list one at a time. This lets you print, count, or transform items without copying the same line again and again.",
        "Inside the loop, Python expects an indented block to show what should repeat.",
      ],
      example: {
        caption: "Printing each topic",
        code: 'topics = ["intro", "variables", "loops"]\nfor topic in topics:\n    print(topic)',
        output: "intro\nvariables\nloops",
      },
    },
  ],
  tryIt: {
    title: "List your practice goals",
    starterCode:
      'goals = ["finish lesson", "take quiz", "write notes"]\nfor goal in goals:\n    print(goal)',
    hint: "Replace the items with your own study goals.",
  },
  quiz: {
    questions: [
      {
        id: "loop-purpose",
        prompt: "What does a for loop help you do?",
        options: [
          { id: "a", label: "Repeat an action for each item in a group." },
          { id: "b", label: "Turn text into a boolean." },
          { id: "c", label: "Rename Python itself." },
        ],
        correctOptionId: "a",
        explanation:
          "For loops are a clean way to repeat work over a collection of values.",
      },
    ],
  },
  challenge: {
    prompt:
      "Make a list of three snacks and print a sentence for each one.",
    starterCode: 'snacks = ["apple", "toast", "tea"]\n',
    successCriteria: [
      "Create a list with three items.",
      "Use a for loop.",
      'Print a sentence like "I packed apple."',
    ],
  },
  referenceLinks: ["lists", "for-loops", "list-indexing"],
};
