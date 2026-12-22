import type { CourseLesson } from "@/data/course-types";
import { javaUnit1Part1Lessons } from "@/data/courses/java/unit-1-part-1";
import { javaUnit1Part2Lessons } from "@/data/courses/java/unit-1-part-2";

export const javaUnit1Lessons: CourseLesson[] = [
  ...javaUnit1Part1Lessons,
  ...javaUnit1Part2Lessons,
];
