import type { CourseLesson } from "@/data/course-types";
import { tsUnit1Part1Lessons } from "@/data/courses/typescript/unit-1-part-1";
import { tsUnit1Part2Lessons } from "@/data/courses/typescript/unit-1-part-2";

export const tsUnit1Lessons: CourseLesson[] = [
  ...tsUnit1Part1Lessons,
  ...tsUnit1Part2Lessons,
];
