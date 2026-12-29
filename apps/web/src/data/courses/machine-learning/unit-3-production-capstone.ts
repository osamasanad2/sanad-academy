import type { CourseLesson } from "@/data/course-types";
import { mlUnit3Part1Lessons } from "@/data/courses/machine-learning/unit-3-part-1";
import { mlUnit3Part2Lessons } from "@/data/courses/machine-learning/unit-3-part-2";

export const mlUnit3Lessons: CourseLesson[] = [
  ...mlUnit3Part1Lessons,
  ...mlUnit3Part2Lessons,
];
