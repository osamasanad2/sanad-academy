import type { CourseLesson } from "@/data/course-types";
import { cUnit2Part1Lessons } from "@/data/courses/c-programming/unit-2-pointers-memory-part-1";
import { cUnit2Part2Lessons } from "@/data/courses/c-programming/unit-2-pointers-memory-part-2";

export const cUnit2Lessons: CourseLesson[] = [
  ...cUnit2Part1Lessons,
  ...cUnit2Part2Lessons,
];
