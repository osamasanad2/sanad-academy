import type { CourseLesson } from "@/data/course-types";
import { optimizationMathUnit1Part1Lessons } from "@/data/courses/optimization-math/unit-1-part-1";
import { optimizationMathUnit1Part2Lessons } from "@/data/courses/optimization-math/unit-1-part-2";
import { optimizationMathUnit1Part3Lessons } from "@/data/courses/optimization-math/unit-1-part-3";

export const optimizationMathUnit1Lessons: CourseLesson[] = [
  ...optimizationMathUnit1Part1Lessons,
  ...optimizationMathUnit1Part2Lessons,
  ...optimizationMathUnit1Part3Lessons,
];
