import type { CourseLesson } from "@/data/course-types";
import { logicUnit1Part1Lessons } from "@/data/courses/logic/unit-1-part-1";
import { logicUnit1Part2Lessons } from "@/data/courses/logic/unit-1-part-2";

export const logicUnit1Lessons: CourseLesson[] = [
  ...logicUnit1Part1Lessons,
  ...logicUnit1Part2Lessons,
];
