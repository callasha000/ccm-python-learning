import type { Lesson } from "../schema";

export const conditionalsLesson: Lesson = {
  slug: "conditionals",
  title: "Choose Paths With Conditionals",
  summary:
    "Use if, elif, and else to make a program respond to different situations.",
  difficulty: "Beginner",
  durationMinutes: 11,
  objectives: [
    "Write an if statement.",
    "Compare values with common operators.",
    "Add an else path when the first condition is not true.",
  ],
  sections: [
    {
      id: "if-basics",
      title: "Conditionals let code make choices",
      paragraphs: [
        "An if statement asks a question that can be true or false. If the answer is true, Python runs the indented block below it.",
        "This helps programs react to scores, names, menu choices, or any other changing value.",
      ],
      example: {
        caption: "Checking a study score",
        code: 'score = 9\nif score >= 8:\n    print("Nice work!")',
        output: "Nice work!",
      },
    },
    {
      id: "else-branches",
      title: "Else catches the other path",
      paragraphs: [
        "If the first condition is not true, an else block gives you a clear backup action.",
        "You can also use elif to test another condition before falling back to else.",
      ],
      example: {
        caption: "Two possible responses",
        code: 'has_notes = False\nif has_notes:\n    print("Review your notes.")\nelse:\n    print("Write notes after the lesson.")',
        output: "Write notes after the lesson.",
      },
    },
  ],
  tryIt: {
    title: "Respond to a quiz score",
    starterCode:
      'score = 6\nif score >= 7:\n    print("You passed the quiz.")\nelse:\n    print("Try one more round.")',
    hint: "Change the score and read both outcomes.",
  },
  quiz: {
    questions: [
      {
        id: "else-meaning",
        prompt: "When does an else block run?",
        options: [
          { id: "a", label: "Only when the if condition is false." },
          { id: "b", label: "Every time the program starts." },
          { id: "c", label: "Only after a for loop." },
        ],
        correctOptionId: "a",
        explanation:
          "Else is the fallback branch when the earlier condition does not pass.",
      },
    ],
  },
  challenge: {
    prompt:
      "Write a program that checks whether a learner practiced at least 20 minutes today and prints the right message.",
    starterCode: "minutes_practiced = 0\n",
    successCriteria: [
      "Use an if statement with a comparison.",
      "Print one message when the goal is reached.",
      "Print a different message otherwise.",
    ],
  },
  referenceLinks: ["if-statements", "comparison-operators", "booleans"],
};
