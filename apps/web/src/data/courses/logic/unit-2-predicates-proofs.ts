import type { CourseLesson } from "@/data/course-types";
import { logicUnit2Part1Lessons } from "@/data/courses/logic/unit-2-part-1";
import { logicUnit2Part2Lessons } from "@/data/courses/logic/unit-2-part-2";

export const logicUnit2Lessons: CourseLesson[] = [
  ...logicUnit2Part1Lessons,
  ...logicUnit2Part2Lessons,
];
