import type { Lesson } from "../schema";
import { conditionalsLesson } from "./conditionals";
import { dictionariesLesson } from "./dictionaries";
import { fileIOLesson } from "./file-io";
import { functionsLesson } from "./functions";
import { listsAndLoopsLesson } from "./lists-and-loops";
import { modulesLesson } from "./modules";
import { practicePatternsLesson } from "./practice-patterns";
import { pythonIntroLesson } from "./python-intro";
import { stringsAndTextLesson } from "./strings-and-text";
import { variablesAndTypesLesson } from "./variables-and-types";

export const lessons: Lesson[] = [
  pythonIntroLesson,
  variablesAndTypesLesson,
  stringsAndTextLesson,
  listsAndLoopsLesson,
  conditionalsLesson,
  functionsLesson,
  dictionariesLesson,
  modulesLesson,
  fileIOLesson,
  practicePatternsLesson,
];
