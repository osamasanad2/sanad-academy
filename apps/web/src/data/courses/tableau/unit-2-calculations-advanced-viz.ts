import type { CourseLesson } from "@/data/course-types";
import { tableauUnit2Part1Lessons } from "@/data/courses/tableau/unit-2-part-1";
import { tableauUnit2Part2Lessons } from "@/data/courses/tableau/unit-2-part-2";

export const tableauUnit2Lessons: CourseLesson[] = [
  ...tableauUnit2Part1Lessons,
  ...tableauUnit2Part2Lessons,
];
