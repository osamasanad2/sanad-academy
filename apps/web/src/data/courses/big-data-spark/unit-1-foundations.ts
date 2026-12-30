import type { CourseLesson } from "@/data/course-types";
import { bigDataSparkUnit1Part1Lessons } from "@/data/courses/big-data-spark/unit-1-part-1";
import { bigDataSparkUnit1Part2Lessons } from "@/data/courses/big-data-spark/unit-1-part-2";
import { bigDataSparkUnit1Part3Lessons } from "@/data/courses/big-data-spark/unit-1-part-3";

export const bigDataSparkUnit1Lessons: CourseLesson[] = [
  ...bigDataSparkUnit1Part1Lessons,
  ...bigDataSparkUnit1Part2Lessons,
  ...bigDataSparkUnit1Part3Lessons,
];
