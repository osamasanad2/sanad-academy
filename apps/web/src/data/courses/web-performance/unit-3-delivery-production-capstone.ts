import type { CourseLesson } from "@/data/course-types";
import { webPerformanceUnit3Part1Lessons } from "@/data/courses/web-performance/unit-3-part-1";
import { webPerformanceUnit3Part2Lessons } from "@/data/courses/web-performance/unit-3-part-2";

export const webPerformanceUnit3Lessons: CourseLesson[] = [
  ...webPerformanceUnit3Part1Lessons,
  ...webPerformanceUnit3Part2Lessons,
];
