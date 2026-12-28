import type { CourseLesson } from "@/data/course-types";
import { databaseUnit1Part1Lessons } from "@/data/courses/database-fundamentals/unit-1-part-1";
import { databaseUnit1Part2Lessons } from "@/data/courses/database-fundamentals/unit-1-part-2";

export const databaseUnit1Lessons: CourseLesson[] = [
  ...databaseUnit1Part1Lessons,
  ...databaseUnit1Part2Lessons,
];
