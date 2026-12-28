import type { CourseLesson } from "@/data/course-types";
import { postgresqlUnit3Part1Lessons } from "@/data/courses/postgresql/unit-3-part-1";
import { postgresqlUnit3Part2Lessons } from "@/data/courses/postgresql/unit-3-part-2";

export const postgresqlUnit3Lessons: CourseLesson[] = [
  ...postgresqlUnit3Part1Lessons,
  ...postgresqlUnit3Part2Lessons,
];
