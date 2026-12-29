import type { CourseLesson } from "@/data/course-types";
import { algorithmsUnit2Part1Lessons } from "@/data/courses/algorithms/unit-2-part-1";
import { algorithmsUnit2Part2Lessons } from "@/data/courses/algorithms/unit-2-part-2";

export const algorithmsUnit2Lessons: CourseLesson[] = [
  ...algorithmsUnit2Part1Lessons,
  ...algorithmsUnit2Part2Lessons,
];
