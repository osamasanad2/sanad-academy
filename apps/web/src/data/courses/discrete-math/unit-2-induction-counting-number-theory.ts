import type { CourseLesson } from "@/data/course-types";
import { discreteUnit2Part1Lessons } from "@/data/courses/discrete-math/unit-2-part-1";
import { discreteUnit2Part2Lessons } from "@/data/courses/discrete-math/unit-2-part-2";

export const discreteUnit2Lessons: CourseLesson[] = [
  ...discreteUnit2Part1Lessons,
  ...discreteUnit2Part2Lessons,
];
