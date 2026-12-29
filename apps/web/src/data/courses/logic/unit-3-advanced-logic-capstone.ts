import type { CourseLesson } from "@/data/course-types";
import { logicUnit3Part1Lessons } from "@/data/courses/logic/unit-3-part-1";
import { logicUnit3Part2Lessons } from "@/data/courses/logic/unit-3-part-2";

export const logicUnit3Lessons: CourseLesson[] = [
  ...logicUnit3Part1Lessons,
  ...logicUnit3Part2Lessons,
];
