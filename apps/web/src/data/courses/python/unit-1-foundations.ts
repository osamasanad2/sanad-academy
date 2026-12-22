import type { CourseLesson } from "@/data/course-types";
import { pythonUnit1Part1 } from "@/data/courses/python/unit-1-part-1";
import { pythonUnit1Part2 } from "@/data/courses/python/unit-1-part-2";
import { pythonUnit1Part3 } from "@/data/courses/python/unit-1-part-3";

export const pythonUnit1Lessons: CourseLesson[] = [
  ...pythonUnit1Part1,
  ...pythonUnit1Part2,
  ...pythonUnit1Part3,
];
