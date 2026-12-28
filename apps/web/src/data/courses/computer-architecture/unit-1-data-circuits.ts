import type { CourseLesson } from "@/data/course-types";
import { archUnit1Part1Lessons } from "@/data/courses/computer-architecture/unit-1-part-1";
import { archUnit1Part2Lessons } from "@/data/courses/computer-architecture/unit-1-part-2";

export const archUnit1Lessons: CourseLesson[] = [
  ...archUnit1Part1Lessons,
  ...archUnit1Part2Lessons,
];
