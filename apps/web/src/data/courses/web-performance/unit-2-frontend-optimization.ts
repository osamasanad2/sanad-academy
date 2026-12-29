import type { CourseLesson } from "@/data/course-types";
import { webPerformanceUnit2Part1Lessons } from "@/data/courses/web-performance/unit-2-part-1";
import { webPerformanceUnit2Part2Lessons } from "@/data/courses/web-performance/unit-2-part-2";

export const webPerformanceUnit2Lessons: CourseLesson[] = [
  ...webPerformanceUnit2Part1Lessons,
  ...webPerformanceUnit2Part2Lessons,
];
