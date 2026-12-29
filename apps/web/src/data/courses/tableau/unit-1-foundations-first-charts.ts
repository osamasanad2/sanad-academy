import type { CourseLesson } from "@/data/course-types";
import { tableauUnit1Part1Lessons } from "@/data/courses/tableau/unit-1-part-1";
import { tableauUnit1Part2Lessons } from "@/data/courses/tableau/unit-1-part-2";

export const tableauUnit1Lessons: CourseLesson[] = [
  ...tableauUnit1Part1Lessons,
  ...tableauUnit1Part2Lessons,
];
