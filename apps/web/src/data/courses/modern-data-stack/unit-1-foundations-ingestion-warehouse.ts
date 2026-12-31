import type { CourseLesson } from "@/data/course-types";
import { modernDataStackUnit1Part1Lessons } from "@/data/courses/modern-data-stack/unit-1-part-1";
import { modernDataStackUnit1Part2Lessons } from "@/data/courses/modern-data-stack/unit-1-part-2";
import { modernDataStackUnit1Part3Lessons } from "@/data/courses/modern-data-stack/unit-1-part-3";
import { modernDataStackUnit1Part4Lessons } from "@/data/courses/modern-data-stack/unit-1-part-4";

export const modernDataStackUnit1Lessons: CourseLesson[] = [
  ...modernDataStackUnit1Part1Lessons,
  ...modernDataStackUnit1Part2Lessons,
  ...modernDataStackUnit1Part3Lessons,
  ...modernDataStackUnit1Part4Lessons,
];
