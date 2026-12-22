import type { CourseLesson } from "@/data/course-types";
import { cssUnit1Part1 } from "@/data/courses/css/unit-1-part-1";
import { cssUnit1Part2 } from "@/data/courses/css/unit-1-part-2";

export const cssUnit1Lessons: CourseLesson[] = [
  ...cssUnit1Part1,
  ...cssUnit1Part2,
];
