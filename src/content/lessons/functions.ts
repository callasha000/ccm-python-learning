import type { Lesson } from "../schema";

export const functionsLesson: Lesson = {
  slug: "functions",
  title: "Reuse Work With Functions",
  summary:
    "Wrap repeated logic in a function so your code stays smaller and easier to read.",
  difficulty: "Beginner",
  durationMinutes: 12,
  objectives: [
    "Define a function with def.",
    "Pass information into a function with parameters.",
    "Return a value from a function.",
  ],
  sections: [
    {
      id: "define",
      title: "Functions group reusable steps",
      paragraphs: [
        "A function gives a block of code a name. Once you define it, you can call it whenever you need the same behavior again.",
        "This keeps your code from repeating the same lines in many places.",
      ],
      example: {
        caption: "A reusable greeting function",
        code: 'def greet(name):\n    print(f"Hello, {name}!")\n\ngreet("Rin")',
        output: "Hello, Rin!",
      },
    },
    {
      id: "return",
      title: "Return values when you want an answer back",
      paragraphs: [
        "Some functions do an action, while others calculate and return a result so you can store or print it later.",
        "Return is especially useful when you want to build larger programs from smaller pieces.",
      ],
      example: {
        caption: "Returning a total",
        code: "def add_points(first, second):\n    return first + second\n\nprint(add_points(3, 4))",
        output: "7",
      },
    },
  ],
  tryIt: {
    title: "Make your own helper",
    starterCode:
      'def cheer(name):\n    print(f"Keep going, {name}!")\n\ncheer("Sam")',
    hint: "Rename the function or change the message to make it your own.",
  },
  quiz: {
    questions: [
      {
        id: "function-benefit",
        prompt: "Why are functions helpful in beginner code?",
        options: [
          { id: "a", label: "They let you reuse a named set of steps." },
          { id: "b", label: "They remove the need for indentation." },
          { id: "c", label: "They only work inside loops." },
        ],
        correctOptionId: "a",
        explanation:
          "Functions reduce repetition and make intent clearer.",
      },
    ],
  },
  challenge: {
    prompt:
      "Write a function called square_number that returns the square of a number, then print the result for 5.",
    starterCode: "def square_number(value):\n    return value\n",
    successCriteria: [
      "Keep the function name square_number.",
      "Return the multiplied result.",
      "Call the function and print the answer.",
    ],
    expectedOutput: "25",
  },
  referenceLinks: ["functions", "parameters", "return-values"],
};
