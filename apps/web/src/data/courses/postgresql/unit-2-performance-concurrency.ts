import type { CourseLesson } from "@/data/course-types";
import { postgresqlUnit2Part1Lessons } from "@/data/courses/postgresql/unit-2-part-1";
import { postgresqlUnit2Part2Lessons } from "@/data/courses/postgresql/unit-2-part-2";

export const postgresqlUnit2Lessons: CourseLesson[] = [
  ...postgresqlUnit2Part1Lessons,
  ...postgresqlUnit2Part2Lessons,
];
