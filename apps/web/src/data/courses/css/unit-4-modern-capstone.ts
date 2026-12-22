import type { CourseLesson } from "@/data/course-types";
import { cssUnit4Part1 } from "@/data/courses/css/unit-4-part-1";
import { cssUnit4Part2 } from "@/data/courses/css/unit-4-part-2";

export const cssUnit4Lessons: CourseLesson[] = [
  ...cssUnit4Part1,
  ...cssUnit4Part2,
];
