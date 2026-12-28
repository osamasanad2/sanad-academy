import type { CourseLesson } from "@/data/course-types";
import { databaseUnit2Part1Lessons } from "@/data/courses/database-fundamentals/unit-2-part-1";
import { databaseUnit2Part2Lessons } from "@/data/courses/database-fundamentals/unit-2-part-2";

export const databaseUnit2Lessons: CourseLesson[] = [
  ...databaseUnit2Part1Lessons,
  ...databaseUnit2Part2Lessons,
];
