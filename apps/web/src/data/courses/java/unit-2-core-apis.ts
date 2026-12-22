import type { CourseLesson } from "@/data/course-types";
import { javaUnit2Part1Lessons } from "@/data/courses/java/unit-2-part-1";
import { javaUnit2Part2Lessons } from "@/data/courses/java/unit-2-part-2";

export const javaUnit2Lessons: CourseLesson[] = [
  ...javaUnit2Part1Lessons,
  ...javaUnit2Part2Lessons,
];
