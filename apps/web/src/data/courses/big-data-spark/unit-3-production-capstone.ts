import type { CourseLesson } from "@/data/course-types";
import { bigDataSparkUnit3Part1Lessons } from "@/data/courses/big-data-spark/unit-3-part-1";
import { bigDataSparkUnit3Part2Lessons } from "@/data/courses/big-data-spark/unit-3-part-2";
import { bigDataSparkUnit3Part3Lessons } from "@/data/courses/big-data-spark/unit-3-part-3";

export const bigDataSparkUnit3Lessons: CourseLesson[] = [
  ...bigDataSparkUnit3Part1Lessons,
  ...bigDataSparkUnit3Part2Lessons,
  ...bigDataSparkUnit3Part3Lessons,
];
