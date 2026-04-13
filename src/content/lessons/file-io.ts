import type { Lesson } from "../schema";

export const fileIOLesson: Lesson = {
  slug: "file-io",
  title: "Read And Write Files",
  summary:
    "Open a file, read text, and write new text while keeping the file safely closed.",
  difficulty: "Beginner",
  durationMinutes: 11,
  objectives: [
    "Explain what file input and output mean.",
    "Use with open(...) to read a text file.",
    "Write a short message to a file.",
  ],
  sections: [
    {
      id: "reading",
      title: "Files let programs keep information",
      paragraphs: [
        "Variables disappear when a program ends, but files let information stay around for later.",
        "Reading a file means bringing saved text into your program so you can use or show it.",
      ],
      example: {
        caption: "Reading text from a file",
        code: "with open('notes.txt', 'r') as notes:\n    content = notes.read()\n    print(content)",
      },
    },
    {
      id: "writing",
      title: "Use with to open and close a file safely",
      paragraphs: [
        "The with statement is beginner-friendly because it closes the file for you after the block finishes.",
        "Writing mode lets you save a fresh message or simple report.",
      ],
      example: {
        caption: "Writing to a file",
        code: "with open('notes.txt', 'w') as notes:\n    notes.write('Practice again tomorrow.')",
      },
    },
  ],
  tryIt: {
    title: "Draft a reminder message",
    starterCode: "message = 'Review loops after dinner.'\nprint(message)",
    hint: "Imagine this text is what you want to save into a note file.",
  },
  quiz: {
    questions: [
      {
        id: "with-benefit",
        prompt: "Why is with open(...) useful for beginners?",
        options: [
          {
            id: "a",
            label: "It helps manage opening and closing the file safely.",
          },
          { id: "b", label: "It turns every file into a list." },
          { id: "c", label: "It only works with image files." },
        ],
        correctOptionId: "a",
        explanation:
          "The with statement handles cleanup so you do not forget to close the file.",
      },
    ],
  },
  challenge: {
    prompt:
      "Write sample code that saves the line 'Practice makes progress.' to a file called progress.txt.",
    starterCode: "",
    successCriteria: [
      "Use with open(..., 'w').",
      "Call write() with the required sentence.",
      "Name the file progress.txt.",
    ],
  },
  referenceLinks: ["with-open", "read-files", "write-files"],
};
