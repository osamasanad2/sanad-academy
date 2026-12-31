import type { CourseLesson } from "@/data/course-types";
import { devsecopsUnit2Part1Lessons } from "@/data/courses/devsecops/unit-2-part-1";
import { devsecopsUnit2Part2Lessons } from "@/data/courses/devsecops/unit-2-part-2";
import { devsecopsUnit2Part3Lessons } from "@/data/courses/devsecops/unit-2-part-3";
import { devsecopsUnit2Part4Lessons } from "@/data/courses/devsecops/unit-2-part-4";

export const devsecopsUnit2Lessons: CourseLesson[] = [
  ...devsecopsUnit2Part1Lessons,
  ...devsecopsUnit2Part2Lessons,
  ...devsecopsUnit2Part3Lessons,
  ...devsecopsUnit2Part4Lessons,
];
