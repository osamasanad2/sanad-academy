import type { CourseLesson } from "@/data/course-types";
import { pythonUnit2Part1 } from "@/data/courses/python/unit-2-part-1";
import { pythonUnit2Part2 } from "@/data/courses/python/unit-2-part-2";
import { pythonUnit2Part3 } from "@/data/courses/python/unit-2-part-3";

export const pythonUnit2Lessons: CourseLesson[] = [
  ...pythonUnit2Part1,
  ...pythonUnit2Part2,
  ...pythonUnit2Part3,
];
