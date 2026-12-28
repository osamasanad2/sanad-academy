import type { CourseLesson } from "@/data/course-types";
import { databaseUnit3Part1Lessons } from "@/data/courses/database-fundamentals/unit-3-part-1";
import { databaseUnit3Part2Lessons } from "@/data/courses/database-fundamentals/unit-3-part-2";

export const databaseUnit3Lessons: CourseLesson[] = [
  ...databaseUnit3Part1Lessons,
  ...databaseUnit3Part2Lessons,
];
