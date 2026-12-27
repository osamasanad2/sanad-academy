import type { CourseLesson } from "@/data/course-types";
import { rustUnit3Part1Lessons } from "@/data/courses/rust/unit-3-part-1";
import { rustUnit3Part2Lessons } from "@/data/courses/rust/unit-3-part-2";

export const rustUnit3Lessons: CourseLesson[] = [
  ...rustUnit3Part1Lessons,
  ...rustUnit3Part2Lessons,
];
