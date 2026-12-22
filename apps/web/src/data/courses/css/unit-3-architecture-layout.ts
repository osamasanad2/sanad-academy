import type { CourseLesson } from "@/data/course-types";
import { cssUnit3Part1 } from "@/data/courses/css/unit-3-part-1";
import { cssUnit3Part2 } from "@/data/courses/css/unit-3-part-2";

export const cssUnit3Lessons: CourseLesson[] = [
  ...cssUnit3Part1,
  ...cssUnit3Part2,
];
