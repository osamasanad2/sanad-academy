import type { CourseLesson } from "@/data/course-types";
import { tableauUnit3Part1Lessons } from "@/data/courses/tableau/unit-3-part-1";
import { tableauUnit3Part2Lessons } from "@/data/courses/tableau/unit-3-part-2";

export const tableauUnit3Lessons: CourseLesson[] = [
  ...tableauUnit3Part1Lessons,
  ...tableauUnit3Part2Lessons,
];
