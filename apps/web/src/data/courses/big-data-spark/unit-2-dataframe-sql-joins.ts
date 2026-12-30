import type { CourseLesson } from "@/data/course-types";
import { bigDataSparkUnit2Part1Lessons } from "@/data/courses/big-data-spark/unit-2-part-1";
import { bigDataSparkUnit2Part2Lessons } from "@/data/courses/big-data-spark/unit-2-part-2";
import { bigDataSparkUnit2Part3Lessons } from "@/data/courses/big-data-spark/unit-2-part-3";

export const bigDataSparkUnit2Lessons: CourseLesson[] = [
  ...bigDataSparkUnit2Part1Lessons,
  ...bigDataSparkUnit2Part2Lessons,
  ...bigDataSparkUnit2Part3Lessons,
];
