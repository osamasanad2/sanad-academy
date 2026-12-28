import type { CourseLesson } from "@/data/course-types";
import { mlUnit2Part1Lessons } from "@/data/courses/machine-learning/unit-2-part-1";
import { mlUnit2Part2Lessons } from "@/data/courses/machine-learning/unit-2-part-2";

export const mlUnit2Lessons: CourseLesson[] = [
  ...mlUnit2Part1Lessons,
  ...mlUnit2Part2Lessons,
];
