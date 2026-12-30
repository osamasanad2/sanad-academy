import type { CourseLesson } from "@/data/course-types";
import { optimizationMathUnit3Part1Lessons } from "@/data/courses/optimization-math/unit-3-part-1";
import { optimizationMathUnit3Part2Lessons } from "@/data/courses/optimization-math/unit-3-part-2";
import { optimizationMathUnit3Part3Lessons } from "@/data/courses/optimization-math/unit-3-part-3";

export const optimizationMathUnit3Lessons: CourseLesson[] = [
  ...optimizationMathUnit3Part1Lessons,
  ...optimizationMathUnit3Part2Lessons,
  ...optimizationMathUnit3Part3Lessons,
];
