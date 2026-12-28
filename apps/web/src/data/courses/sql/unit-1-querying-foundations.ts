import type { CourseLesson } from "@/data/course-types";
import { sqlUnit1Part1Lessons } from "@/data/courses/sql/unit-1-part-1";
import { sqlUnit1Part2Lessons } from "@/data/courses/sql/unit-1-part-2";

export const sqlUnit1Lessons: CourseLesson[] = [
  ...sqlUnit1Part1Lessons,
  ...sqlUnit1Part2Lessons,
];
