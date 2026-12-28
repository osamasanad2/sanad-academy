import type { CourseLesson } from "@/data/course-types";
import { mlUnit1Part1Lessons } from "@/data/courses/machine-learning/unit-1-part-1";
import { mlUnit1Part2Lessons } from "@/data/courses/machine-learning/unit-1-part-2";

export const mlUnit1Lessons: CourseLesson[] = [
  ...mlUnit1Part1Lessons,
  ...mlUnit1Part2Lessons,
];
