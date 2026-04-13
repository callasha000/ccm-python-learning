import type { Lesson } from "../schema";

export const stringsAndTextLesson: Lesson = {
  slug: "strings-and-text",
  title: "Shape Text With Strings",
  summary:
    "Build messages with strings, combine text, and clean up user-facing output.",
  difficulty: "Beginner",
  durationMinutes: 10,
  objectives: [
    "Create string values with quotes.",
    "Join text with concatenation and f-strings.",
    "Use simple string methods to tidy output.",
  ],
  sections: [
    {
      id: "quotes",
      title: "Strings are text inside quotes",
      paragraphs: [
        "A string is text wrapped in single or double quotes. Python treats the quoted content as one value.",
        "You can store names, labels, and even punctuation-heavy sentences inside a string.",
      ],
      example: {
        caption: "A string value",
        code: 'favorite_topic = "loops"\nprint(favorite_topic)',
        output: "loops",
      },
    },
    {
      id: "formatting",
      title: "F-strings make messages easier to read",
      paragraphs: [
        "You can build a message by adding strings together, but f-strings are often clearer because they let you place variables directly inside the text.",
        "Methods like upper(), lower(), and strip() help you prepare text for display or comparison.",
      ],
      example: {
        caption: "Formatting text with an f-string",
        code: 'name = "Mina"\nlesson = "strings"\nprint(f"{name} is practicing {lesson}.")',
        output: "Mina is practicing strings.",
      },
    },
  ],
  tryIt: {
    title: "Build a study reminder",
    starterCode:
      'name = "Jay"\ntopic = "functions"\nprint(f"{name}, review {topic} tonight.")',
    hint: "Swap in your own name and topic, then change the reminder text.",
  },
  quiz: {
    questions: [
      {
        id: "f-string-use",
        prompt: "Why do many Python learners like f-strings?",
        options: [
          {
            id: "a",
            label:
              "They put variables into readable text without lots of extra punctuation.",
          },
          { id: "b", label: "They only work with numbers." },
          { id: "c", label: "They automatically save to files." },
        ],
        correctOptionId: "a",
        explanation:
          "F-strings make it easy to blend values into a sentence.",
      },
    ],
  },
  challenge: {
    prompt:
      "Write a one-line progress update that includes a learner name and a lesson topic.",
    starterCode: 'learner = "Kai"\nlesson = "lists"\n',
    successCriteria: [
      "Use an f-string.",
      "Include both variables in the message.",
      "Print the final sentence.",
    ],
  },
  referenceLinks: ["strings", "f-strings", "string-methods"],
};
