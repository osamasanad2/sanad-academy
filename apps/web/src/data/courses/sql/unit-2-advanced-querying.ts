import type { CourseLesson } from "@/data/course-types";
import { sqlUnit2Part1Lessons } from "@/data/courses/sql/unit-2-part-1";
import { sqlUnit2Part2Lessons } from "@/data/courses/sql/unit-2-part-2";

export const sqlUnit2Lessons: CourseLesson[] = [
  ...sqlUnit2Part1Lessons,
  ...sqlUnit2Part2Lessons,
];
