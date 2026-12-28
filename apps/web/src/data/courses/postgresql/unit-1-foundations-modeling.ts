import type { CourseLesson } from "@/data/course-types";
import { postgresqlUnit1Part1Lessons } from "@/data/courses/postgresql/unit-1-part-1";
import { postgresqlUnit1Part2Lessons } from "@/data/courses/postgresql/unit-1-part-2";

export const postgresqlUnit1Lessons: CourseLesson[] = [
  ...postgresqlUnit1Part1Lessons,
  ...postgresqlUnit1Part2Lessons,
];
