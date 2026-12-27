import type { CourseLesson } from "@/data/course-types";
import { rustUnit1Part1Lessons } from "@/data/courses/rust/unit-1-part-1";
import { rustUnit1Part2Lessons } from "@/data/courses/rust/unit-1-part-2";

export const rustUnit1Lessons: CourseLesson[] = [
  ...rustUnit1Part1Lessons,
  ...rustUnit1Part2Lessons,
];
