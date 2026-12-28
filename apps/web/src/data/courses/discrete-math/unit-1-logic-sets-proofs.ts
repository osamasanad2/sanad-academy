import type { CourseLesson } from "@/data/course-types";
import { discreteUnit1Part1Lessons } from "@/data/courses/discrete-math/unit-1-part-1";
import { discreteUnit1Part2Lessons } from "@/data/courses/discrete-math/unit-1-part-2";

export const discreteUnit1Lessons: CourseLesson[] = [
  ...discreteUnit1Part1Lessons,
  ...discreteUnit1Part2Lessons,
];
