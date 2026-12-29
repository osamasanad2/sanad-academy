import type { CourseLesson } from "@/data/course-types";
import { mlopsUnit2Part1Lessons } from "@/data/courses/mlops/unit-2-part-1";
import { mlopsUnit2Part2Lessons } from "@/data/courses/mlops/unit-2-part-2";

export const mlopsUnit2Lessons: CourseLesson[] = [
  ...mlopsUnit2Part1Lessons,
  ...mlopsUnit2Part2Lessons,
];
