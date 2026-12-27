import type { CourseLesson } from "@/data/course-types";
import { networkingUnit1Part1Lessons } from "@/data/courses/networking-fundamentals/unit-1-part-1";
import { networkingUnit1Part2Lessons } from "@/data/courses/networking-fundamentals/unit-1-part-2";

export const networkingUnit1Lessons: CourseLesson[] = [
  ...networkingUnit1Part1Lessons,
  ...networkingUnit1Part2Lessons,
];
