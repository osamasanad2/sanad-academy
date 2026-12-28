import type { CourseLesson } from "@/data/course-types";
import { agileUnit2Part1Lessons } from "@/data/courses/agile/unit-2-part-1";
import { agileUnit2Part2Lessons } from "@/data/courses/agile/unit-2-part-2";

export const agileUnit2Lessons: CourseLesson[] = [
  ...agileUnit2Part1Lessons,
  ...agileUnit2Part2Lessons,
];
