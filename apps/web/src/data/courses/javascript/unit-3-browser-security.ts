import type { CourseLesson } from "@/data/course-types";
import { jsUnit3Part1 } from "@/data/courses/javascript/unit-3-part-1";
import { jsUnit3Part2 } from "@/data/courses/javascript/unit-3-part-2";
import { jsUnit3Part3 } from "@/data/courses/javascript/unit-3-part-3";

export const jsUnit3Lessons: CourseLesson[] = [
  ...jsUnit3Part1,
  ...jsUnit3Part2,
  ...jsUnit3Part3,
];
