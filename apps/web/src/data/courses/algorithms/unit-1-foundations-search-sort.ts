import type { CourseLesson } from "@/data/course-types";
import { algorithmsUnit1Part1Lessons } from "@/data/courses/algorithms/unit-1-part-1";
import { algorithmsUnit1Part2Lessons } from "@/data/courses/algorithms/unit-1-part-2";

export const algorithmsUnit1Lessons: CourseLesson[] = [
  ...algorithmsUnit1Part1Lessons,
  ...algorithmsUnit1Part2Lessons,
];
