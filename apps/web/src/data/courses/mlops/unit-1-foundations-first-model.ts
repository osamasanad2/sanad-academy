import type { CourseLesson } from "@/data/course-types";
import { mlopsUnit1Part1Lessons } from "@/data/courses/mlops/unit-1-part-1";
import { mlopsUnit1Part2Lessons } from "@/data/courses/mlops/unit-1-part-2";

export const mlopsUnit1Lessons: CourseLesson[] = [
  ...mlopsUnit1Part1Lessons,
  ...mlopsUnit1Part2Lessons,
];
