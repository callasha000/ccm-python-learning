import type { Lesson } from "../schema";

export const dictionariesLesson: Lesson = {
  slug: "dictionaries",
  title: "Organize Facts With Dictionaries",
  summary:
    "Store labeled pieces of information together with key-value pairs.",
  difficulty: "Beginner",
  durationMinutes: 11,
  objectives: [
    "Create a dictionary with keys and values.",
    "Read and update values by key.",
    "Explain when a dictionary fits better than a list.",
  ],
  sections: [
    {
      id: "pairs",
      title: "Dictionaries connect labels to values",
      paragraphs: [
        "A dictionary is helpful when each value needs a label, like a learner profile, a game score, or a set of settings.",
        "Instead of remembering a position like list item 0, you can ask for a specific key such as name or score.",
      ],
      example: {
        caption: "A learner profile",
        code: 'profile = {"name": "Lena", "level": "starter"}\nprint(profile["name"])',
        output: "Lena",
      },
    },
    {
      id: "updates",
      title: "Keys make updates easy to understand",
      paragraphs: [
        "You can change a value by key without touching the rest of the dictionary.",
        "This is useful when your data has named fields that may grow over time.",
      ],
      example: {
        caption: "Updating one field",
        code: 'profile = {"name": "Lena", "level": "starter"}\nprofile["level"] = "growing"\nprint(profile["level"])',
        output: "growing",
      },
    },
  ],
  tryIt: {
    title: "Describe a project",
    starterCode:
      'project = {"name": "flash cards", "status": "idea"}\nprint(project["name"])\nprint(project["status"])',
    hint: "Change the values or add one new key.",
  },
  quiz: {
    questions: [
      {
        id: "dictionary-use",
        prompt: "When is a dictionary more useful than a list?",
        options: [
          {
            id: "a",
            label: "When values need clear labels like name and score.",
          },
          { id: "b", label: "When you never want more than one value." },
          { id: "c", label: "When Python code should stop looping." },
        ],
        correctOptionId: "a",
        explanation:
          "Dictionaries shine when you want to read data by meaning instead of by position.",
      },
    ],
  },
  challenge: {
    prompt:
      "Create a dictionary for a book with title, pages, and finished keys, then print the title and pages.",
    starterCode: "book = {}\n",
    successCriteria: [
      "Use three keys.",
      "Store a string, a number, and a boolean.",
      "Print at least two values by key.",
    ],
  },
  referenceLinks: ["dictionaries", "dictionary-keys", "dictionary-values"],
};
