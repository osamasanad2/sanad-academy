import type { CourseLesson } from "@/data/course-types";
import { pythonUnit3Part1 } from "@/data/courses/python/unit-3-part-1";
import { pythonUnit3Part2 } from "@/data/courses/python/unit-3-part-2";
import { pythonUnit3Part3 } from "@/data/courses/python/unit-3-part-3";

export const pythonUnit3Lessons: CourseLesson[] = [
  ...pythonUnit3Part1,
  ...pythonUnit3Part2,
  ...pythonUnit3Part3,
];
