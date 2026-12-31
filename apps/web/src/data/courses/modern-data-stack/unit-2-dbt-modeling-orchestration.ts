import type { CourseLesson } from "@/data/course-types";
import { modernDataStackUnit2Part1Lessons } from "@/data/courses/modern-data-stack/unit-2-part-1";
import { modernDataStackUnit2Part2Lessons } from "@/data/courses/modern-data-stack/unit-2-part-2";
import { modernDataStackUnit2Part3Lessons } from "@/data/courses/modern-data-stack/unit-2-part-3";
import { modernDataStackUnit2Part4Lessons } from "@/data/courses/modern-data-stack/unit-2-part-4";

export const modernDataStackUnit2Lessons: CourseLesson[] = [
  ...modernDataStackUnit2Part1Lessons,
  ...modernDataStackUnit2Part2Lessons,
  ...modernDataStackUnit2Part3Lessons,
  ...modernDataStackUnit2Part4Lessons,
];
