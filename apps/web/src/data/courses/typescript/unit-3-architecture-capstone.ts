import type { CourseLesson } from "@/data/course-types";
import { tsUnit3Part1Lessons } from "@/data/courses/typescript/unit-3-part-1";
import { tsUnit3Part2Lessons } from "@/data/courses/typescript/unit-3-part-2";

export const tsUnit3Lessons: CourseLesson[] = [
  ...tsUnit3Part1Lessons,
  ...tsUnit3Part2Lessons,
];
