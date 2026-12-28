import type { CourseLesson } from "@/data/course-types";
import { agileUnit3Part1Lessons } from "@/data/courses/agile/unit-3-part-1";
import { agileUnit3Part2Lessons } from "@/data/courses/agile/unit-3-part-2";

export const agileUnit3Lessons: CourseLesson[] = [
  ...agileUnit3Part1Lessons,
  ...agileUnit3Part2Lessons,
];
