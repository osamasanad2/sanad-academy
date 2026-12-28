import type { CourseLesson } from "@/data/course-types";
import { sqlUnit3Part1Lessons } from "@/data/courses/sql/unit-3-part-1";
import { sqlUnit3Part2Lessons } from "@/data/courses/sql/unit-3-part-2";

export const sqlUnit3Lessons: CourseLesson[] = [
  ...sqlUnit3Part1Lessons,
  ...sqlUnit3Part2Lessons,
];
