import type { CourseLesson } from "@/data/course-types";
import { cssUnit2Part1 } from "@/data/courses/css/unit-2-part-1";
import { cssUnit2Part2 } from "@/data/courses/css/unit-2-part-2";

export const cssUnit2Lessons: CourseLesson[] = [
  ...cssUnit2Part1,
  ...cssUnit2Part2,
];
