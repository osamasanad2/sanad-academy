import type { CourseLesson } from "@/data/course-types";
import { devsecopsUnit1Part1Lessons } from "@/data/courses/devsecops/unit-1-part-1";
import { devsecopsUnit1Part2Lessons } from "@/data/courses/devsecops/unit-1-part-2";
import { devsecopsUnit1Part3Lessons } from "@/data/courses/devsecops/unit-1-part-3";
import { devsecopsUnit1Part4Lessons } from "@/data/courses/devsecops/unit-1-part-4";

export const devsecopsUnit1Lessons: CourseLesson[] = [
  ...devsecopsUnit1Part1Lessons,
  ...devsecopsUnit1Part2Lessons,
  ...devsecopsUnit1Part3Lessons,
  ...devsecopsUnit1Part4Lessons,
];
