import type { CourseLesson } from "@/data/course-types";
import { javaUnit3Part1Lessons } from "@/data/courses/java/unit-3-part-1";
import { javaUnit3Part2Lessons } from "@/data/courses/java/unit-3-part-2";

export const javaUnit3Lessons: CourseLesson[] = [
  ...javaUnit3Part1Lessons,
  ...javaUnit3Part2Lessons,
];
