import type { CourseLesson } from "@/data/course-types";
import { modernDataStackUnit3Part1Lessons } from "@/data/courses/modern-data-stack/unit-3-part-1";
import { modernDataStackUnit3Part2Lessons } from "@/data/courses/modern-data-stack/unit-3-part-2";
import { modernDataStackUnit3Part3Lessons } from "@/data/courses/modern-data-stack/unit-3-part-3";
import { modernDataStackUnit3Part4Lessons } from "@/data/courses/modern-data-stack/unit-3-part-4";

export const modernDataStackUnit3Lessons: CourseLesson[] = [
  ...modernDataStackUnit3Part1Lessons,
  ...modernDataStackUnit3Part2Lessons,
  ...modernDataStackUnit3Part3Lessons,
  ...modernDataStackUnit3Part4Lessons,
];
