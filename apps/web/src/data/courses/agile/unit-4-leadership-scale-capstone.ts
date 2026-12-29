import type { CourseLesson } from "@/data/course-types";
import { agileUnit4Part1Lessons } from "@/data/courses/agile/unit-4-part-1";
import { agileUnit4Part2Lessons } from "@/data/courses/agile/unit-4-part-2";

export const agileUnit4Lessons: CourseLesson[] = [
  ...agileUnit4Part1Lessons,
  ...agileUnit4Part2Lessons,
];
