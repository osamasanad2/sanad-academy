import type { CourseLesson } from "@/data/course-types";
import { jsUnit4Part1 } from "@/data/courses/javascript/unit-4-part-1";
import { jsUnit4Part2 } from "@/data/courses/javascript/unit-4-part-2";
import { jsUnit4Part3 } from "@/data/courses/javascript/unit-4-part-3";

export const jsUnit4Lessons: CourseLesson[] = [
  ...jsUnit4Part1,
  ...jsUnit4Part2,
  ...jsUnit4Part3,
];
