import type { CourseLesson } from "@/data/course-types";
import { jsUnit1Part1 } from "@/data/courses/javascript/unit-1-part-1";
import { jsUnit1Part2 } from "@/data/courses/javascript/unit-1-part-2";
import { jsUnit1Part3 } from "@/data/courses/javascript/unit-1-part-3";

export const jsUnit1Lessons: CourseLesson[] = [
  ...jsUnit1Part1,
  ...jsUnit1Part2,
  ...jsUnit1Part3,
];
