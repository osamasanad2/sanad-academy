import type { CourseLesson } from "@/data/course-types";
import { rustUnit2Part1Lessons } from "@/data/courses/rust/unit-2-part-1";
import { rustUnit2Part2Lessons } from "@/data/courses/rust/unit-2-part-2";

export const rustUnit2Lessons: CourseLesson[] = [
  ...rustUnit2Part1Lessons,
  ...rustUnit2Part2Lessons,
];
