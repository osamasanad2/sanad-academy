import type { CourseLesson } from "@/data/course-types";
import { androidKotlinUnit3Part1Lessons } from "@/data/courses/android-kotlin/unit-3-part-1";
import { androidKotlinUnit3Part2Lessons } from "@/data/courses/android-kotlin/unit-3-part-2";

export const androidKotlinUnit3Lessons: CourseLesson[] = [
  ...androidKotlinUnit3Part1Lessons,
  ...androidKotlinUnit3Part2Lessons,
];
