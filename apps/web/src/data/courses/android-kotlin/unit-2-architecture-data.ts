import type { CourseLesson } from "@/data/course-types";
import { androidKotlinUnit2Part1Lessons } from "@/data/courses/android-kotlin/unit-2-part-1";
import { androidKotlinUnit2Part2Lessons } from "@/data/courses/android-kotlin/unit-2-part-2";

export const androidKotlinUnit2Lessons: CourseLesson[] = [
  ...androidKotlinUnit2Part1Lessons,
  ...androidKotlinUnit2Part2Lessons,
];
