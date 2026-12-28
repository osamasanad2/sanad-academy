import type { CourseLesson } from "@/data/course-types";
import { mlopsUnit3Part1Lessons } from "@/data/courses/mlops/unit-3-part-1";
import { mlopsUnit3Part2Lessons } from "@/data/courses/mlops/unit-3-part-2";

export const mlopsUnit3Lessons: CourseLesson[] = [
  ...mlopsUnit3Part1Lessons,
  ...mlopsUnit3Part2Lessons,
];
