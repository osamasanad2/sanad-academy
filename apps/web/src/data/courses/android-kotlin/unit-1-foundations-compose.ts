import type { CourseLesson } from "@/data/course-types";
import { androidKotlinUnit1Part1Lessons } from "@/data/courses/android-kotlin/unit-1-part-1";
import { androidKotlinUnit1Part2Lessons } from "@/data/courses/android-kotlin/unit-1-part-2";

export const androidKotlinUnit1Lessons: CourseLesson[] = [
  ...androidKotlinUnit1Part1Lessons,
  ...androidKotlinUnit1Part2Lessons,
];
