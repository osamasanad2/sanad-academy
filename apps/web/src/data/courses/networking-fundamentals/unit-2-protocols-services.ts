import type { CourseLesson } from "@/data/course-types";
import { networkingUnit2Part1Lessons } from "@/data/courses/networking-fundamentals/unit-2-part-1";
import { networkingUnit2Part2Lessons } from "@/data/courses/networking-fundamentals/unit-2-part-2";

export const networkingUnit2Lessons: CourseLesson[] = [
  ...networkingUnit2Part1Lessons,
  ...networkingUnit2Part2Lessons,
];
