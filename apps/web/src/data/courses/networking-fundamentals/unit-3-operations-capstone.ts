import type { CourseLesson } from "@/data/course-types";
import { networkingUnit3Part1Lessons } from "@/data/courses/networking-fundamentals/unit-3-part-1";
import { networkingUnit3Part2Lessons } from "@/data/courses/networking-fundamentals/unit-3-part-2";

export const networkingUnit3Lessons: CourseLesson[] = [
  ...networkingUnit3Part1Lessons,
  ...networkingUnit3Part2Lessons,
];
