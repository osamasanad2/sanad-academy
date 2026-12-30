import type { CourseLesson } from "@/data/course-types";
import { optimizationMathUnit2Part1Lessons } from "@/data/courses/optimization-math/unit-2-part-1";
import { optimizationMathUnit2Part2Lessons } from "@/data/courses/optimization-math/unit-2-part-2";
import { optimizationMathUnit2Part3Lessons } from "@/data/courses/optimization-math/unit-2-part-3";
import { optimizationMathUnit2Part4Lessons } from "@/data/courses/optimization-math/unit-2-part-4";

export const optimizationMathUnit2Lessons: CourseLesson[] = [
  ...optimizationMathUnit2Part1Lessons,
  ...optimizationMathUnit2Part2Lessons,
  ...optimizationMathUnit2Part3Lessons,
  ...optimizationMathUnit2Part4Lessons,
];
