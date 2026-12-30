import type { CourseLesson } from "@/data/course-types";
import { cUnit1Part1Lessons } from "@/data/courses/c-programming/unit-1-foundations-part-1";
import { cUnit1Part2Lessons } from "@/data/courses/c-programming/unit-1-foundations-part-2";

export const cUnit1Lessons: CourseLesson[] = [
  ...cUnit1Part1Lessons,
  ...cUnit1Part2Lessons,
];
