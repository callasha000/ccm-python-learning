import type { Lesson } from "../schema";

export const practicePatternsLesson: Lesson = {
  slug: "practice-patterns",
  title: "Practice Small Python Patterns",
  summary:
    "Combine variables, loops, conditionals, and functions in tiny everyday patterns you can reuse.",
  difficulty: "Beginner",
  durationMinutes: 12,
  objectives: [
    "Recognize a pattern as a reusable coding shape.",
    "Combine core Python tools in one short program.",
    "Choose a simple structure for a small problem.",
  ],
  sections: [
    {
      id: "pattern-idea",
      title: "Patterns are small problem-solving recipes",
      paragraphs: [
        "A pattern is a shape of code that comes up again and again, like counting items, checking a condition, or building a simple summary.",
        "Once you spot the pattern, starting a new solution feels easier because you are not building from zero.",
      ],
      example: {
        caption: "Counting completed lessons",
        code: "completed = [True, False, True]\ncount = 0\nfor item in completed:\n    if item:\n        count += 1\nprint(count)",
        output: "2",
      },
    },
    {
      id: "blend-tools",
      title: "Small programs often blend several basics",
      paragraphs: [
        "Real beginner projects rarely use only one concept. A tiny tracker might use a list, a loop, an if statement, and a function in just a few lines.",
        "Practicing these blends helps you move from isolated lessons to useful scripts.",
      ],
      example: {
        caption: "A small status helper",
        code: "def status(minutes):\n    if minutes >= 20:\n        return 'goal reached'\n    return 'keep going'\n\nprint(status(25))",
        output: "goal reached",
      },
    },
  ],
  tryIt: {
    title: "Blend two or three basics",
    starterCode:
      "scores = [4, 7, 9]\nfor score in scores:\n    if score >= 7:\n        print('ready for the next lesson')\n",
    hint: "Change the scores or the message to make the pattern yours.",
  },
  quiz: {
    questions: [
      {
        id: "pattern-purpose",
        prompt: "Why do practice patterns matter?",
        options: [
          {
            id: "a",
            label: "They help you reuse familiar code shapes in new problems.",
          },
          { id: "b", label: "They remove the need for testing." },
          {
            id: "c",
            label: "They only apply to advanced machine learning.",
          },
        ],
        correctOptionId: "a",
        explanation:
          "Patterns shorten the distance between a blank page and a working idea.",
      },
    ],
  },
  challenge: {
    prompt:
      "Write a short program that loops through three temperatures and prints 'warm' for values 70 or higher and 'cool' otherwise.",
    starterCode: "temperatures = [68, 72, 75]\n",
    successCriteria: [
      "Use a list and a for loop.",
      "Use an if statement inside the loop.",
      "Print one of two labels for each temperature.",
    ],
  },
  referenceLinks: ["for-loops", "if-statements", "functions"],
};
