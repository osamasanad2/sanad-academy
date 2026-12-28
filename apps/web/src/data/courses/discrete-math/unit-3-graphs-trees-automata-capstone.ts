import type { CourseLesson } from "@/data/course-types";
import { discreteUnit3Part1Lessons } from "@/data/courses/discrete-math/unit-3-part-1";
import { discreteUnit3Part2Lessons } from "@/data/courses/discrete-math/unit-3-part-2";

export const discreteUnit3Lessons: CourseLesson[] = [
  ...discreteUnit3Part1Lessons,
  ...discreteUnit3Part2Lessons,
];
