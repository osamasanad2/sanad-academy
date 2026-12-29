import type { CourseLesson } from "@/data/course-types";
import { webPerformanceUnit1Part1Lessons } from "@/data/courses/web-performance/unit-1-part-1";
import { webPerformanceUnit1Part2Lessons } from "@/data/courses/web-performance/unit-1-part-2";

export const webPerformanceUnit1Lessons: CourseLesson[] = [
  ...webPerformanceUnit1Part1Lessons,
  ...webPerformanceUnit1Part2Lessons,
];
