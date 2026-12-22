import type { CourseLesson } from "@/data/course-types";
import { tsUnit2Part1Lessons } from "@/data/courses/typescript/unit-2-part-1";
import { tsUnit2Part2Lessons } from "@/data/courses/typescript/unit-2-part-2";

export const tsUnit2Lessons: CourseLesson[] = [
  ...tsUnit2Part1Lessons,
  ...tsUnit2Part2Lessons,
];
