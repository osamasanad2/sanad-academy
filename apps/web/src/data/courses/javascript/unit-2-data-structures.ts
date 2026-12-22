import type { CourseLesson } from "@/data/course-types";
import { jsUnit2Part1 } from "@/data/courses/javascript/unit-2-part-1";
import { jsUnit2Part2 } from "@/data/courses/javascript/unit-2-part-2";
import { jsUnit2Part3 } from "@/data/courses/javascript/unit-2-part-3";

export const jsUnit2Lessons: CourseLesson[] = [
  ...jsUnit2Part1,
  ...jsUnit2Part2,
  ...jsUnit2Part3,
];
