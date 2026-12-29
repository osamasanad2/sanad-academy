import type { CourseLesson } from "@/data/course-types";
import { agileUnit1Part1Lessons } from "@/data/courses/agile/unit-1-part-1";
import { agileUnit1Part2Lessons } from "@/data/courses/agile/unit-1-part-2";

export const agileUnit1Lessons: CourseLesson[] = [
  ...agileUnit1Part1Lessons,
  ...agileUnit1Part2Lessons,
];
