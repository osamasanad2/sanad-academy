import type { CourseLesson } from "@/data/course-types";
import { devsecopsUnit3Part1Lessons } from "@/data/courses/devsecops/unit-3-part-1";
import { devsecopsUnit3Part2Lessons } from "@/data/courses/devsecops/unit-3-part-2";
import { devsecopsUnit3Part3Lessons } from "@/data/courses/devsecops/unit-3-part-3";
import { devsecopsUnit3Part4Lessons } from "@/data/courses/devsecops/unit-3-part-4";

export const devsecopsUnit3Lessons: CourseLesson[] = [
  ...devsecopsUnit3Part1Lessons,
  ...devsecopsUnit3Part2Lessons,
  ...devsecopsUnit3Part3Lessons,
  ...devsecopsUnit3Part4Lessons,
];
